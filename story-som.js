/* The story behind it: Strength of Materials chapters. See story.js for the format. */
window.FB=window.FB||{};FB.STORY=FB.STORY||{};
Object.assign(FB.STORY,{
tensile:{
 t:'Hooke’s anagram',
 img:{src:'hist/thomas-young.jpg',alt:'Engraved portrait of a man with curly hair and a high white collar',
  cap:'Thomas Young (1773–1829), an engraved portrait from the nineteenth century. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Thomas_Young_(scientist).jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1676 Robert Hooke ended a short book on scientific instruments with a list of discoveries he had not yet published. One entry was just a jumble of letters: <i>ceiiinosssttuv</i>. Two years later he revealed the answer, <i>Ut tensio, sic vis</i>: “as the extension, so the force”. He had found that springs, wires, wood and even hair stretch in proportion to the load on them.',
  'Anagrams were a common way to claim an idea without giving it away. Hooke had reason to be careful: he was competing with Christiaan Huygens over spring-regulated watches at the same time.',
  'Hooke’s law described particular objects. Turning it into a property of a material took longer. In 1807 Thomas Young introduced a modulus of elasticity, now called Young’s modulus, although he defined it in a way that is hard to recognise today. The full stress–strain curve in this chapter, with its yield point and necking, came from the testing machines of the nineteenth century, such as the one David Kirkaldy opened to paying customers in London in 1866.'],
 src:['R. Hooke, <i>Lectures de Potentia Restitutiva, or of Spring</i>, London, 1678.',
  'T. Young, <i>A Course of Lectures on Natural Philosophy and the Mechanical Arts</i>, London, 1807.',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.']},
bending:{
 t:'Hodgkinson’s beam and the Britannia Bridge',
 img:{src:'hist/britannia-bridge.jpg',alt:'Coloured print of a long iron tube bridge on stone towers crossing a strait, with a suspension bridge behind it',
  cap:'The Britannia tubular bridge, with Telford’s Menai suspension bridge behind, lithograph by Day &amp; Son after Hugh Jones, 1850 (National Library of Wales). Public domain, via <a href="https://commons.wikimedia.org/wiki/File:A_west_view_of_The_Britannia_Tubular_%26_Menai_Suspension_Bridges_(1129175).jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'Once beam theory showed that bending stress is largest far from the neutral axis, the best beam is one that puts its material there. Cast iron made the point sharply, because it is strong in compression but weak in tension. Around 1830 Eaton Hodgkinson, testing cast-iron beams in Manchester, found that the strongest shape had a bottom flange, the one in tension, several times larger than the top one. “Hodgkinson’s beam” was used in mills and bridges for decades.',
  'The idea was pushed much further for the Britannia Bridge across the Menai Strait, opened in 1850 to carry the railway to Holyhead. Robert Stephenson needed wrought-iron spans of about 140 m. William Fairbairn and Hodgkinson tested large models of rectangular tubes and found that the thin top plates crumpled in compression long before the iron itself was overstressed. Their answer was a top flange made of a row of small cells.',
  'That lesson, that thin compression flanges buckle, is part of why the I-beams and box girders in this chapter have the proportions they do.'],
 src:['E. Hodgkinson, “Theoretical and experimental researches to ascertain the strength and best forms of iron beams”, <i>Memoirs of the Literary and Philosophical Society of Manchester</i>, 2nd series, 5 (1831).',
  'W. Fairbairn, <i>An Account of the Construction of the Britannia and Conway Tubular Bridges</i>, London, 1849.',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.']},
unsym:{
 t:'Why channels twist',
 p:[
  'For most of the nineteenth century engineers assumed that a beam bends without twisting if the load passes through the centroid of its section. Around 1909 Carl Bach, testing channel sections in Stuttgart, reported that they twisted anyway.',
  'Explaining it took another decade. In a channel, the shear stresses that carry the load in the flanges and web add up to a force whose line of action lies outside the section, behind the web. A load along any other line twists the beam. In Britain, A. A. Griffith and G. I. Taylor studied the same question for aircraft wing spars in 1917, and in 1920–21 the Swiss engineers Adolf Eggenschwyler and Robert Maillart, later famous for his slender concrete bridges, published explanations in the <i>Schweizerische Bauzeitung</i>.',
  'The point is now called the shear centre. It matters most for exactly the light, open sections in this chapter, such as channels, angles and Z-sections, which are used in cold-formed steel and aircraft structures.'],
 src:['C. Bach, <i>Elastizität und Festigkeit</i>, 8th edition, Springer, 1920.',
  'A. Eggenschwyler, “Biegungsachse”, <i>Schweizerische Bauzeitung</i> 76 (1920) 266.',
  'W. T. Koiter, “The flexural centre or centre of shear”, <i>Journal of the Royal Aeronautical Society</i> 58 (1954).']},
shear:{
 t:'Jourawski’s split timbers',
 img:{src:'hist/jourawski.jpg',alt:'Engraved portrait of a bearded man in a uniform with epaulettes',
  cap:'Dmitrii Jourawski (Zhuravskii, 1821–1891), engraved portrait from the nineteenth century. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Zhuravsky.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In the 1840s Dmitrii Jourawski (Zhuravskii), a young graduate of the St Petersburg Institute of Railway Engineers, was building bridges for the new Moscow–St Petersburg railway. Some of the large timber beams split lengthwise along the middle of their depth, exactly where bending theory said the stress was zero.',
  'Jourawski realised that the beams were failing in horizontal shear. He imagined cutting a beam lengthwise, drew the free body of the part above the cut, and showed that the change in bending force along the beam must be carried by shear on the cut. That gives the formula \\(\\tau=VQ/(Ib)\\) used in this chapter. He used it to size the keys and bolts that join built-up timber beams, and received the Demidov Prize of the Russian Academy of Sciences in 1855.',
  'Saint-Venant later found exact solutions for a few cross-sections, but Jourawski’s approximate formula is the one engineers still use.'],
 src:['D. J. Jourawski, “Sur la résistance d’un corps prismatique et d’une pièce composée en bois ou en tôle de fer à une force perpendiculaire à leur longueur”, <i>Annales des ponts et chaussées</i>, 3rd series, 12 (1856).',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.',
  'J. M. Gere and S. P. Timoshenko, <i>Mechanics of Materials</i>, 4th edition, PWS, 1997.']},
torsion:{
 t:'Coulomb’s twisted wires',
 img:{src:'hist/coulomb-torsion-balance.jpg',alt:'Engraved plate of Coulomb’s torsion balance: a tall glass cylinder with a fine wire hanging from a graduated head, and detail drawings of the needle and suspension',
  cap:'Coulomb’s torsion balance as drawn for his 1785 memoir on electric force (<i>Mémoires de l’Académie royale des sciences</i>, Plate XIII); drawn by Fossier, engraved by Y. le Gouaz. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Bcoulomb.png" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1784 Charles-Augustin Coulomb hung weights from thin metal wires, set them turning back and forth, and timed the oscillations. From them he found that the twisting moment is proportional to the angle of twist and to the fourth power of the wire’s diameter. That fourth power is the \\(d^4\\) that appears in this chapter through the polar moment \\(J\\).',
  'He turned the result into an instrument. Because a fine wire twists so easily, a torsion balance can measure tiny forces, and Coulomb used one to establish the inverse-square law of electric force. In 1798 Henry Cavendish used a torsion balance to measure the gravitational pull between lead spheres, and from it the density of the Earth.',
  'Coulomb assumed that circular sections stay plane and simply rotate. For other shapes that is false. In 1855 Barré de Saint-Venant showed that non-circular sections warp, and in 1903 Ludwig Prandtl noticed that the stress in a twisted bar behaves like the slope of a soap film stretched over a hole of the same shape.'],
 src:['C.-A. Coulomb, “Recherches théoriques et expérimentales sur la force de torsion et sur l’élasticité des fils de métal”, <i>Mémoires de l’Académie royale des sciences</i> (1784, published 1787).',
  'A. J. C. Barré de Saint-Venant, “Mémoire sur la torsion des prismes”, <i>Mémoires présentés par divers savants à l’Académie des sciences</i> 14 (1855).',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.']},
mohr:{
 t:'A circle for stress',
 img:{src:'hist/mohr.jpg',alt:'Photographic portrait of Christian Otto Mohr, an older man with a large moustache',
  cap:'Christian Otto Mohr (1835–1918); photograph, late 19th century. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Christian_Otto_Mohr.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'Karl Culmann, professor at the Zurich Polytechnic, believed engineers should solve problems by drawing. His <i>Die graphische Statik</i> (1866) included a circle for the stresses at a point in a beam.',
  'Christian Otto Mohr, a railway engineer who became a professor in Stuttgart and then Dresden, developed it into a general method. In 1882 he showed that the normal and shear stresses on every plane through a point lie on a circle, so the principal stresses and the largest shear could be read straight off a drawing. He later built a theory of material failure on the same circles.',
  'Computers made the drawing unnecessary for getting numbers long ago. The circle survives because it is still the clearest way to see how stress changes as you rotate the axes, which is why it is in this chapter.'],
 src:['K. Culmann, <i>Die graphische Statik</i>, Zurich, 1866.',
  'O. Mohr, “Über die Darstellung des Spannungszustandes und des Deformationszustandes eines Körperelementes”, <i>Der Civilingenieur</i> 28 (1882).',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.']},
combined:{
 t:'Holes, cracks and stress concentration',
 p:[
  'A small hole in a plate looks harmless if the plate is much stronger than it needs to be. In 1898 the German engineer Ernst Gustav Kirsch calculated the stress around a circular hole in a wide plate under tension and found that, at the edge of the hole, it reaches three times the stress far away.',
  'In 1913 Charles Inglis, studying cracks that started at hatch corners and rivet holes in ships’ hulls, solved the case of an elliptical hole. The sharper the ends of the ellipse, the higher the peak stress, and a thin, crack-like slit makes it enormous. In 1921 A. A. Griffith built on Inglis’s solution to explain why brittle materials break at loads far below their theoretical strength, which founded fracture mechanics.',
  'These results are behind the stress concentration factors in this chapter. They are why designers round off corners, avoid sharp notches and keep holes away from highly stressed regions.'],
 src:['G. Kirsch, “Die Theorie der Elastizität und die Bedürfnisse der Festigkeitslehre”, <i>Zeitschrift des Vereines deutscher Ingenieure</i> 42 (1898) 797–807.',
  'C. E. Inglis, “Stresses in a plate due to the presence of cracks and sharp corners”, <i>Transactions of the Institution of Naval Architects</i> 55 (1913) 219–241.',
  'A. A. Griffith, “The phenomena of rupture and flow in solids”, <i>Philosophical Transactions of the Royal Society A</i> 221 (1921) 163–198.']},
curved:{
 t:'Crane hooks and Emil Winkler',
 p:[
  'Straight-beam formulas assume that stress varies in a straight line across the depth. In a strongly curved member, such as a crane hook, a chain link or a ring, the fibres on the inside are shorter than those on the outside, so the same rotation of the section strains them more.',
  'In 1858 Emil Winkler, a 23-year-old German engineer, worked out the consequences. The stress across the section follows a hyperbola rather than a straight line, the neutral axis moves towards the centre of curvature, and the largest stress is on the inner face. Carl Bach later tested crane hooks against the theory, and engineers came to call it the Winkler–Bach theory.',
  'For a sharply curved hook the difference is large: the straight-beam formula underestimates the stress on the inside. That is why hooks are thickened on the inner side, and why this chapter treats curved beams separately.'],
 src:['E. Winkler, “Formänderung und Festigkeit gekrümmter Körper, insbesondere der Ringe”, <i>Der Civilingenieur</i> 4 (1858).',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.',
  'K.-E. Kurrer, <i>The History of the Theory of Structures</i>, 2nd edition, Ernst &amp; Sohn, 2018.']},
deflection:{
 t:'Brackets that switch on',
 p:[
  'Finding a beam’s deflection by integrating the bending moment twice is easy when one formula holds along the whole span. With several loads, each stretch between loads needs its own formula and its own two constants, and matching them at every load is tedious and easy to get wrong.',
  'In 1862 the German mathematician Alfred Clebsch showed how to write a single expression for the whole beam and integrate it without breaking it up. The idea was little known among English-speaking engineers until 1919, when the Cambridge mathematician W. H. Macaulay published a two-page note introducing brackets that stay zero until a load is reached and switch on after it.',
  'Engineers adopted “Macaulay’s method” quickly, and the same idea, now called singularity functions, is in this chapter. Otto Mohr’s moment-area theorems of 1868 offer another route, using the area of the bending moment diagram instead of algebra.'],
 src:['A. Clebsch, <i>Theorie der Elasticität fester Körper</i>, Leipzig, 1862.',
  'W. H. Macaulay, “A note on the deflection of beams”, <i>Messenger of Mathematics</i> 48 (1919) 129–130.',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.']},
energym:{
 t:'Castigliano’s graduation thesis',
 img:{src:'hist/castigliano.jpg',alt:'Painted portrait of Alberto Castigliano, a bearded man in a dark coat holding a bound document',
  cap:'Alberto Castigliano (1847–1884); oil portrait, 19th century, artist unknown. Public domain, via <a href="https://en.wikipedia.org/wiki/File:Castigliano.JPG" target="_blank" rel="noopener">Wikipedia</a>.'},
 p:[
  'Alberto Castigliano grew up poor in Piedmont, taught mechanics at a technical school in Terni for four years, and then came back to study engineering in Turin. His graduation thesis of 1873, <i>Intorno ai sistemi elastici</i> (On elastic systems), contains the theorem in this chapter: the deflection at a load equals the partial derivative of the strain energy with respect to that load.',
  'As a special case it also gives the principle of least work, which General Luigi Menabrea, an engineer who had been Italian prime minister from 1867 to 1869, had been trying to prove since 1858. When Menabrea published a new proof in 1875 that used Castigliano’s results with only a footnote, Castigliano protested. The mathematician Luigi Cremona, asked to judge the dispute, divided the credit between them.',
  'Castigliano went to work for the Northern Italian Railways and died in 1884, aged 36. His 1879 book on elastic systems made energy methods standard for statically indeterminate structures.'],
 src:['C. A. Castigliano, <i>Intorno ai sistemi elastici</i>, thesis, Turin, 1873.',
  'C. A. Castigliano, <i>Théorie de l’équilibre des systèmes élastiques et ses applications</i>, Turin, 1879.',
  'B. A. Boley, “Castigliano, (Carlo) Alberto”, <i>Dictionary of Scientific Biography</i>, Scribner.']},
indet:{
 t:'Clapeyron’s continuous girders',
 p:[
  'Many early iron railway bridges were a row of simple spans. Making the girder continuous over the piers uses less iron, because the moments at the supports reduce the moments in mid-span. The price is that the reactions can no longer be found from equilibrium alone.',
  'Émile Clapeyron, a French engineer now best known for his work in thermodynamics, calculated continuous girders for a railway bridge over the Seine at Asnières in 1849. In 1857 he published the general result in the <i>Comptes rendus</i>: an equation linking the bending moments at any three neighbouring supports. Writing it at each interior support gives exactly the extra equations needed.',
  'The three-moment equation was the standard tool for continuous beams for decades. It is an early example of the idea behind this chapter: when equilibrium is not enough, use the way the structure must deform.'],
 src:['É. Clapeyron, “Calcul d’une poutre élastique reposant librement sur des appuis inégalement espacés”, <i>Comptes rendus de l’Académie des sciences</i> 45 (1857) 1076–1080.',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.']},
thin:{
 t:'The boiler that flattened a factory',
 img:{src:'hist/grover-factory.jpg',alt:'Photograph of a large four-storey wooden factory building on a street corner',
  cap:'The R. B. Grover factory in Brockton before the explosion, from A. F. Pierce, <i>History of the Brockton Relief Fund</i> (1905). Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Grover_Shoe_Factory_before.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'Through the nineteenth century steam boilers exploded with grim regularity, in factories, ships and locomotives. On the morning of 20 March 1905 the boiler of the R. B. Grover shoe factory in Brockton, Massachusetts, exploded as the day shift began. The building collapsed and burned; 58 people died and about 150 were injured.',
  'Massachusetts soon passed rules for boiler design and inspection, and in 1914 the American Society of Mechanical Engineers issued the first edition of its Boiler Code, setting how boiler shells must be designed, built and inspected.',
  'At the heart of those rules is this chapter’s calculation. The hoop stress in a thin cylinder, \\(pr/t\\), is twice the longitudinal stress. That is why boilers and pipes split along their length, and why the longitudinal seams of a riveted or welded shell must be stronger than the circumferential ones.'],
 src:['J. G. Burke, “Bursting boilers and the federal power”, <i>Technology and Culture</i> 7 (1966) 1–23.',
  'American Society of Mechanical Engineers, <i>Rules for the Construction of Stationary Boilers and for Allowable Working Pressures</i>, 1914 edition.',
  'City of Brockton, “The Grover disaster”, local history leaflet.']}
});
