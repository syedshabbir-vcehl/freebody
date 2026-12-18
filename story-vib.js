/* The story behind it: Vibrations chapters. See story.js for the format. */
window.FB=window.FB||{};FB.STORY=FB.STORY||{};
Object.assign(FB.STORY,{
sdof:{
 t:'Galileo’s lamp and Huygens’s clock',
 img:{src:'hist/huygens-clock.jpg',alt:'Engraving of a clock mechanism with gear wheels and a long pendulum',
  cap:'A pendulum clock from Huygens’s <i>Horologium Oscillatorium</i> (Paris, 1673). Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Huygens_clock.png" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'A story told by Galileo’s student Vincenzo Viviani has the young Galileo, in Pisa Cathedral, timing a swinging lamp against his pulse and noticing that wide and narrow swings take the same time. Whether or not it happened that way, Galileo did claim that a pendulum’s period does not depend on the size of the swing.',
  'It is only nearly true. Christiaan Huygens built the first pendulum clock in 1656, and in <i>Horologium Oscillatorium</i> (1673) he showed that a bob swinging on a circular arc keeps time only for small swings, whereas a bob guided along a cycloid would be exact. He also gave the period of a simple pendulum in the form we now write as \\(T=2\\pi\\sqrt{L/g}\\). Pendulum clocks cut the errors of the best clocks from many minutes a day to seconds.',
  'Small swings are still the assumption behind the linear oscillator in this chapter: for a pendulum, \\(\\sin\\theta\\approx\\theta\\). Clockmakers then had to fight friction and air drag to keep the pendulum going, which is the damping in the other half of the chapter.'],
 src:['C. Huygens, <i>Horologium Oscillatorium</i>, Paris, 1673.',
  'S. Drake, <i>Galileo at Work: His Scientific Biography</i>, University of Chicago Press, 1978.',
  'J. G. Yoder, <i>Unrolling Time: Christiaan Huygens and the Mathematization of Nature</i>, Cambridge University Press, 1988.']},
forced:{
 t:'Tacoma Narrows was not resonance',
 img:{src:'hist/tacoma-narrows-1940.jpg',alt:'Black-and-white photograph of a suspension bridge deck breaking apart and falling into the water',
  cap:'The Tacoma Narrows Bridge collapsing, 7 November 1940. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Tacoma-narrows-bridge-collapse.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'On 7 November 1940 the Tacoma Narrows Bridge in Washington State, opened only four months earlier, twisted itself apart in a steady wind of about 64 km/h. The film of its last hour is often shown in physics classes as an example of resonance.',
  'That explanation is wrong. Resonance needs a force that repeats at the structure’s natural frequency, and a steady wind provides none. The bridge failed by aeroelastic flutter: once the deck started twisting, the twisting changed the airflow so that the wind fed energy back into the motion. That is a self-excited vibration, a different mechanism from the forced vibration in this chapter. K. Y. Billah and R. H. Scanlan set out the difference in a 1991 paper written for physics teachers.',
  'A real case of forced resonance came sixty years later. When London’s Millennium Footbridge opened in June 2000, crowds set it swaying sideways, and walkers fell into step with the sway, pushing it at its own natural frequency. It closed after two days and reopened in 2002 with dampers fitted. The lesson for this chapter: know your natural frequencies, and know which forces can reach them.'],
 src:['K. Y. Billah and R. H. Scanlan, “Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks”, <i>American Journal of Physics</i> 59(2) (1991) 118–124.',
  'P. Dallard et al., “The London Millennium Footbridge”, <i>The Structural Engineer</i> 79(22) (2001) 17–33.']},
rayleigh:{
 t:'A book begun on the Nile',
 img:{src:'hist/rayleigh.jpg',alt:'Photograph of an elderly man with a moustache, seated, in a dark suit',
  cap:'Lord Rayleigh (1842–1919), from his obituary notice in the <i>Proceedings of the Royal Society</i>. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:John_William_Strutt.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1871 John William Strutt, soon to become Lord Rayleigh, married Evelyn Balfour. Shortly afterwards he had a serious attack of rheumatic fever, and his doctors sent him to winter in Egypt. On a boat trip up the Nile, far from any library, he began writing <i>The Theory of Sound</i>. The two volumes appeared in 1877 and 1878, and they are still in print.',
  'Among much else, the book uses an idea that bears his name. If you guess the shape in which a system vibrates, equating its largest kinetic energy with its largest strain energy gives an estimate of the natural frequency. A reasonable guess gives a good answer, and the estimate is never below the true fundamental frequency, a rare guarantee for an approximation. In 1909 Walther Ritz extended the idea to several assumed shapes at once.',
  'Rayleigh went on to win the 1904 Nobel Prize in Physics for discovering argon. Engineers remember him for the quick, reliable estimate in this chapter.'],
 src:['J. W. Strutt (Lord Rayleigh), <i>The Theory of Sound</i>, 2 volumes, Macmillan, 1877–1878.',
  'R. B. Lindsay, <i>Lord Rayleigh: The Man and His Work</i>, Pergamon, 1970.',
  'W. Ritz, “Über eine neue Methode zur Lösung gewisser Variationsprobleme der mathematischen Physik”, <i>Journal für die reine und angewandte Mathematik</i> 135 (1909) 1–61.']},
whirl:{
 t:'The speed limit that wasn’t',
 img:{src:'hist/delaval-turbine-1883.jpg',alt:'Patent drawing of Gustaf de Laval’s steam turbine, with an external view and a cut-away showing the turbine wheel, shaft and gearing',
  cap:'Gustaf de Laval’s US patent 285,584, <i>Turbine for steam and other motive powers</i> (1883), sheet 1. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:United_States_patent_285584.pdf" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1869 W. J. M. Rankine published the first analysis of a spinning shaft. His model concluded that above a certain speed the shaft would bend further and further, so no shaft could run faster than that. He called it the whirling speed, and for twenty years engineers took it as a limit.',
  'Practice disagreed. The Swedish engineer Gustaf de Laval built single-stage steam turbines that spun at tens of thousands of revolutions per minute on thin, flexible shafts, and by 1889 he was running them above the critical speed. The shaft shook as it passed through the critical speed and then ran smoothly again.',
  'The theory caught up in stages. Stanley Dunkerley measured critical speeds in 1894, and August Föppl explained supercritical running in 1895, though his work was little noticed. In 1919 H. H. Jeffcott published the analysis that settled the question: above the critical speed the disc’s centre of mass moves to the inside of the whirl, and the shaft settles down. That is the result in this chapter.'],
 src:['W. J. M. Rankine, “On the centrifugal force of rotating shafts”, <i>The Engineer</i> 27 (1869).',
  'H. H. Jeffcott, “The lateral vibration of loaded shafts in the neighbourhood of a whirling speed”, <i>Philosophical Magazine</i>, 6th series, 37 (1919) 304–314.',
  'F. C. Nelson, “A brief history of early rotor dynamics”, <i>Sound and Vibration</i>, June 2003.']},
absorber:{
 t:'Frahm’s anti-rolling tanks',
 img:{src:'hist/frahm-patent-1911.jpg',alt:'Patent drawing from Hermann Frahm’s 1911 US patent, showing a mass mounted on a stack of springs attached to a ship’s structure',
  cap:'A drawing sheet from Hermann Frahm’s US patent 989,958, <i>Device for damping vibrations of bodies</i> (granted 18 April 1911). Public domain (US patent), via <a href="https://patents.google.com/patent/US989958" target="_blank" rel="noopener">Google Patents</a>.'},
 p:[
  'At the start of the twentieth century the German naval engineer Hermann Frahm was trying to stop ships rolling. His answer was a pair of water tanks on either side of the hull, joined so that the water sloshed from side to side at the same natural frequency as the ship’s roll. When the ship rolled, the water swung against it.',
  'Frahm generalised the idea in a patent granted in 1911: attach a small mass on a spring, tuned to the unwanted frequency, and the main body can be held almost still while the small mass does the moving. In 1928 J. Ormondroyd and J. P. Den Hartog published the theory of this dynamic vibration absorber, including how much damping to add so that it works over a range of frequencies.',
  'Tuned mass dampers now sit at the top of tall buildings and in long footbridges. The Taipei 101 tower, for example, has a steel sphere weighing hundreds of tonnes hanging near its top to reduce swaying in the wind. They all use the two-degree-of-freedom result in this chapter.'],
 src:['H. Frahm, “Device for damping vibrations of bodies”, US Patent 989,958, 1911.',
  'J. Ormondroyd and J. P. Den Hartog, “The theory of the dynamic vibration absorber”, <i>Transactions of the ASME</i> 50 (1928) 9–22.',
  'J. P. Den Hartog, <i>Mechanical Vibrations</i>, McGraw-Hill, 1934.']},
mdof:{
 t:'Daniel Bernoulli’s superposition',
 img:{src:'hist/daniel-bernoulli.jpg',alt:'Engraved portrait of a man in a wig inside an ornate frame with a Latin inscription',
  cap:'Daniel Bernoulli, an eighteenth-century engraved portrait. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Daniel_Bernoulli_001.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In the 1740s and 1750s the best mathematicians in Europe argued about the vibrating string. Jean d’Alembert and Leonhard Euler wrote down the wave equation and its general solution. In 1753 Daniel Bernoulli made a bolder claim: any motion of the string is a sum of its simple modes, each vibrating at its own frequency.',
  'Euler objected that a sum of sines could not represent every possible starting shape, and the argument went on for decades. It was settled only after Fourier, in the early nineteenth century, showed how far such sums could go. Meanwhile Joseph-Louis Lagrange worked out, for systems of masses, the small vibrations about equilibrium, and found that they too split into independent modes.',
  'That is modal superposition, the method of this chapter. Find the modes of the system, treat each one as a separate single-degree-of-freedom oscillator, then add their responses.'],
 src:['D. Bernoulli, “Réflexions et éclaircissemens sur les nouvelles vibrations des cordes”, <i>Mémoires de l’Académie royale des sciences et belles-lettres de Berlin</i> 9 (1753, published 1755).',
  'C. Truesdell, “The rational mechanics of flexible or elastic bodies, 1638–1788”, in L. Euler, <i>Opera Omnia</i>, series 2, volume 11, part 2, Orell Füssli, 1960.',
  'J.-L. Lagrange, <i>Mécanique analytique</i>, Paris, 1788.']},
modes:{
 t:'Chladni’s sand and Sophie Germain’s prize',
 img:{src:'hist/chladni-plate.jpg',alt:'Engraving of hands drawing a violin bow along the edge of a square plate on a stand, with lines of sand on the plate',
  cap:'Bowing a Chladni plate: the sand gathers along the lines that stay still. Engraving from an 1879 textbook on acoustics. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Bowing_chladni_plate.png" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1787 Ernst Chladni published <i>Entdeckungen über die Theorie des Klanges</i> (Discoveries in the Theory of Sound). He scattered sand on metal plates and bowed their edges like a violin. The sand bounced off the parts that moved and collected along the lines that stayed still, drawing a different pattern for each mode.',
  'Chladni toured Europe with the demonstration and showed it to Napoleon in 1808. The Paris Institute then offered a prize for a mathematical theory of vibrating plates, a problem most mathematicians thought too hard. Sophie Germain, who had taught herself mathematics because women were barred from formal study, entered three times and won in 1816. Her theory had errors that Gustav Kirchhoff corrected in 1850, but she was the first woman to win a prize from the Paris Academy of Sciences.',
  'The strings and beams in this chapter are the one-dimensional version of Chladni’s plates. Each mode has its own shape, its own nodes and its own frequency.'],
 src:['E. F. F. Chladni, <i>Entdeckungen über die Theorie des Klanges</i>, Leipzig, 1787.',
  'L. L. Bucciarelli and N. Dworsky, <i>Sophie Germain: An Essay in the History of the Theory of Elasticity</i>, Reidel, 1980.',
  'G. Kirchhoff, “Über das Gleichgewicht und die Bewegung einer elastischen Scheibe”, <i>Journal für die reine und angewandte Mathematik</i> 40 (1850) 51–88.']},
waves:{
 t:'Biot listens down a water pipe',
 img:{src:'hist/biot.jpg',alt:'Portrait of Jean-Baptiste Biot in later life',
  cap:'Jean-Baptiste Biot (1774–1862), about 1850–1860. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Jean_baptiste_biot.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1808 Paris was laying new cast-iron water mains, and the physicist Jean-Baptiste Biot borrowed a long, empty run of pipe for an experiment. A hammer blow at one end of 951 m of pipe was heard twice at the other end: first through the iron, then, about two and a half seconds later, through the air inside the pipe.',
  'From the gap between the two arrivals Biot estimated that sound travels about ten times faster in cast iron than in air. He knew it was rough: his timing was good only to about half a second, longer than the sound took to run through the iron. He also found that the pipe carried even a whisper clearly enough to hold a conversation from one end to the other.',
  'This chapter explains the result. A longitudinal wave in a bar travels at \\(c=\\sqrt{E/\\rho}\\), and iron is far stiffer for its density than air is springy for its own. Timing pulses along a bar is still how ultrasonic testing finds hidden flaws and measures stiffness.'],
 src:['J.-B. Biot, report of experiments on the propagation of sound through long iron pipes, <i>Journal des mines</i>, no. 143 (November 1808).',
  'B. S. Finn, “Laplace and the speed of sound”, <i>Isis</i> 55 (1964).']},
frf:{
 t:'Circles from aircraft flutter tests',
 p:[
  'Aircraft wings can flutter: bend and twist together until they tear themselves apart. By the 1940s, before a new aircraft flew, engineers shook its structure on the ground at many frequencies to find its natural frequencies and damping. The usual method was to look for the peaks in the response.',
  'In 1947 C. C. Kennedy and C. D. P. Pancu pointed out that peaks mislead when modes are close together or damping is significant. They plotted each measured response as a vector, using its size and its phase, and showed that near a natural frequency the tip of the vector traces out a circle. Fitting circles gave much better natural frequencies and damping values.',
  'The circle fit is still part of modal analysis. What changed was the equipment: from the late 1960s, FFT analysers and computers made it routine to measure a full frequency response function in seconds, often by tapping the structure with an instrumented hammer. That is the method in this chapter.'],
 src:['C. C. Kennedy and C. D. P. Pancu, “Use of vectors in vibration measurement and analysis”, <i>Journal of the Aeronautical Sciences</i> 14(11) (1947) 603–625.',
  'D. J. Ewins, <i>Modal Testing: Theory, Practice and Application</i>, 2nd edition, Research Studies Press, 2000.']}
});
