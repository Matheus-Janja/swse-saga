// Legacy Era Campaign Guide — Cap. 3: classes de prestígio.
const P = (o = {}) => ({
  text: "", abilities: {}, bab: 0, level: 0, trained: [], feats: [], featsAny: [], talents: [], talentsAny: [],
  talentTrees: { trees: [], count: 0 }, forceTalents: 0, forceTechniques: 0, forcePowers: [], sameChoice: "",
  species: [], sizes: [], darkSide: "", nonDroid: false, droidOnly: false, locomotion: [], appendage: false, ...o
});
const f = (level, name, text) => ({ level, name, text });
const cls = (name, key, o) => ({
  name, type: "class", img: "icons/sundries/books/book-embossed-blue.webp",
  system: {
    key, classType: "prestige", levels: 1, isStartingClass: false, bab: "full", hitDie: 10, startingHP: 0, hpRolls: [],
    defenses: { reflex: 0, fortitude: 0, will: 0 }, trainedSkills: 0, classSkills: [], startingFeats: [], bonusFeats: [],
    talentTrees: [], talentLevels: "odd", bonusFeatLevels: "", forcePointsBase: 6,
    techniqueLevels: "", secretLevels: "", maxLevel: 10, modifiers: [], credits: "", source: "Legacy Era Campaign Guide",
    ...o, prerequisites: P(o.prerequisites)
  }
});

export default [
  cls("Imperial Knight", "imperial-knight", {
    bab: "full", hitDie: 10, defenses: { reflex: 2, fortitude: 2, will: 2 }, techniqueLevels: "even",
    talentTrees: ["Armor Specialist", "Lightsaber Combat", "Duelist", "Knight's Armor", "Knight's Resolve"],
    description: "<p>Usuário da Força jurado ao Imperador Roan Fel, guarda pessoal e agente do Império no exílio; nem Jedi nem Sith.</p>",
    prerequisites: { text: "BBA +7; treinado em Use the Force; Armor Proficiency (light, medium), Force Sensitivity, Weapon Proficiency (lightsabers); jurado defensor do Imperador Roan Fel", bab: 7, trained: ["useTheForce"], feats: ["armor-proficiency-light", "armor-proficiency-medium", "force-sensitivity", "weapon-proficiency-lightsabers"] },
    features: [
      f(1, "Talentos", "Nos níveis ímpares, um talento de Armor Specialist, Lightsaber Combat, Duelist, Knight's Armor ou Knight's Resolve."),
      f(2, "Force Techniques", "Nos níveis pares, uma técnica da Força.")
    ]
  }),
  cls("Shaper", "shaper", {
    bab: "threeQuarter", hitDie: 8, defenses: { reflex: 0, fortitude: 2, will: 4 }, forcePointsBase: 0,
    talentTrees: ["Advanced Medicine", "Implant", "Shaper"],
    description: "<p>Engenheiro biotecnológico yuuzhan vong, que molda armas, armaduras, naves e implantes vivos.</p>",
    prerequisites: { text: "Nível 7; espécie Yuuzhan Vong; Biotech Specialist; treinado em Knowledge (life sciences) e Treat Injury", level: 7, species: ["yuuzhan-vong"], feats: ["biotech-specialist"], trained: ["knowledgeLifeSciences", "treatInjury"] },
    features: [
      f(1, "Talentos", "Nos níveis ímpares, um talento de Advanced Medicine (The Force Unleashed Campaign Guide), Implant ou Shaper."),
      f(1, "Sem Pontos da Força", "Como todo Yuuzhan Vong, o Shaper nunca ganha Pontos da Força."),
      f(2, "Shaper Lore", "Bônus igual a ½ nível de classe em Knowledge (life sciences) e Treat Injury relacionados a biotecnologia (+1 no 2º até +5 no 10º)."),
      f(6, "Shaper Hand", "Substitui uma das mãos por uma mão de moldador, que dispensa o kit de ferramentas biotecnológico.")
    ]
  })
];
