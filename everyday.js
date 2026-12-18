/* "Everyday structures": short optional boxes that answer an everyday question with the chapter's idea.
   Inspired by the approach of J. E. Gordon's books; all text and numbers are original to FreeBody.
   after: index into the chapter's section list (0 = first section). */
window.FB=window.FB||{};
FB.EVERY={
combined:{after:6,
 q:'Why do snack packets have a tiny notch to tear them open?',
 p:['Pull on the smooth edge of a crisp packet and the plastic stretches but won’t tear: the pull is spread across the whole width, so the film just gives. Pull at the little V-notch and it rips open with almost no effort.',
  'The notch is a stress concentration put there on purpose. Its tip is so sharp that \\(K_t = 1 + 2a/b\\) is huge, so the film at the tip reaches its breaking stress while the rest is barely loaded. Once the tear starts, its own tip is just as sharp, so it keeps running. The serrated edge of a tape dispenser starts a tear the same way.',
  'Aircraft and ship designers work just as hard at the opposite. Windows, doors and hatches have rounded corners so that no tear ever gets a start.']},
section:{after:4,
 q:'Why are bicycle frames, scaffold poles and your thigh bone hollow?',
 p:['In bending, material near the neutral axis is hardly stressed, so it adds weight but little stiffness. Move it outwards and \\(I\\) grows quickly, because each bit counts by the square of its distance from the axis.',
  'Take a solid steel rod 20 mm across. Reshape the same amount of steel into a tube 30 mm across and it is 3.5 times stiffer in bending; make the tube 40 mm across and it is 7 times stiffer. Same weight, same steel.',
  'So why not keep going? A very thin wall crumples locally, like a drinks can when you stand on it, long before the tube bends as a whole. Good tubes settle on a wall just thick enough not to dent. The long bones of your legs are tubes of hard bone around a core of marrow, and many birds’ wing bones are thin-walled tubes filled with air.']},
thin:{after:3,
 q:'Why do gas cylinders and pressure cookers have domed ends, not flat ones?',
 p:['A curved wall holds pressure by pulling tight, like the skin of a balloon, with the stress running along the wall. A flat wall can only resist by bending, and bending is a far less efficient way to carry a load.',
  'Take a vessel 300 mm across at 1.5 MPa with a 2.5 mm wall, so the hoop stress is 90 MPa. A hemispherical end holds the same pressure at the same stress with a wall only 1.25 mm thick, because a sphere is twice as efficient. A flat end plate, even one welded firmly all round, would need to be about 17 mm thick: more than thirteen times the dome.',
  'Deep domes are harder to make than flat plates, so most cylinders use a shallower dish as a compromise. The base of a drinks can, domed inwards, and the bumpy base of a plastic fizzy-drink bottle use the same idea.'],
 note:'Flat end: a circular plate clamped at its edge, peak stress \\(3pa^2/4t^2\\) (Roark’s Formulas for Stress and Strain).'}
};
