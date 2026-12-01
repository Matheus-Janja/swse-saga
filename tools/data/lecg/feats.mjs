// Legacy Era Campaign Guide — Cap. 2: feats (Tabela 2-1) e destinos de legado. Textos resumidos.
const SRC = "Legacy Era Campaign Guide";
const P = (o = {}) => ({
  text: "", abilities: {}, bab: 0, level: 0, trained: [], feats: [], featsAny: [], talents: [], talentsAny: [],
  talentTrees: { trees: [], count: 0 }, forceTalents: 0, forceTechniques: 0, forcePowers: [], sameChoice: "",
  species: [], sizes: [], darkSide: "", nonDroid: false, droidOnly: false, locomotion: [], appendage: false, ...o
});
const feat = (name, key, benefit, pre = {}, o = {}) => ({
  name, type: "feat", img: o.img ?? "icons/skills/melee/strike-sword-steel-yellow.webp",
  system: { key, description: `<p>${benefit}</p>`, source: SRC, prerequisites: P(pre), choice: { type: o.choice ?? "", value: "", options: [] }, repeatable: !!o.repeatable,
    modifiers: [], rerolls: o.rerolls ?? [], grantedBy: "" },
  folder: o.folder ?? SRC
});
const F = (text, ...k) => ({ text, feats: k });
const BIOTECH = "<p><strong>Traços biotecnológicos (Biotech Specialist):</strong> Armadura — Agile (+1 Des máx.), Fortifying (+1 de equipamento na Fortitude), Protective (+1 de armadura na Reflexos). Dispositivo — Add Device to Creature (aceita um aprimoramento como pacote sensorial), Enhanced Strength (+2 For), Improved Durability (+1 RD e +¼ dos PV máximos), Mastercraft Device (+1 de equipamento nas perícias). Veículo — Dovin Basal Enhancement (+1 quadrado na escala de nave, +2 SR ou +1 dado de dano ao usar o dovin basal), Enhanced Dexterity (+2 Des), Improved Speed (+¼ do deslocamento, mín. 1). Arma — Improved Accuracy (+1 de equipamento no ataque), Improved Damage (+2 de dano, antes do multiplicador), Selective Fire (arma só autofire ganha tiro simples, ou arma de tiro simples sem explosão ganha autofire).</p>";

