/* The story behind it: short, sourced history notes for selected chapters (pilot).
   Shown collapsed under "Try this first"; hidden in Refresher mode.
   img: optional public-domain figure in /hist/, with its attribution in cap. */
window.FB=window.FB||{};
FB.STORY={
beam:{
 t:'Galileo’s beam, and a 188-year correction',
 img:{src:'hist/galileo-beam.jpg',alt:'Engraving of a wooden cantilever beam built into a wall with a weight hanging from its free end',
  cap:'Galileo’s cantilever, woodcut from <i>Discorsi e dimostrazioni matematiche</i> (Leiden, 1638). Public domain, via <a href="https://commons.wikimedia.org/wiki/File:BeamGalileiDiscorsi.png" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1638, while under house arrest, Galileo published <i>Two New Sciences</i>. One of the two sciences was the strength of materials, and he opened it with a question engineers still ask: how much can a beam carry before it breaks? His drawing shows a cantilever built into a wall with a stone hanging from its tip.',
  'He got the scaling right. Strength grows with the width times the square of the depth, which is why a ruler is far stronger on its edge than flat. But he assumed the beam turns about its bottom edge at the wall, with the whole section pulling at the same stress. For an elastic beam of rectangular section that overestimates the strength by a factor of three.',
  'Fixing it took nearly two centuries. Mariotte, Parent and Coulomb moved the pivot towards the middle of the section and let the stress vary across it. In 1826 Navier’s lectures at the École des Ponts et Chaussées set out the version used in this chapter: a neutral axis through the centroid, stress growing in proportion to the distance from it, and the bending moment found by adding up those stresses.',
  'Each time you put the neutral axis through the centroid of a section, you are making the correction Galileo missed.'],
 src:['G. Galilei, <i>Discorsi e dimostrazioni matematiche intorno a due nuove scienze</i>, Leiden, 1638, Second Day.',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953, chapters 1–3.',
  'C.-L. Navier, <i>Résumé des leçons données à l’École des Ponts et Chaussées</i>, Paris, 1826.']},
buckling:{
 t:'Euler’s column: right in 1744, trusted much later',
 img:{src:'hist/quebec-bridge-1907.jpg',alt:'Photograph of the collapsed steelwork of the Quebec Bridge piled on the riverbank beside a stone pier',
  cap:'Wreckage of the Quebec Bridge after the collapse of 29 August 1907, on a postcard by Neurdein frères published in 1908. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Pont_de_Quebec_1907.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1744 Leonhard Euler added an appendix on elastic curves to a book on the calculus of variations. In it he showed that a slender, straight column stays straight as the load grows, until one critical load, and then bows sideways. In today’s notation that load is \\(P_{cr}=\\pi^2EI/L^2\\).',
  'For more than a century the result stayed mostly a mathematician’s curiosity. The columns builders actually used, of stone, timber and cast iron, were short and stocky, and they crushed long before they bowed, so Euler’s load was far too high for them. From the 1830s Eaton Hodgkinson tested cast-iron columns in Manchester, and designers relied on rules fitted to tests like his. One of them, the Gordon–Rankine formula, is still used to assess old iron columns.',
  'Euler’s formula came into its own with long, thin iron and steel members, and with hard lessons. On 29 August 1907 the partly built Quebec Bridge collapsed into the St Lawrence River, killing 75 workers. The inquiry traced the failure to compression chords near the main pier: the lacing that tied their plates together was too light, and a chord buckled.',
  'That is why this chapter keeps two limits side by side: buckling for slender columns, crushing for stocky ones.'],
 src:['L. Euler, “De curvis elasticis”, appendix to <i>Methodus inveniendi lineas curvas</i>, Lausanne and Geneva, 1744. English translation by W. A. Oldfather, C. A. Ellis and D. M. Brown, <i>Isis</i> 20 (1933) 72–160.',
  'T. Swailes and E. Aja Fernández de Retana, “The strength of cast iron columns and the research work of Eaton Hodgkinson (1789–1861)”, <i>The Structural Engineer</i> 82(2) (2004) 18–23.',
  'C. Pearson and N. Delatte, “Collapse of the Quebec Bridge, 1907”, <i>Journal of Performance of Constructed Facilities</i> 20(1) (2006) 84–91.']},
fatigue:{
 t:'The axle that broke at Meudon',
 img:{src:'hist/meudon-1842.jpg',alt:'Nineteenth-century print of a derailed train on fire, with passengers running along the track',
  cap:'The Versailles rail accident at Meudon, 8 May 1842, in a print by an unknown artist. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Meudon_1842.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'On 8 May 1842 crowds were returning to Paris after celebrations for King Louis-Philippe at Versailles. Between Bellevue and Meudon an axle on the leading locomotive snapped. The train derailed, the carriages piled into the wreck and caught fire, and passengers locked into their compartments could not get out. Estimates of the dead range from about 50 to 200. It was the worst railway accident in the world at the time.',
  'The axle had not been overloaded. Like many axles failing on Europe’s new railways, it had been loaded a modest amount, millions of times, as it turned. A popular explanation was that vibration made the iron “crystallise” and turn brittle. Within a year the young Scottish engineer W. J. M. Rankine argued instead that the iron deteriorated gradually at sharp shoulders, and that axles should change section smoothly. It took careful testing to settle the question.',
  'August Wöhler, a Prussian railway engineer, first measured the real loads on axles in service, then built machines that bent rotating specimens again and again until they broke. In results published from 1858 to 1870 he showed that life depends on the stress amplitude, that below a certain amplitude his iron and steel specimens seemed to last indefinitely, and that sharp changes of section are where cracks begin.',
  'His plots of stress against the number of cycles are the S–N curves in this chapter.'],
 src:['W. Schütz, “A history of fatigue”, <i>Engineering Fracture Mechanics</i> 54(2) (1996) 263–300.',
  'W. J. M. Rankine, “On the causes of the unexpected breakage of the journals of railway axles”, <i>Minutes of Proceedings of the Institution of Civil Engineers</i> 2 (1843) 105–107.',
  'A. Wöhler, reports on fatigue tests of iron and steel, <i>Zeitschrift für Bauwesen</i>, 1858–1870.']},
fft:{
 t:'From Fourier’s heat to the Cold War',
 img:{src:'hist/fourier.jpg',alt:'Engraved portrait of Joseph Fourier',
  cap:'Joseph Fourier (1768–1830), engraving by A. F. B. Geille after a drawing by Julien-Léopold Boilly. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Fourier2.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1807 Joseph Fourier presented a memoir to the Paris Institute claiming that almost any temperature profile could be written as a sum of sines and cosines. Lagrange and Laplace objected that it was not rigorous, and the full theory appeared only in his 1822 book on heat. The idea sits under every spectrum in this chapter.',
  'Computing a spectrum from samples was slow: \\(N\\) samples take about \\(N^2\\) operations. Around 1805 Carl Friedrich Gauss had found a shortcut while fitting the orbits of the asteroids Pallas and Juno, but it stayed unpublished, in Latin, until after his death.',
  'The shortcut was found again in the 1960s. During a meeting of President Kennedy’s science advisers, John Tukey sketched a faster method. Richard Garwin saw that it could make it practical to detect Soviet nuclear tests from seismometers outside the USSR, and arranged for James Cooley at IBM to program it. Their 1965 paper cut the work to about \\(N\\log N\\) operations, and the fast Fourier transform spread into almost every field that measures signals.',
  'The aliasing in this chapter has its own history: Harry Nyquist’s 1928 work on telegraph signals and Claude Shannon’s 1949 paper explain why you need more than two samples per cycle of the highest frequency present.'],
 src:['J. Fourier, <i>Théorie analytique de la chaleur</i>, Paris, 1822.',
  'M. T. Heideman, D. H. Johnson and C. S. Burrus, “Gauss and the history of the fast Fourier transform”, <i>Archive for History of Exact Sciences</i> 34 (1985) 265–277.',
  'J. W. Cooley and J. W. Tukey, “An algorithm for the machine calculation of complex Fourier series”, <i>Mathematics of Computation</i> 19 (1965) 297–301.',
  'H. Nyquist, “Certain topics in telegraph transmission theory”, <i>Transactions of the AIEE</i> 47 (1928) 617–644.']}
};
