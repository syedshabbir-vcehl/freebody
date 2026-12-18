/* The story behind it: Engineering Mechanics chapters. See story.js for the format. */
window.FB=window.FB||{};FB.STORY=FB.STORY||{};
Object.assign(FB.STORY,{
forces:{
 t:'Stevin’s wreath of spheres',
 p:[
  'In 1586 the Flemish engineer Simon Stevin published <i>De Beghinselen der Weeghconst</i> (The Principles of the Art of Weighing). Its title page shows a loop of identical balls draped over a triangular block with one long, gentle slope and one short, steep one: the <i>clootcrans</i>, or wreath of spheres.',
  'His argument needs no algebra. If the loop could start sliding, nothing would change, so it would slide for ever, which is impossible. The part hanging below is symmetric and balances itself. So the few balls on the steep side must balance the many on the gentle side. From this he derived the law of the inclined plane, and he went on to resolve a force into components along two directions, an early form of the triangle of forces used in this chapter.',
  'Stevin was so pleased with the proof that he put the drawing on his title page with the motto “Wonder en is gheen wonder”: a wonder, yet no wonder.'],
 src:['S. Stevin, <i>De Beghinselen der Weeghconst</i>, Leiden, 1586.',
  'E. J. Dijksterhuis, <i>Simon Stevin: Science in the Netherlands around 1600</i>, Martinus Nijhoff, 1970.',
  'R. Dugas, <i>A History of Mechanics</i>, Éditions du Griffon, 1955.']},
moments:{
 t:'“Give me a place to stand”',
 img:{src:'hist/archimedes-lever.jpg',alt:'Engraving of a man using a long lever resting on a rock to lift a globe of the Earth',
  cap:'Archimedes moving the Earth with a lever, engraving from <i>Mechanics Magazine</i> (London, 1824). Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Archimedes_lever.png" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'Levers were in use long before anyone could explain them. The oldest proof that survives is Archimedes’, in his treatise <i>On the Equilibrium of Planes</i>, written in Syracuse in the third century BC. From a few simple assumptions about balance he showed that two weights balance when their distances from the fulcrum are inversely proportional to the weights. That is the law of the lever, and the first idea of a moment.',
  'The famous boast came later. Pappus of Alexandria, writing more than five centuries afterwards, credited Archimedes with saying “Give me a place to stand, and I will move the Earth”. Plutarch tells of him hauling a loaded ship single-handed with a set of pulleys while King Hiero watched. Neither writer was an eyewitness, so both stories may have grown in the telling.',
  'The idea lasted because it is right. A rigid body is in equilibrium only when the forces and their turning effects both balance, and this chapter is the modern form of what Archimedes proved with weights on a beam.'],
 src:['T. L. Heath (ed.), <i>The Works of Archimedes</i>, Cambridge University Press, 1897.',
  'E. J. Dijksterhuis, <i>Archimedes</i>, Princeton University Press, 1987 (first published 1956).',
  'Plutarch, <i>Life of Marcellus</i>, chapter 14.']},
friction:{
 t:'Leonardo, Amontons and Coulomb',
 img:{src:'hist/coulomb.jpg',alt:'Painting of a man in a blue military coat holding papers, beside a tall glass instrument',
  cap:'Charles-Augustin Coulomb, portrait by an unknown artist, eighteenth century. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Charles_de_coulomb.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'Around 1493 Leonardo da Vinci filled notebook pages with sketches of blocks being dragged across surfaces. He noted that friction does not depend on the area of contact, and that for smooth surfaces it is about a quarter of the weight. His notebooks stayed private, so the laws had to be found again.',
  'In 1699 Guillaume Amontons told the Paris Academy that friction is proportional to the load and independent of the apparent area of contact. Many academicians found the second claim hard to believe. In 1781 Charles-Augustin Coulomb, then an army engineer, won the Academy’s prize with a long series of tests at the Rochefort naval dockyard. He separated static from sliding friction and showed that sliding friction depends very little on speed.',
  'The coefficient of friction in this chapter is their summary of thousands of tests. Why it works was explained only in the twentieth century, by Frank Bowden and David Tabor: surfaces touch only at tiny high points, and the true contact area grows with the load.'],
 src:['I. M. Hutchings, “Leonardo da Vinci’s studies of friction”, <i>Wear</i> 360–361 (2016) 51–66.',
  'D. Dowson, <i>History of Tribology</i>, Longman, 1979.',
  'C.-A. Coulomb, “Théorie des machines simples”, <i>Mémoires de mathématique et de physique présentés à l’Académie royale des sciences</i> 10 (1785) 161–332.']},
truss:{
 t:'Squire Whipple’s 1847 booklet',
 img:{src:'hist/whipple.jpg',alt:'Engraved portrait of Squire Whipple, an elderly man with a long white beard',
  cap:'Squire Whipple (1804–1888); engraved portrait, 19th century, from the Historic American Engineering Record survey of his Normans Kill bowstring truss bridge. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Squire_Whipple.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In the 1830s and 1840s American canals and railways needed bridges quickly. Builders patented truss after truss and sized the members by experience, and some of those bridges failed.',
  'Squire Whipple, a New York engineer who had patented an iron bowstring truss in 1841, self-published <i>A Work on Bridge Building</i> in 1847. In it he showed how to find the force in every member of a truss by taking the equilibrium of each joint in turn, and he gave a graphical construction as well. It was the first correct method of this kind in print.',
  'Others built on it. In Zurich, Karl Culmann turned truss analysis into graphical statics, and in 1862 the German engineer August Ritter published the method of sections. Both methods are in this chapter, and both began with engineers who needed numbers for real bridges.'],
 src:['S. Whipple, <i>A Work on Bridge Building</i>, Utica, 1847.',
  'K.-E. Kurrer, <i>The History of the Theory of Structures</i>, 2nd edition, Ernst &amp; Sohn, 2018.',
  'S. P. Timoshenko, <i>History of Strength of Materials</i>, McGraw-Hill, 1953.']},
section:{
 t:'From Archimedes’ balance points to Euler’s “moment of inertia”',
 img:{src:'hist/archimedes-fetti.jpg',alt:'Painting of a bearded man in a red cap leaning on a desk covered with books, papers and a globe',
  cap:'Archimedes, painted by Domenico Fetti in 1620 (Gemäldegalerie Alte Meister, Dresden). Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Domenico-Fetti_Archimedes_1620.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'The centre of gravity goes back to Archimedes. In <i>On the Equilibrium of Planes</i> he found the balance points of a parallelogram, a triangle and a segment of a parabola, using the trick this chapter still uses: split a shape into pieces whose centres you know, then combine them like weights on a lever.',
  'Some five centuries later Pappus of Alexandria found how centroids give the surface area and volume of solids of revolution. Paul Guldin rediscovered the rule in the 1600s, and today it is called the Pappus–Guldinus theorem.',
  'The second quantity in this chapter is younger. Leonhard Euler named the moment of inertia (<i>momentum inertiae</i>) in his 1765 book on the motion of rigid bodies, as a body’s resistance to being turned. The same kind of integral, area times distance squared, also governs how stiff a beam is in bending, which is why engineers call \\(I\\) the second moment of area.'],
 src:['T. L. Heath (ed.), <i>The Works of Archimedes</i>, Cambridge University Press, 1897.',
  'L. Euler, <i>Theoria motus corporum solidorum seu rigidorum</i>, Rostock and Greifswald, 1765.',
  'R. Dugas, <i>A History of Mechanics</i>, Éditions du Griffon, 1955.']},
virtual:{
 t:'A book with no pictures',
 img:{src:'hist/lagrange.jpg',alt:'Engraved profile portrait of an elderly man with white hair',
  cap:'Joseph-Louis Lagrange, an engraved portrait from the nineteenth century. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Lagrange_portrait.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In a letter of 1717 to Pierre Varignon, Johann Bernoulli stated what he called the principle of virtual velocities: a system is in equilibrium when, for every small motion its constraints allow, the forces do no net work. Varignon printed the letter in his <i>Nouvelle mécanique</i> of 1725.',
  'Joseph-Louis Lagrange made it the foundation of the whole subject. His <i>Mécanique analytique</i> (1788) builds both statics and dynamics from this one principle, and its preface warns readers that they will find no figures in the book, only algebra.',
  'That is the power this chapter gives you. Instead of drawing a free-body diagram for every part of a mechanism and eliminating the internal forces, you imagine a small displacement and add up the work. Forces that do no work, such as smooth reactions, drop out on their own.'],
 src:['J.-L. Lagrange, <i>Mécanique analytique</i>, Paris, 1788.',
  'P. Varignon, <i>Nouvelle mécanique ou statique</i>, Paris, 1725.',
  'R. Dugas, <i>A History of Mechanics</i>, Éditions du Griffon, 1955.']},
kinematics:{
 t:'Galileo slows down a falling ball',
 img:{src:'hist/galileo-sustermans.jpg',alt:'Painting of an old, bearded man in dark clothes holding a telescope',
  cap:'Galileo Galilei, portrait by Justus Sustermans, 1636. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Justus_Sustermans_-_Portrait_of_Galileo_Galilei,_1636.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'Falling bodies move too fast to time by eye, so Galileo slowed them down. In <i>Two New Sciences</i> (1638) he describes rolling a hard, polished bronze ball down a straight groove lined with parchment in a long wooden board. He timed each run by collecting the water that flowed from a large vessel while the ball rolled, and weighing it.',
  'He found that the distance covered from rest grows with the square of the time: in twice the time, four times the distance. That is uniformly accelerated motion, which this chapter writes as \\(v=u+at\\) and \\(s=ut+\\tfrac12at^2\\). Galileo had no such algebra; he argued with geometry and ratios.',
  'In the same book he combined steady horizontal motion with accelerated fall and showed that a projectile follows a parabola. He said openly that air resistance would spoil the result for fast or light bodies, and ignoring it is still the first assumption in projectile problems.'],
 src:['G. Galilei, <i>Discorsi e dimostrazioni matematiche intorno a due nuove scienze</i>, Leiden, 1638, Third and Fourth Days. English translation by H. Crew and A. de Salvio, Macmillan, 1914.',
  'S. Drake, <i>Galileo at Work: His Scientific Biography</i>, University of Chicago Press, 1978.']},
kinetics:{
 t:'Newton didn’t write F = ma',
 img:{src:'hist/principia-title.jpg',alt:'Title page of Philosophiæ Naturalis Principia Mathematica, London, 1687',
  cap:'Title page of the first edition of Newton’s <i>Principia</i> (London, 1687). Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Prinicipia-title.png" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'The second law in Newton’s <i>Principia</i> (1687) does not read \\(F=ma\\). It says that the change of motion is proportional to the motive force impressed, and takes place along the line of the force: a statement closer to impulse and momentum. Newton worked mostly with geometry, not differential equations.',
  'The equation in this chapter was first written in general form by Leonhard Euler. In a paper presented to the Berlin Academy in 1750 he stated that, along each coordinate direction, force equals mass times acceleration for every particle of any body. In 1775 he added a second law for rotation: the moment of the forces about a point equals the rate of change of angular momentum.',
  'Together these are sometimes called Euler’s laws of motion. They are what you use for rolling wheels and swinging bars: one equation for the motion of the centre of mass and one for the rotation about it.'],
 src:['I. Newton, <i>Philosophiæ Naturalis Principia Mathematica</i>, London, 1687.',
  'L. Euler, “Découverte d’un nouveau principe de mécanique”, <i>Mémoires de l’Académie royale des sciences et belles-lettres de Berlin</i> 6 (1750, published 1752) 185–217.',
  'C. Truesdell, <i>Essays in the History of Mechanics</i>, Springer, 1968.']},
energy:{
 t:'The quarrel over “living force”',
 img:{src:'hist/du-chatelet.jpg',alt:'Painting of a woman at a desk holding a pair of dividers, with an open book and an armillary sphere',
  cap:'Émilie du Châtelet at her desk, portrait attributed to Maurice Quentin de La Tour, eighteenth century. Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Emilie_Chatelet_portrait_by_Latour.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.'},
 p:[
  'In 1686 Gottfried Leibniz attacked the followers of Descartes, who held that the quantity of motion, mass times speed, is what nature conserves. Leibniz argued that the true measure of a moving body’s force is mass times speed squared, which he called <i>vis viva</i>, living force. The dispute divided European science for half a century.',
  'Experiments helped. In 1722 Willem ’s Gravesande dropped brass balls into soft clay from different heights and found that the dents grew with the height of fall, and so with the square of the speed at impact. Émilie du Châtelet used his results in her <i>Institutions de physique</i> (1740) to argue for Leibniz’s measure. She went on to translate Newton’s <i>Principia</i> into French, a translation still in use.',
  'The quarrel faded once it was clear that both quantities matter: momentum for a force acting over a time, energy for a force acting over a distance. The modern words came later. In 1829 Gaspard-Gustave Coriolis named the quantity “work” and put the factor ½ in front of \\(mv^2\\), giving the work–energy principle in this chapter.'],
 src:['G. W. Leibniz, “Brevis demonstratio erroris memorabilis Cartesii”, <i>Acta Eruditorum</i>, 1686.',
  'É. du Châtelet, <i>Institutions de physique</i>, Paris, 1740.',
  'G.-G. Coriolis, <i>Du calcul de l’effet des machines</i>, Paris, 1829.']},
impact:{
 t:'The Royal Society’s collision contest',
 p:[
  'In 1668 the Royal Society in London asked for the laws by which bodies collide. Three answers arrived within weeks. John Wallis treated soft bodies that stick together; Christopher Wren and Christiaan Huygens treated hard bodies that bounce. Huygens built his rules on the idea that a collision must look the same when watched from a boat drifting steadily past, and his results amount to conservation of momentum and, for perfectly hard bodies, of \\(mv^2\\) as well.',
  'Real balls are neither perfectly hard nor perfectly soft. Newton tested this with pendulums and reported the results in the <i>Principia</i>. He let balls of wool, steel, cork and glass swing into each other and compared how fast they separated with how fast they had approached. The ratio stayed roughly constant for each material; for glass he found about 15/16.',
  'That ratio is the coefficient of restitution in this chapter. Newton even corrected his measurements for the air resistance acting on the pendulums, which is a good habit for any experimenter.'],
 src:['J. Wallis, C. Wren and C. Huygens, papers on the laws of motion, <i>Philosophical Transactions of the Royal Society</i> 3–4 (1668–1669).',
  'I. Newton, <i>Philosophiæ Naturalis Principia Mathematica</i>, London, 1687, Scholium to the Laws of Motion.',
  'R. Dugas, <i>A History of Mechanics</i>, Éditions du Griffon, 1955.']}
});
