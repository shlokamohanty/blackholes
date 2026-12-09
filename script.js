function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const rules1 = {
  animal: ["cat", "dog", "cow"],
  transport: ["station", "bus", "car"],
  object: ["buildings", "trees"],
  space_objects: ["world", "universe", "solar system", "milky way", "galaxy"],
  human_synonyms: ["being", "human", "creature", "thing", "speck", "entity", "individual", "person", "mortal", "soul"],
  object: ["buildings", "trees", "cars", "buses", "roads", "streets", "lampposts", "signs", "billboards", "fences", "walls", "windows", "doors", "rooftops", "sidewalks", "pavements", "driveways", "alleys", "bridges", "tunnels"],
  small_synonyms: ["small", "tiny"],
  ephemeral_synonyms: ["ephemeral", "fleeting", "transient", "momentary", "short-lived", "passing", "temporary", "brief", "evanescent", "impermanent", "transitory"],
  strange_synonyms: ["strange", "weird", "peculiar", "odd", "bizarre", "unusual", "curious", "abnormal", "anomalous", "outlandish"],
  ray_synonyms: ["ray", "beam", "stream"],
  large_synonyms: ["large", "big", "huge", "enormous", "immense", "gigantic", "colossal", "tremendous", "vast", "mammoth", "monstrous"],
  unknown_synonyms: ["unknown", "unfamiliar", "mysterious"],
  constantly_synonyms: ["constantly", "continuously", "perpetually", "incessantly", "unremittingly", "uninterruptedly", "endlessly", "ceaselessly", "relentlessly", "persistently"],
  unstable_synonyms: ["unstable", "volatile", "precarious"],
  tiny_synonyms: ["tiny", "minuscule", "microscopic", "minute", "petite", "diminutive", "infinitesimal", "slight", "insignificant", "negligible", "trivial"],
  vanished_synonyms: ["vanished", "disappeared", "evaporated", "dissipated", "faded", "dissolved", "melted", "dematerialized", "dispersed", "eroded", "withered"],
  single_synonyms: ["single", "one", "individual", "sole", "lone", "solitary", "exclusive", "unique", "particular", "distinct"],
  grain_synonyms: ["grain", "speck", "particle", "bit", "fragment", "shard", "chip", "splinter", "crumb", "mote"],
  flour_synonyms: ["flour", "powder", "dust", "meal", "grit", "residue", "ash", "silt", "dregs", "remains"],
  slushy_synonyms: ["slushy", "mushy", "soggy", "wet", "soft", "squishy", "pasty", "sloppy", "sludgy", "gooey"],
  different_synonyms: ["different", "distinct", "diverse", "varied", "various", "assorted", "miscellaneous", "heterogeneous", "disparate", "unlike"],

  
  text: ["#[pickedanimal:#animal#]story#", "#[pickedhuman_synonym:#human_synonyms#]story#"],
  story:
    "i was walking to the #transport# yesterday with a friend. i looked at the #object# around me. i felt infinitesimally #tiny_synonyms#. she was talking about #pickedanimal.s#, but i’m bigger relative to a #pickedanimal#\n.i think about the #space_objects# a lot, and about how #strange_synonyms# #pickedhuman_synonym.s# are. so consumed by our own worries, i call it the black hole syndrome, yet we are infinitesimal, #ephemeral_synonyms# #pickedhuman_synonym.s#, as are black holes.\n#pickedhuman_synonym.s# thought that the collider was a black-hole generator. Particles at #large_synonyms# speeds colliding with each other. The speeds aren't large enough for a #tiny_synonyms# black hole. The cosmic #ray_synonyms.s# that are #constantly_synonyms# hitting our atmosphere, carrying higher energies, the ones that could actually create a black hole. They've been colliding into our sky for years, even before anyone built a machine. If they ever made #unstable_synonyms# black holes, they #vanished_synonyms# immediately.\nI’ve reached for the gaping black hole in multiple instances, around my head. I sometimes wonder what it would be like putting my head through it. Would it suck me in?\nI was born in 2002. I can’t remember when this gaping hole formed. I remember the monsoons in Mumbai. I’m in the bus, watching outside as the water is logging. It’s the middle of June.\nMy stomach hurts whenever I see the bus. Or at least my head tells me so. Maybe in 2010, one of those #unstable_synonyms# #tiny_synonyms# black holes from the atmosphere stabilised in my head. It fell with/through rain and stayed in my head. Happens to many of us.\nNow a #tiny_synonyms# black hole might appear smaller than a #grain_synonyms# of #flour_synonyms#, and weigh less than a #single_synonyms# cell of skin. Nothing about it should be able to pull anything in, yet.\nStart of a new school year. I don’t know who my new friends are going to be. How the homeroom teacher is. My stomach hurts. Maybe the event horizon is in my stomach. Maybe there’s another big bang there, a quantum #slushy_synonyms#, or worse, a singularity.\nMy head was itching a lot. Mom checked my hair for lice. She found lice. She told me to stop hanging out with girls who have long hair. At least don’t touch my scalp to theirs. She couldn’t see the black hole then. I've read that it's possible that it's in a #different_synonyms# dimension, #unknown_synonyms# to the human eye.\nI hated my Hindi teacher. I was scared of her. So I came up with a lie. I lied, saying my stomach hurt. I need to go to the infirmary. The first time, I lied."
  };

const grammar1 = tracery.createGrammar(rules1);
if (tracery.baseEngModifiers) {
  grammar1.addModifiers(tracery.baseEngModifiers);
}
const firstParagraph = grammar1.flatten("#text#");

