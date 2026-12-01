// Legacy Era Campaign Guide — Caps. 1 e 4: espécies. Descrições resumidas.
const SRC = "Legacy Era Campaign Guide";
const A = (o = {}) => ({ str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0, ...o });
const sp = (name, key, o) => ({
  name, type: "species", img: "icons/environment/people/group.webp",
  system: {
    key, size: "medium", speed: 6, swimSpeed: 0, droid: false, primitive: false,
    bonusFeats: [], bonusFeatChoices: 0, bonusTrainedSkills: 0, conditionalFeats: [], rerolls: [], autoTrained: [],
    modifiers: [], languages: "Basic", traits: [], description: "", naturalWeapon: "", source: SRC,
    ...o, abilityMods: A(o.abilityMods)
  }
});
const mod = (target, value, type = "species") => ({ target, value: String(value), type, label: "", disabled: false });
const reroll = (skill, label, keep = "second") => ({ skill, keep, label });
const lowLight = { name: "Low-Light Vision", text: "Ignora camuflagem (mas não camuflagem total) causada por escuridão." };
const darkvision = { name: "Darkvision", text: "Ignora camuflagem (inclusive total) causada por escuridão; não distingue cores na escuridão total." };
const natural = (dmg, type) => ({ name: "Natural Weapon", text: `Ataques desarmados podem usar a arma natural (${dmg} ${type}); sempre considerado armado.` });

