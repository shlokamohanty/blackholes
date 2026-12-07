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
  small_synonyms: ["small", "tiny"],
  space_objects: ["world", "universe", "solar system", "milky way", "galaxy"],
  human_synonyms: ["being", "human", "creature", "thing", "speck"],
  object: ["buildings", "trees"],
  small_synonyms: ["small", "tiny"],
  ephemeral_synonyms: ["ephemeral", "fleeting", "transient"],
  strange_synonyms: ["strange", "weird", "peculiar"],
  ray_synonyms: ["ray", "beam", "stream"],
  large_synonyms: ["large", "big", "huge"],
  unknown_synonyms: ["unknown", "unfamiliar", "mysterious"],
  constantly_synonyms: ["constantly", "continuously", "perpetually"],
  unstable_synonyms: ["unstable", "volatile", "precarious"],

  
  text: ["#[pickedanimal:#animal#]story#", "#[pickedhuman_synonym:#human_synonyms#]story#"],
  story:
    "i was walking to the #transport# yesterday with a friend. i looked at the #object# around me. i felt infinitesimally #small_synonyms#. she was talking about #pickedanimal.s#, but i’m bigger relative to a #pickedanimal#\n.i think about the #space_objects# a lot, and about how #strange_synonyms# #pickedhuman_synonym.s# are. so consumed by our own worries, i call it the black hole syndrome, yet we are infinitesimal, #ephemeral_synonyms# #pickedhuman_synonym.s#, as are black holes.\n#pickedhuman_synonym.s# thought that the collider was a black-hole generator. Particles at #large_synonyms# speeds colliding with each other. The speeds aren't large enough for a tiny black hole. The cosmic #ray_synonyms.s# that are #constantly_synonyms# hitting our atmosphere, carrying higher energies, the ones that could actually create a black hole. They've been colliding into our sky for years, even before anyone built a machine. If they ever made unstable black holes, they vanished immediately.\nI’ve reached for the gaping black hole in multiple instances, around my head. I sometimes wonder what it would be like putting my head through it. Would it suck me in?\nI was born in 2002. I can’t remember when this gaping hole formed. I remember the monsoons in Mumbai. I’m in the bus, watching outside as the water is logging. It’s the middle of June.\nMy stomach hurts whenever I see the bus. Or at least my head tells me so. Maybe in 2010, one of those #unstable_synonyms# microscopic black holes from the atmosphere stabilised in my head. It fell with/through rain and stayed in my head. Happens to many of us.\nNow a tiny black hole might appear smaller than a grain of flour, and weigh less than a single cell of skin. Nothing about it should be able to pull anything in, yet.\nStart of a new school year. I don’t know who my new friends are going to be. How the homeroom teacher is. My stomach hurts. Maybe the event horizon is in my stomach. Maybe there’s another big bang there, a quantum slushy, or worse, a singularity.\nMy head was itching a lot. Mom checked my hair for lice. She found lice. She told me to stop hanging out with girls who have long hair. At least don’t touch my scalp to theirs. She couldn’t see the black hole then. I've read that it's possible that it's in a different dimension, #unknown_synonyms# to the human eye.\nI hated my Hindi teacher. I was scared of her. So I came up with a lie. I lied, saying my stomach hurt. I need to go to the infirmary. The first time, I lied."};

const grammar1 = tracery.createGrammar(rules1);
if (tracery.baseEngModifiers) {
  grammar1.addModifiers(tracery.baseEngModifiers);
}
}
const firstParagraph = grammar1.flatten("#text#");

const rules2 = {

};

const grammar2 = tracery.createGrammar(rules2);
if (tracery.baseEngModifiers) grammar2.addModifiers(tracery.baseEngModifiers); {
}
const secondParagraph = grammar2.flatten("#text#");

const paragraphs = [firstParagraph, secondParagraph];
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
