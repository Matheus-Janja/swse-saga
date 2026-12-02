// Rebellion Era Campaign Guide — Cap. 3: classes de prestígio.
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
    techniqueLevels: "", secretLevels: "", maxLevel: 10, modifiers: [], credits: "", source: "Rebellion Era Campaign Guide",
    ...o, prerequisites: P(o.prerequisites)
  }
});

export default [
  cls("Improviser", "improviser", {
    bab: "threeQuarter", hitDie: 8, defenses: { reflex: 2, fortitude: 0, will: 4 },
    talentTrees: ["Procurement", "Improviser", "Outlaw Tech", "Slicer"],
    description: "<p>Especialista em soluções rápidas: transforma sucata em equipamento e acha o que for preciso.</p>",
    prerequisites: { text: "Nível 7; treinado em Mechanics e Use Computer; Skill Focus (Mechanics)", level: 7, trained: ["mechanics", "useComputer"], feats: ["skill-focus"] },
    features: [
      f(1, "Talentos", "Nos níveis ímpares, um talento de Procurement, Improviser, Outlaw Tech (Starships of the Galaxy) ou Slicer."),
      f(1, "No Tools Required", "Usa peças de máquinas como ferramentas: conta sempre como tendo kit de ferramentas ou de segurança em Mechanics e Use Computer."),
      f(2, "Contraband", "Nos níveis pares, obtém itens raros ou ilegais até 2.000 cr × ½ nível de classe (2.000 no 2º até 10.000 no 10º), sem multiplicador de mercado negro; leva 1 hora numa área civilizada. O crédito não usado se perde ao subir de nível.")
    ]
  }),
  cls("Pathfinder", "pathfinder", {
    bab: "threeQuarter", hitDie: 10, defenses: { reflex: 2, fortitude: 4, will: 0 },
    talentTrees: ["Pathfinder", "Awareness", "Camouflage", "Survivor"],
    description: "<p>Batedor que encontra locais seguros para bases rebeldes e prepara o terreno para o combate (Alliance Special Forces Pathfinders).</p>",
    prerequisites: { text: "Nível 7; treinado em Perception e Survival; 2 talentos de Awareness, Camouflage ou Survivor", level: 7, trained: ["perception", "survival"], talentTrees: { trees: ["Awareness", "Camouflage", "Survivor"], count: 2 } },
    features: [
      f(1, "Talentos", "Nos níveis ímpares, um talento de Pathfinder, Awareness, Camouflage ou Survivor."),
      f(2, "Create Cover", "Ação padrão: cria cobertura (objetos baixos) em quadrados a até 6 quadrados, sendo um adjacente a você; total por encontro igual a ½ nível de classe (1 no 2º até 5 no 10º), em uma ou mais ações.")
    ]
  })
];