export default [
  sp("Codru-Ji", "codru-ji", {
    languages: "Basic, Codruese", bonusFeats: [],
    description: "<p>Humanoides de quatro braços de Munto Codru, desconfiados de estranhos e ferozmente leais à família; os jovens (wyrwolves) parecem canídeos de seis patas.</p>",
    traits: [
      { name: "Bonus Feat", text: "Ganha Dual Weapon Mastery I como feat bônus se cumprir os pré-requisitos (Des 13, BBA +1)." },
      { name: "Extra Arms", text: "Segura até quatro itens ou armas ao mesmo tempo (não concede ataques extras); pode empunhar duas armas de duas mãos." },
      { name: "Skilled Grappler", text: "+5 de espécie nos ataques de agarrar (grab)." }
    ]
  }),
  sp("Klatooinian", "klatooinian", {
    abilityMods: { con: 2, wis: -2, int: -2 }, languages: "Huttese",
    description: "<p>Servos leais dos Hutts de Klatooine, de pele grossa e focinho achatado; resolutos até o extremo.</p>",
    modifiers: [mod("defenses.will", 2)],
    traits: [{ name: "Iron Will", text: "+2 de espécie na Vontade." }]
  }),
  sp("Nagai", "nagai", {
    abilityMods: { dex: 2, cha: 2, con: -2 }, languages: "Basic, Nagaian",
    description: "<p>Guerreiros honrados e sinistros de Nagi, nas Regiões Desconhecidas, mestres das lâminas.</p>",
    modifiers: [mod("defenses.reflex", 2)], rerolls: [reroll("persuasion", "Soothing Voice")],
    traits: [
      { name: "Lightning Reflexes", text: "+2 de espécie na Reflexos." },
      { name: "Soothing Voice", text: "Pode rerrolar Persuasion (fica com o novo resultado)." },
      { name: "Weapon Familiarity", text: "Trata a lâmina tehk'la como arma simples." }
    ]
  }),
  sp("Weequay", "weequay", {
    abilityMods: { con: 2, int: -2, cha: -2 }, languages: "Sriluurian",
    description: "<p>Humanoides de pele coriácea de Sriluur, supersticiosos e violentos, que agem em bandos tribais.</p>",
    modifiers: [mod("defenses.reflex", 1, "natural")], conditionalFeats: [{ skill: "endurance", feat: "skill-focus" }],
    traits: [
      { name: "Conditional Bonus Feat", text: "Se treinado em Endurance, ganha Skill Focus (Endurance)." },
      { name: "Natural Armor", text: "+1 de armadura natural na Reflexos (acumula com armadura)." },
      { name: "Pheromones", text: "Comunica-se silenciosamente com outros Weequay da tribo por feromônios (até 20 quadrados)." }
    ]
  }),
  sp("Zeltron", "zeltron", {
    abilityMods: { cha: 2, wis: -2 }, languages: "Basic",
    description: "<p>Hedonistas de Zeltros, de pele rosada a carmesim, empáticos e passionais.</p>",
    traits: [
      { name: "Empathy", text: "Soma o bônus de Carisma (se houver) a Perception para perceber enganação ou influência." },
      { name: "Pheromones", text: "+5 de espécie em Persuasion para mudar atitudes (não vale contra outros Zeltrons)." }
    ]
  }),
  sp("Vahla", "vahla", {
    abilityMods: { int: 2, con: -2 }, languages: "Basic, Vahla", bonusFeats: ["force-sensitivity"],
    description: "<p>Quase-humanos altos e de esqueleto cartilaginoso, nômades ligados ao lado sombrio pelo culto da deusa Vahl.</p>",
    rerolls: [reroll("acrobatics", "Cartilaginous Skeleton")],
    traits: [
      { name: "Dark Side Stigma", text: "Precisa gastar 2 Pontos da Força para reduzir a Pontuação do Lado Sombrio em 1." },
      { name: "Force Sensitivity", text: "Ganha Force Sensitivity como feat bônus." },
      { name: "Cartilaginous Skeleton", text: "Pode rerrolar Acrobatics (fica com o novo resultado)." }
    ]
  }),
  sp("Advozse", "advozse", {
    abilityMods: { dex: -2, con: 2, wis: 2 }, languages: "Advozse, Basic",
    description: "<p>Pessimistas desconfiados de Riflor, de pele grossa e um chifre negro na cabeça.</p>",
    modifiers: [mod("defenses.reflex", 1, "natural")], rerolls: [reroll("perception", "Heightened Awareness")],
    traits: [
      { name: "Heightened Awareness", text: "Pode rerrolar Perception (fica com o novo resultado)." },
      lowLight,
      { name: "Natural Armor", text: "+1 de armadura natural na Reflexos (acumula com armadura)." }
    ]
  }),
  sp("Sakiyan", "sakiyan", {
    languages: "Basic, Sakiyan", conditionalFeats: [{ skill: "perception", feat: "skill-focus" }],
    description: "<p>Humanoides sem pelos de Saki, no Espaço Hutt, de crânio grande e percepção quase sobrenatural.</p>",
    modifiers: [mod("defenses.reflex", 2)],
    traits: [
      darkvision,
      { name: "Conditional Bonus Feat", text: "Se treinado em Perception, ganha Skill Focus (Perception)." },
      { name: "Lightning Reflexes", text: "+2 de espécie na Reflexos." }
    ]
  }),
  sp("Devaronian", "devaronian", {
    abilityMods: { dex: 2, wis: -2, cha: -2 }, languages: "Basic, Devaronese", conditionalFeats: [{ skill: "deception", feat: "skill-focus" }],
    description: "<p>Viajantes de Devaron: os machos têm pele avermelhada e chifres e são ousados e inquietos; as fêmeas, peludas e sem chifres, são astutas e ficam no planeta. Ajuste dos machos: +2 Des, −2 Sab, −2 Car; das fêmeas: +2 Int, +2 Sab, −2 Des (troque manualmente).</p>",
    traits: [
      { name: "Conditional Bonus Feat", text: "Se treinado em Deception, ganha Skill Focus (Deception)." },
      { name: "Natural Curiosity", text: "1/encontro, ação padrão: Perception contra um alvo em linha de visão (CD 15 ou o Stealth dele); se passar, +1 de intuição nos ataques contra ele." }
    ]
  })
];