const rules2 = {
  parent_synonyms: ["parent", "guardian", "caretaker", "mom", "dad", "mother", "father"],
  sprinkles_synonyms: ["sprinkles", "drizzles", "showers", "pours", "splashes", "douses", "drenches", "soaks", "saturates", "bathes"],
  vibration_synonyms: ["vibration", "tremor", "shiver", "quiver", "tremble", "shudder", "jolt", "shake", "twitch", "oscillation"],
  special_synonyms: ["special", "unique", "distinctive", "exceptional", "extraordinary", "remarkable", "uncommon", "unusual", "rare", "singular"],
  deep_synonyms: ["deep", "profound", "intense", "abysmal", "bottomless", "unfathomable", "infinite", "immeasurable", "boundless", "vast"],
  scary_synonyms: ["scary", "frightening", "intimidating", "alarming", "threatening", "menacing", "terrifying", "fearsome", "dreadful", "horrifying"],
  space_objects: ["world", "universe", "solar system", "milky way", "galaxy"],
  text: ["#[pickedparent_1:#parent_synonyms#]story#", "#[pickedparent_2:#parent_synonyms#]story#"],

  story: "For a month while one #pickedparent_1# was away, I was sleeping next to my other #pickedparent_2# in their room. Every night, I wanted to confess, but I didn't. I couldn't sleep. I kept thinking about the lie. I thought about confessing to my teacher, as well, but she was #scary_synonyms#. One night, my #pickedparent_2# went to the restroom. It's pretty late. I should be asleep, but instead, I call out, saying 'Mumma'. They ask, 'What happened?' I don't say, and go to sleep instead.\nAnother friend says she always feels so guilty, all the time. I don't understand. She said, growing up, she was taught to fear god more than to love god.\nMumbai pollution, and blackholes, do not go hand in hand. Every day, I stare out at the bus. I like the rain. I like keeping the bus window slightly open, so the rain #sprinkles_synonyms# on my face. I like the #vibration_synonyms#, as my face is against the window railing. And so the black hole grows.\nI turned eight. I have had a headache for weeks now. It doesn't go. Will it ever go? The doctor can't see the black hole. He talks about these #special_synonyms# telescopes. In astronomy, radio-telescopes are used to get stellar images. There are some in the #deep_synonyms# corners of Mumbai. They'll be able to take an image of the black hole, if there's any even."

};

const grammar2 = tracery.createGrammar(rules2);
if (tracery.baseEngModifiers) {
  grammar2.addModifiers(tracery.baseEngModifiers);
}
const secondParagraph = grammar2.flatten("#text#");

const rules3 = {
  parent_synonyms: ["parent", "guardian", "caretaker", "mom", "dad", "mother", "father"],
  evil_synonyms: ["evil", "wicked", "malevolent", "malicious", "sinister", "nefarious", "vile", "villainous", "corrupt", "depraved"],
  favourite_synonyms: ["favourite", "preferred", "beloved", "cherished", "treasured", "prized", "esteemed", "adored", "admired", "valued"],
  little_synonyms: ["little", "small", "tiny", "petite", "miniature", "diminutive", "minute", "slight", "insignificant", "trivial"],
  spiral_synonyms: ["spiral", "helix", "coil", "twist", "whorl", "curl", "gyre", "vortex", "screw", "loop"],
  space_objects: ["world", "universe", "solar system", "milky way", "galaxy"],
  beautiful_synonyms: ["beautiful", "gorgeous", "stunning", "breathtaking", "lovely", "radiant", "exquisite", "magnificent", "splendid", "alluring"],
  text: ["#[pickedparent_1:#parent_synonyms#]story#", "#[pickedparent_2:#parent_synonyms#]story#"],

  story: "I have #evil_synonyms# tendencies, I realise. My brother is maybe one. I'm asleep deeply, and my #pickedparent_2# sends him to my room to keep trying to wake me up. I get annoyed in my sleep. So much so, I accidentally pushed him off my bed. I didn't realise it in my sleep. I hurt him. I feel bad.\nWhen I was nine, my mom gave birth to my brother. I was her #favourite_synonyms# kid in the house, but now, it's my brother. He's really small. I remember him squinting his eyes. He was born with very #little_synonyms# hair. But there was a patch on his head. Only I could see the #spiral_synonyms# #space_objects#. It was #beautiful_synonyms#.\nI had a bully when I was six. She was mean to me. She took my arm and twisted it. I sat in the front of the bus one day. Waiting for her to walk in. And, as she did, I hit her with my umbrella on her head. I have #evil_synonyms# tendencies. I imagined the feeling of the hit of that umbrella plummeting to singularity.\nThe whole day after, I thought I was going to be called into the coordinator’s office. My chest was racing. She didn't complain. She stopped twisting my arm. She even came for my birthday."
};

const grammar3 = tracery.createGrammar(rules3);
if (tracery.baseEngModifiers) {
  grammar3.addModifiers(tracery.baseEngModifiers);
}
const thirdParagraph = grammar3.flatten("#text#");

const paragraphs = [firstParagraph, secondParagraph, thirdParagraph];
shuffleArray(paragraphs);
let next = 0;

document.getElementById("btn1").addEventListener("click", function () {
  document.getElementById("ascii").style.display = "block";
  document.getElementById("btn2").style.display = "inline-block";
});

document.getElementById("btn2").addEventListener("click", function () {
  document.getElementById("story").innerHTML +=
    "<p>{ " + paragraphs[next] + " }</p>";
  next++;
  if (next === paragraphs.length) {
    this.textContent = "}";
    this.disabled = true;
    this.style.color = "black";
  }
});