export default [
  feat("Attack Combo (Fire and Strike)", "attack-combo-fire-and-strike", "Ao acertar um único alvo com dois ataques consecutivos (corpo a corpo, desarmados ou à distância, em qualquer combinação) no mesmo turno, os ataques seguintes até o fim do seu próximo turno (inclusive de oportunidade e reações) causam +1 dado de dano. Acumula com outros feats e talentos.", { text: "Attack Combo (Melee), Attack Combo (Ranged), BBA +9", bab: 9, feats: ["attack-combo-melee", "attack-combo-ranged"] }),
  feat("Attack Combo (Melee)", "attack-combo-melee", "Ao acertar um único alvo com dois ataques corpo a corpo ou desarmados consecutivos no mesmo turno, os ataques corpo a corpo e desarmados seguintes até o fim do seu próximo turno causam +1 dado de dano.", { text: "BBA +3", bab: 3 }),
  feat("Attack Combo (Ranged)", "attack-combo-ranged", "Ao acertar um único alvo com dois ataques à distância consecutivos no mesmo turno, os ataques à distância seguintes até o fim do seu próximo turno causam +1 dado de dano.", { text: "BBA +3", bab: 3 }),
  feat("Autofire Assault", "autofire-assault", "Ao atacar em autofire a mesma área que atacou no turno anterior, a penalidade do autofire cai para −2 (−1 com arma só autofire apoiada ou com Controlled Burst) e causa +1 dado de dano se acertar. Não combina com Autofire Sweep nem Burst Fire.", { text: "Weapon Focus (arma escolhida)", feats: ["weapon-focus"] }),
  feat("Autofire Sweep", "autofire-sweep", "Ao atacar em autofire, pode atingir todos os alvos num cone de 6 quadrados (origem em qualquer quadrado em linha de visão e à queima-roupa). Erros causam metade do dano. Não combina com Autofire Assault nem Burst Fire; funciona com Suppression Fire.", { text: "Weapon Focus (arma escolhida)", feats: ["weapon-focus"] }),
  feat("Biotech Specialist", "biotech-specialist", "Pode modificar armaduras, armas, dispositivos e veículos biotecnológicos yuuzhan vong para ganhar um traço (uma modificação por vez, cada traço uma vez). Custa 1/10 do valor do item (mín. 1.000 cr), leva 1 dia por 1.000 cr e exige Mechanics CD 20 (sem escolher 10 ou 20); se falhar, perde os créditos. Valor final = base + 2 × modificações. Também permite Treat Injury em biotecnologia sem o −5." + BIOTECH, { text: "treinado em Mechanics", trained: ["mechanics"] }),
  feat("Biotech Surgery", "biotech-surgery", "Instala uma prótese biotecnológica num ser vivo com 1 hora de cirurgia e Treat Injury CD 20 (pode tentar de novo se falhar). Em si mesmo, −5 no teste. Com Surgical Expertise, leva 10 minutos.", { text: "treinado em Treat Injury", trained: ["treatInjury"] }),
  feat("Brink of Death", "brink-of-death", "Ao causar dano suficiente para matar, pode deixar o alvo com 0 PV, inconsciente, em vez de morto."),
  feat("Feat of Strength", "feat-of-strength", "1/encontro, rodada completa: escolhe 10 ou 20 num teste de Força ou de perícia de Força (treinada) mesmo distraído ou ameaçado. Depois do primeiro uso no encontro, Endurance CD 15 (ação livre) permite usar mais uma vez.", { text: "For 15", abilities: { str: 15 } }),
  feat("Fatal Hit", "fatal-hit", "Ao reduzir um inimigo a 0 PV, pode matá-lo automaticamente mesmo sem superar o Limiar. Golpe de misericórdia como ação padrão.", { text: "For 13, Des 13", abilities: { str: 13, dex: 13 } }),
  feat("Galactic Alliance Military Training", "galactic-alliance-military-training", "Não desce na trilha de condição na primeira vez num encontro em que um ataque supera seu Limiar de Dano. Também dá acesso à árvore de talentos Brawler."),
  feat("Grapple Resistance", "grapple-resistance", "+5 na Reflexos contra ataques de agarrar (grab/grapple) e +5 em testes resistidos de agarrar; objetos que você segura ou carrega recebem +5 na Reflexos contra ataques a objetos."),
  feat("Knock Heads", "knock-heads", "Depois de usar Multi-Grab com sucesso em dois alvos adjacentes um ao outro, bate a cabeça deles: dano de concussão automático de 1d6 + mod. de Força em cada um, tratando o Limiar deles como 5 menor. Continuam agarrados.", { text: "Des 13, For 13, Multi-Grab", abilities: { dex: 13, str: 13 }, feats: ["multi-grab"] }),
  feat("Multi-Grab", "multi-grab", "Ação padrão: agarra dois alvos adjacentes a você (um ataque separado contra cada). Precisa das duas mãos livres.", { text: "Des 13", abilities: { dex: 13 } }),
  feat("Rancor Crush", "rancor-crush", "Ao imobilizar um inimigo com Pin e usar Crush ao mesmo tempo, ele também desce −1 passo na trilha de condição.", { text: "For 15, Crush, Pin, BBA +1", bab: 1, abilities: { str: 15 }, feats: ["crush", "pin"] }),
  feat("Return Fire", "return-fire", "Escolha uma arma exótica ou grupo de armas: 1/encontro, como reação, faz um único ataque à distância com ela contra um inimigo que errou você com um ataque à distância (em linha de visão). Com Combat Reflexes, usos por encontro iguais ao bônus de Destreza (no máx. 1 por turno do inimigo). Não vale para armas pesadas ou de veículo. Pode ser escolhido várias vezes.", { text: "Des 15, Quick Draw, Weapon Focus (arma exótica ou grupo escolhido)", abilities: { dex: 15 }, feats: ["quick-draw", "weapon-focus"] }, { repeatable: true, choice: "weaponGroup" }),
  feat("Returning Bug", "returning-bug", "Ao errar com um razor bug ou thud bug, a arma volta imediatamente à sua mão.", { text: "proficiente com a arma usada" }),
  feat("Vehicle Systems Expertise", "vehicle-systems-expertise", "Recarrega escudos ou redireciona energia de um veículo gastando duas ações rápidas (em vez de três). 1/encontro, pode tentar uma delas com uma única ação rápida e Mechanics CD 30.", { text: "Tech Specialist, treinado em Mechanics", feats: ["tech-specialist"], trained: ["mechanics"] }),
  feat("Zero Range", "zero-range", "Com arma à distância contra um alvo adjacente ou no seu espaço, +1 no ataque e +1 dado de dano. Não acumula com o dano extra de Burst Fire ou Rapid Shot; não vale para armas pesadas, de veículo ou combate de naves.", F("Point Blank Shot", "point-blank-shot"))
];

/* Destinos de legado (Cap. 2): referência, como itens de feat numa pasta própria. */
const LF = "Legados (Legacy Era)";
const LIMG = "icons/sundries/documents/document-sealed-signatures-red.webp";
const LEGACY = " <em>Legacy destiny: gasta 1 Ponto de Destino como ação livre. Abraçar o legado: ao cumprir um objetivo digno da família, +2 de destino num ataque ou teste nas próximas 24 h; agir de forma indigna dá −2 no primeiro ataque de cada encontro por 24 h. Negar o legado: inverte as condições. Trocar de postura: por 24 h sem bônus de moral ou intuição e sem rerrolagens.</em>";
const L = (name, key, prereq, benefit) => feat(name, key, `<strong>Pré-requisito:</strong> ${prereq}. ${benefit}${LEGACY}`, { text: prereq }, { folder: LF, img: LIMG });
const N20 = c => `Trata o próximo teste de ${c} como se tivesse tirado 20 (não é um 20 natural para outros efeitos).`;
export const legacies = [
  L("Ackbar Legacy", "legacy-ackbar", "Mon Calamari", "Dobra qualquer bônus de intuição, moral ou competência que você conceda como parte de um talento ou habilidade especial."),
  L("Antilles Legacy", "legacy-antilles", "Humano ou quase-humano", N20("Pilot")),
  L("Darklighter Legacy", "legacy-darklighter", "Humano ou quase-humano", "Nega automaticamente um ataque contra um aliado adjacente ou veículo aliado."),
  L("Droid Legacy", "legacy-droid", "Droide", N20("Knowledge")),
  L("Fel Legacy", "legacy-fel", "Humano ou quase-humano", "Todos os aliados em linha de visão recebem +5 de destino na Vontade até o fim do encontro."),
  L("Fett Legacy", "legacy-fett", "Humano ou quase-humano", "Até o fim do encontro, acerta crítico com 19 ou 20 natural."),
  L("Fey'lya Legacy", "legacy-feylya", "Bothan", N20("Persuasion")),
  L("Halcyon/Horn Legacy", "legacy-halcyon-horn", "Humano ou quase-humano", "Trata qualquer teste de perícia para ativar um efeito mental como se tivesse tirado 20."),
  L("Koon Legacy", "legacy-koon", "Kel Dor", N20("Use the Force")),
  L("Koth Legacy", "legacy-koth", "Zabrak", "Até o fim do encontro, não desce na trilha de condição por ataques."),
  L("Mundi Legacy", "legacy-mundi", "Cerean", N20("Perception")),
  L("Nadon Legacy", "legacy-nadon", "Ithorian", N20("Treat Injury")),
  L("Nunb Legacy", "legacy-nunb", "Sullustan", N20("Pilot")),
  L("Organa Legacy", "legacy-organa", "Humano ou quase-humano", N20("Persuasion")),
  L("Qel-Droma Legacy", "legacy-qel-droma", "Humano ou quase-humano", "Até o fim do encontro, dobra os resultados dos Pontos da Força somados a ataques ou testes de perícia."),
  L("Secura Legacy", "legacy-secura", "Twi'lek", "+2 quadrados de deslocamento até o fim do encontro."),
  L("Skywalker Legacy", "legacy-skywalker", "Humano ou quase-humano", N20("Use the Force")),
  L("Solo Legacy", "legacy-solo", "Humano ou quase-humano", N20("Mechanics")),
  L("Sunrider Legacy", "legacy-sunrider", "Humano ou quase-humano", "Todos os aliados em linha de visão ganham PV bônus iguais a 15 + seu bônus de Carisma (mín. +1) até o fim do encontro."),
  L("Tarpals Legacy", "legacy-tarpals", "Gungan", "Remove todos os efeitos mentais que o afetam e recebe +5 de destino na Vontade contra efeitos mentais até o fim do encontro."),
  L("Tetsu Legacy", "legacy-tetsu", "Rodian", N20("Survival")),
  L("Vao Legacy", "legacy-vao", "Twi'lek", "Recupera todos os PV, mas sofre −2 em ataques e perícias até o fim do encontro.")
];

export const CLASS_BONUS_FEATS = {
  jedi: ["attack-combo-melee", "brink-of-death", "feat-of-strength", "grapple-resistance"],
  noble: ["biotech-specialist", "biotech-surgery", "return-fire", "returning-bug"],
  scoundrel: ["attack-combo-ranged", "biotech-specialist", "fatal-hit", "return-fire", "returning-bug", "vehicle-systems-expertise", "zero-range"],
  scout: ["attack-combo-ranged", "fatal-hit", "feat-of-strength", "grapple-resistance", "return-fire", "vehicle-systems-expertise"],
  soldier: ["attack-combo-fire-and-strike", "attack-combo-melee", "attack-combo-ranged", "autofire-assault", "autofire-sweep", "brink-of-death", "fatal-hit", "feat-of-strength", "galactic-alliance-military-training", "grapple-resistance", "multi-grab", "knock-heads", "rancor-crush", "zero-range"]
};
