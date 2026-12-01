// Legacy Era Campaign Guide — talentos novos (Caps. 2-3). Textos resumidos.
const SRC = "Legacy Era Campaign Guide";
const P = (o = {}) => ({
  text: "", abilities: {}, bab: 0, level: 0, trained: [], feats: [], featsAny: [], talents: [], talentsAny: [],
  talentTrees: { trees: [], count: 0 }, forceTalents: 0, forceTechniques: 0, forcePowers: [], sameChoice: "",
  species: [], sizes: [], darkSide: "", nonDroid: false, droidOnly: false, locomotion: [], appendage: false, ...o
});
const IMG = { talent: "icons/magic/symbols/star-yellow.webp", forceTalent: "icons/magic/control/silhouette-aura-energy.webp" };
let TREE = "";
let CAT = "talent";
const tree = (n, c = "talent") => { TREE = n; CAT = c; };
const t = (name, key, text, pre = {}, o = {}) => ({
  name, type: "talent", img: IMG[CAT],
  system: { key, tree: TREE, category: CAT, classes: [], source: SRC, description: `<p>${text}</p>`, prerequisites: P(pre),
    choice: { type: o.choice ?? "", value: "", options: [] }, repeatable: !!o.repeatable, modifiers: o.modifiers ?? [], rerolls: o.rerolls ?? [] }
});
const T = (text, ...k) => ({ text, talents: k });
const TR = (text, ...k) => ({ text, trained: k });
const out = [];
const push = (...x) => out.push(...x);

/* ---------------- Jedi ---------------- */
tree("Jedi Consular");
push(
  t("Aggressive Negotiator", "aggressive-negotiator", "Sempre que causar dano a um oponente com um ataque de sabre de luz, pode escolher 10 em Persuasion até o fim do seu próximo turno, mesmo onde normalmente não poderia.", T("Adept Negotiator", "adept-negotiator")),
  t("Consular's Wisdom", "consulars-wisdom", "1/encontro, ação rápida: um aliado em linha de visão que possa ouvi-lo e entendê-lo soma o seu bônus de Sabedoria à Vontade contra efeitos mentais até o fim do encontro.", T("Adept Negotiator", "adept-negotiator")),
  t("Entreat Aid", "entreat-aid", "1/turno, ação rápida e 1 Ponto da Força: um aliado adjacente usa Aid Another como reação para ajudar seu teste de perícia (feito antes do fim do seu turno). Um aliado que já ajudou você desde seu último turno não pode ser alvo.")
);
tree("Jedi Guardian");
push(t("Defensive Acuity", "defensive-acuity", "Ao lutar defensivamente, causa +1 dado de dano com sabre de luz e recebe +2 de circunstância em Use the Force para negar ataques com Block ou Deflect, até o fim do seu próximo turno."));
tree("Jedi Sentinel");
push(t("Dark Side Bane", "dark-side-bane", "Ao usar um poder da Força que causa dano contra uma criatura com Pontuação do Lado Sombrio 1+, causa dano extra igual ao seu bônus de Carisma (mín. +1).", T("Dark Side Sense", "dark-side-sense")));
tree("Lightsaber Combat");
push(
  t("Cortosis Gauntlet Block", "cortosis-gauntlet-block", "Pode usar Block sem sabre de luz se estiver usando uma manopla de cortosis. Se bloquear um ataque de sabre de luz assim, o sabre atacante é desativado.", { text: "Armor Proficiency (light, medium)", feats: ["armor-proficiency-light", "armor-proficiency-medium"] }),
  t("Precision", "precision", "Ação rápida: faz um ataque corpo a corpo com sabre de luz contra um oponente adjacente; se acertar, causa dano normal e reduz o deslocamento do alvo a 2 quadrados até o fim do seu próximo turno.")
);

/* ---------------- Noble ---------------- */
tree("Provocateur");
push(
  t("Cast Suspicion", "cast-suspicion", "Ação rápida: um inimigo em linha de visão perde os bônus de moral e intuição nos ataques e não pode ser ajudado (Aid Another) pelos aliados até o fim do seu próximo turno."),
  t("Distress to Discord", "distress-to-discord", "Sempre que um aliado em linha de visão usar o Second Wind, todos os inimigos a até 2 quadrados desse aliado perdem o bônus de Destreza na Reflexos até o fim do seu próximo turno."),
  t("Friend or Foe", "friend-or-foe", "1/turno, reação quando um aliado em linha de visão é errado por um ataque à distância: designa um inimigo adjacente ao aliado; compare o ataque com a Reflexos desse inimigo e, se acertar, o ataque o atinge.", T("Cast Suspicion", "cast-suspicion")),
  t("Seize the Moment (Provocateur)", "seize-the-moment-provocateur", "1/turno, reação quando um inimigo cai a 0 PV ou desce na trilha: um aliado em linha de visão usa o Second Wind imediatamente (ação livre) e recupera PV adicionais iguais ao seu nível de classe.", T("Distress to Discord", "distress-to-discord")),
  t("Stolen Advantage", "stolen-advantage", "Reação quando um inimigo em linha de visão usa Aid Another: o inimigo falha automaticamente e um aliado seu em linha de visão recebe +2 no próximo ataque antes do fim do seu próximo turno.", T("Cast Suspicion", "cast-suspicion")),
  t("True Betrayal", "true-betrayal", "Ação padrão: Persuasion contra a Vontade de um inimigo em linha de visão que possa ouvi-lo e entendê-lo; se igualar ou superar, ele faz imediatamente um ataque (ação livre) contra outro alvo à sua escolha (corpo a corpo adjacente ou à distância à queima-roupa). +5 na Vontade se o alvo for de nível maior. Efeito mental.", T("Cast Suspicion, Friend or Foe", "cast-suspicion", "friend-or-foe"))
);

/* ---------------- Scoundrel ---------------- */
tree("Misfortune");
push(
  t("Seducer", "seducer", "Se falhar num teste de Persuasion para mudar a atitude de alguém, pode rerrolar imediatamente usando Deception no lugar de Persuasion (fica com o novo resultado)."),
  t("Seize Object", "seize-object", "1/encontro, ação de movimento: ataque de desarme com +10 para tomar um objeto segurado, carregado ou vestido por um alvo adjacente; se acertar, você fica com o objeto. Precisa de uma mão livre; não substitui o desarme e o uso não pode ser escondido do alvo.")
);
tree("Yuuzhan Vong Biotech");
push(
  t("Biotech Adept", "biotech-adept", "Pode rerrolar Knowledge (life sciences) ou Treat Injury para usar ou consertar dispositivos e armas biotecnológicos (fica com o segundo resultado)."),
  t("Bugbite", "bugbite", "+1 dado de dano com razor bugs e thud bugs."),
  t("Curved Throw", "curved-throw", "Ação rápida: ignora cobertura (não total) no próximo ataque com thud bug ou razor bug antes do fim do seu turno.", T("Bugbite", "bugbite")),
  t("Surprising Weapons", "surprising-weapons", "Ao acertar um inimigo com anfibastão, thud bug ou razor bug e o ataque também superar a Vontade dele, o alvo fica desprevenido contra você até o fim do seu próximo turno."),
  t("Veiled Biotech", "veiled-biotech", "+10 de competência em Deception e Stealth para esconder biotecnologia ou implantes; saca um item biotecnológico escondido como ação rápida e, se atacar com ele no mesmo turno, o alvo perde o bônus de Destreza na Reflexos contra esse primeiro ataque.", TR("treinado em Stealth", "stealth"))
);

/* ---------------- Scout ---------------- */
tree("Versatility");
push(
  t("Adapt and Survive", "adapt-and-survive", "Quando um inimigo a até 24 quadrados e em linha de visão recebe um bônus de intuição ou moral, você também recebe esse bônus até o fim do seu próximo turno."),
  t("Defensive Protection", "defensive-protection", "Reação, 1 Ponto da Força: soma o resultado do Ponto da Força a uma das suas Defesas ou de um aliado adjacente até o início do seu próximo turno."),
  t("Quick on Your Feet", "quick-on-your-feet", "1/encontro, move até o seu deslocamento como reação."),
  t("Ready and Willing", "ready-and-willing", "Ao preparar uma ação, pode executá-la a qualquer momento antes do início do seu próximo turno, no fim do turno atual, depois que a criatura, droide ou veículo agente terminar sua ação."),
  t("Unbalancing Adaptation", "unbalancing-adaptation", "Ao usar Adapt and Survive, também nega o bônus que disparou o talento a um inimigo em linha de visão.", T("Adapt and Survive", "adapt-and-survive"))
);

/* ---------------- Soldier ---------------- */
tree("Brute Squad");
push(
  t("Gang Leader", "gang-leader", "1/encontro, ao intimidar com Persuasion, +1 no teste por aliado a até 6 quadrados de você e em linha de visão do alvo (máx. +5)."),
  t("Melee Assault", "melee-assault", "Ataque corpo a corpo contra um alvo adjacente a um ou mais aliados seus: compare com a Fortitude e a Reflexos; se acertar as duas, +1 dado de dano e o alvo cai derrubado."),
  t("Melee Brute", "melee-brute", "Ataque corpo a corpo contra um alvo adjacente a um ou mais aliados seus: compare com a Fortitude e a Reflexos; se acertar as duas, o deslocamento do alvo cai em 2 quadrados e ele sofre −2 na Reflexos até o fim do seu próximo turno."),
  t("Melee Opportunist", "melee-opportunist", "1/encontro, quando um aliado acerta um ataque corpo a corpo num alvo adjacente a você, faz um ataque corpo a corpo contra ele como reação, com +2."),
  t("Squad Brutality", "squad-brutality", "Ao acertar um ataque corpo a corpo num alvo adjacente a um ou mais aliados seus, pode rerrolar o dano, ficando com o melhor."),
  t("Squad Superiority", "squad-superiority", "Sempre que você e pelo menos dois aliados estiverem adjacentes ao mesmo alvo, ele fica desprevenido contra você.")
);
tree("Brawler");
push(
  t("Grabber", "grabber", "Não sofre o −5 ao usar a ação de agarrar (grab)."),
  t("Hammerblow", "hammerblow", "Desarmado e sem itens nas mãos, dobra o bônus de Força nos ataques desarmados."),
  t("Strong Grab", "strong-grab", "Quem você agarrar precisa usar uma rodada completa (em vez de ação padrão) para se soltar.")
);
tree("Weapon Specialist");
push(t("Improved Suppression Fire", "improved-suppression-fire", "Ao suprimir um inimigo com sucesso (Aid Another), ele sofre −5 nos ataques até o início do seu próximo turno. Com arma em autofire numa área, cada inimigo nela sofre −2 nos ataques até o início do seu próximo turno, acerte ou não."));

/* ---------------- Classes de prestígio ---------------- */
tree("Force Hunter");
push(
  t("Force Blank", "force-blank", "Quem tenta detectá-lo com Sense Surroundings (Use the Force) sofre −10."),
  t("Lightsaber Evasion", "lightsaber-evasion", "Quando um inimigo erra um ataque corpo a corpo com sabre de luz contra você, pode mover até 2 quadrados em qualquer direção sem provocar ataques de oportunidade."),
  t("Precision Fire", "precision-fire", "Ao mirar antes de um ataque à distância, a CD para negar o ataque com Deflect aumenta em 5."),
  t("Steel Mind", "steel-mind", "Se resistir a um poder da Força que afeta a mente, quem o usou não pode usar o mesmo poder contra você pelo resto do encontro."),
  t("Strong-Willed", "strong-willed", "Soma seu nível de classe à Vontade contra testes de Use the Force."),
  t("Telekinetic Resistance", "telekinetic-resistance", "Quando um poder da Força o move, a distância movida cai à metade.")
);
tree("Protection");
push(
  t("Armored Guard", "armored-guard", "Ao usar Ward, o bônus de cobertura do aliado na Reflexos aumenta em metade do bônus de armadura natural e de armadura que você usa.", T("Ward", "ward")),
  t("Bodyguard's Sacrifice", "bodyguards-sacrifice", "Reação a um ataque bem-sucedido contra um aliado adjacente: você recebe parte ou todo o dano (o resto vai ao alvo). Depois disso, não pode usar de novo até o fim do seu próximo turno."),
  t("Guard's Endurance", "guards-endurance", "Ao começar o turno adjacente ao alvo do seu Ward, ganha PV bônus iguais ao seu nível de personagem até o início do próximo turno (o dano tira primeiro deles; não acumulam).", T("Ward", "ward")),
  t("Lifesaver", "lifesaver", "1/encontro, reação quando um aliado sofre dano igual ou maior que o Limiar ou cai a 0 PV: move até o seu deslocamento terminando adjacente a ele (provoca normalmente) e recebe todo o dano em vez dele.", T("Bodyguard's Sacrifice", "bodyguards-sacrifice")),
  t("Out of Harm's Way (Protection)", "out-of-harms-way-protection", "Ação de movimento: um aliado a até 6 quadrados move até o deslocamento dele, desde que termine adjacente a você. Não provoca ataques de oportunidade."),
  t("Roll With It", "roll-with-it", "Ao receber dano no lugar de um aliado (inclusive com Harm's Way), ganha RD igual ao seu nível de classe até o fim do seu próximo turno.", T("Bodyguard's Sacrifice, Take the Hit", "bodyguards-sacrifice", "take-the-hit")),
  t("Take the Hit", "take-the-hit", "Ao receber dano no lugar de um aliado por um talento (inclusive Harm's Way), seu Limiar de Dano aumenta em 5 contra esse dano.", T("Bodyguard's Sacrifice", "bodyguards-sacrifice")),
  t("Ward", "ward", "Ação rápida: designa um aliado adjacente; até o fim do seu próximo turno, enquanto ele estiver adjacente, você lhe dá cobertura leve contra todos os inimigos. Não pode designá-lo de novo se o usou desde seu último turno, nem usar se você mesmo for o protegido de outro aliado.")
);
tree("Carbineer");
push(
  t("Blowback", "blowback", "Ao causar com um rifle dano acima do Limiar do alvo, pode empurrá-lo 1 quadrado para longe de você."),
  t("Close Contact", "close-contact", "A faixa de queima-roupa de rifles e carabinas aumenta em 5 quadrados (a curta começa 5 quadrados depois, mas termina no mesmo ponto). Pode ser escolhido até duas vezes (máx. +10).", {}, { repeatable: true }),
  t("Old Faithful", "old-faithful", "A característica de classe trusty sidearm do Gunslinger também se aplica a qualquer rifle ou carabina que você use."),
  t("Opportunity Fire", "opportunity-fire", "+2 nos ataques de oportunidade feitos com rifles."),
  t("Rifle Master", "rifle-master", "Trata todos os rifles como armas precisas (sem penalidade a curta distância)."),
  t("Shoot from the Hip", "shoot-from-the-hip", "Sempre pode usar um rifle para fazer ataques de oportunidade."),
  t("Snap Shot", "snap-shot", "Não provoca ataques de oportunidade ao mirar com rifle ou carabina com a coronha estendida.")
);
tree("Jedi Refugee");
push(
  t("Cover Your Tracks", "cover-your-tracks", "Quem tenta localizá-lo com Gather Information sofre −5."),
  t("Difficult to Sense", "difficult-to-sense", "Pode rerrolar testes resistidos de Use the Force para esconder sua presença de quem tenta senti-la, ficando com o melhor."),
  t("Force Veil", "force-veil", "O raio em que outros usuários da Força podem detectá-lo cai para 10 km (em vez de 100 km).", T("Difficult to Sense", "difficult-to-sense")),
  t("Jedi Network", "jedi-network", "1/sessão, em área civilizada, recorre a simpatizantes Jedi para: obter equipamento ou créditos (até nível de classe × 500); informação (Gather Information automático até CD 20); atendimento médico para você e até três aliados (até 24 h); ou um esconderijo seguro (dias iguais ao nível de Jedi Knight; depois disso, 1d20 diário, 15+ descobre).")
);
tree("Fugitive Commander");
push(
  t("Disciplined Trickery", "disciplined-trickery", "1/turno, reação: um aliado a até 12 quadrados em linha de visão rerrola um teste de Deception ou Stealth (fica com o segundo, mesmo que pior)."),
  t("Group Perception", "group-perception", "Ao fazer Perception, todos os aliados a até 6 quadrados também fazem o teste, e o grupo usa o maior resultado."),
  t("Hasty Withdrawal", "hasty-withdrawal", "1/turno, ação rápida: aliados iguais ao seu bônus de Carisma (mín. 1), a até 12 quadrados e em linha de visão, fazem a ação de retirada (withdraw) imediatamente como ação livre."),
  t("Stalwart Subordinates", "stalwart-subordinates", "Quando um aliado a até 12 quadrados e em linha de visão é alvo de um teste de perícia contra a Vontade, quem faz o teste rola duas vezes e fica com o pior."),
  t("Stay in the Fight", "stay-in-the-fight", "Ação rápida: remove um efeito mental ou de medo de um aliado a até 12 quadrados e em linha de visão, que também ganha PV bônus iguais a 10 + seu nível de classe.", T("Stalwart Subordinates", "stalwart-subordinates")),
  t("Stealthy Withdrawal", "stealthy-withdrawal", "Quando um aliado faz retirada pelo seu Hasty Withdrawal e termina com cobertura ou camuflagem contra todos os inimigos, pode fazer um teste de Stealth para se esgueirar como ação livre.", T("Hasty Withdrawal", "hasty-withdrawal"))
);
tree("Sith Commander");
push(
  t("Desperate Measures", "desperate-measures", "1/encontro, ação rápida: todos os aliados a até 12 quadrados e em linha de visão fazem imediatamente um ataque com −5.", T("Focus Terror", "focus-terror")),
  t("Focus Terror", "focus-terror", "1/encontro, ação rápida: aliados a até 12 quadrados e em linha de visão sobem +2 passos na trilha de condição, mas sofrem −2 em ataques e perícias por rodadas iguais ao seu nível de personagem."),
  t("Incite Rage", "incite-rage", "1/encontro, ação rápida: aliados a até 12 quadrados e em linha de visão recebem +1 de fúria nos ataques e −2 na Reflexos até o fim do encontro ou até você cair inconsciente ou morrer."),
  t("Power of Hatred", "power-of-hatred", "1/encontro, ação rápida: cada aliado em linha de visão com menos da metade dos PV ganha PV bônus iguais ao seu nível de personagem (perdidos no fim do encontro; não acumulam).", T("Incite Rage", "incite-rage"))
);
tree("Knight's Armor");
push(
  t("Armored Augmentation I", "armored-augmentation-i", "1/encontro, ação rápida, 1 Ponto da Força: soma o bônus de armadura na Reflexos ao seu Limiar de Dano até o fim do encontro.", { text: "Armor Proficiency com a armadura usada" }),
  t("Armored Augmentation II", "armored-augmentation-ii", "Ao usar Armored Augmentation I, também ganha RD igual a 2 × o bônus de equipamento da armadura na Fortitude.", T("Armored Augmentation I", "armored-augmentation-i")),
  t("Armor Mastery (Imperial Knight)", "armor-mastery-knight", "Na Reflexos, pode somar seu nível heroico + metade do bônus de armadura, ou o bônus de armadura, o que for maior (precisa ser proficiente). Conta como Armored Defense e Improved Armored Defense para pré-requisitos."),
  t("Cortosis Defense", "cortosis-defense", "+2 em testes resistidos de ataque desarmado contra ataques de sabre de luz ao aparar com manopla de cortosis."),
  t("Cortosis Retaliation", "cortosis-retaliation", "Ao aparar com sucesso um ataque de sabre com a manopla de cortosis, faz imediatamente um ataque de oportunidade contra o atacante.", T("Cortosis Defense", "cortosis-defense"))
);
tree("Knight's Resolve");
push(
  t("Knight's Morale", "knights-morale", "Quando um aliado a até 12 quadrados e em linha de visão acerta um ataque com sabre de luz, você recebe +1 de moral em todas as Defesas até o fim do seu próximo turno."),
  t("Oath of Duty", "oath-of-duty", "Quando um aliado a até 12 quadrados e em linha de visão acerta um ataque com sabre de luz, você ganha PV bônus iguais a 3 × seu nível de classe até o fim do seu próximo turno (não acumulam)."),
  t("Praetoria Ishu", "praetoria-ishu", "Pode usar Block para negar um ataque corpo a corpo contra um aliado adjacente e Deflect para negar um ataque à distância contra um aliado adjacente.", T("Block, Deflect", "block", "deflect")),
  t("Praetoria Vonil", "praetoria-vonil", "Empunhando um único sabre com as duas mãos, causa +1 dado de dano se tiver movido pelo menos 1 quadrado no turno antes de atacar.", { text: "Weapon Focus (lightsabers)", feats: ["weapon-focus"] }),
  t("Strength of the Empire", "strength-of-the-empire", "Quando um aliado a até 12 quadrados e em linha de visão acerta um ataque com sabre, você causa +1 dado de dano no próximo ataque de sabre até o fim do seu próximo turno.", T("Knight's Morale", "knights-morale"))
);
const IMPL = " Ao fim do encontro, quem recebeu um ou mais desses implantes desce −3 passos persistentes na trilha (removidos com 8 horas de descanso ou cirurgia bem-sucedida).";
tree("Implant");
push(
  t("Adrenaline Implant", "adrenaline-implant", `1/encontro, ação padrão: uma criatura viva adjacente e voluntária ganha 10 PV bônus no início de cada turno dela (não acumulam), até o fim do encontro.${IMPL}`),
  t("Precision Implant", "precision-implant", `1/encontro, ação padrão: uma criatura viva adjacente e voluntária recebe +1 de equipamento nos ataques até o fim do encontro.${IMPL}`),
  t("Resilience Implant", "resilience-implant", `1/encontro, ação padrão: uma criatura viva adjacente e voluntária recebe +5 de equipamento no Limiar de Dano até o fim do encontro.${IMPL}`),
  t("Speed Implant", "speed-implant", `1/encontro, ação padrão: uma criatura viva adjacente e voluntária recebe +2 quadrados de deslocamento até o fim do encontro.${IMPL}`),
  t("Strength Implant", "strength-implant", `1/encontro, ação padrão: uma criatura viva adjacente e voluntária causa +1 dado de dano nos ataques corpo a corpo até o fim do encontro.${IMPL}`)
);
tree("Shaper");
push(
  t("Biotech Mastery", "biotech-mastery", "Com o feat Biotech Specialist, faz as modificações na metade do tempo e do custo, e pode escolher 10 no teste de Mechanics mesmo distraído ou ameaçado (não pode escolher 20)."),
  t("Expedient Mending", "expedient-mending", "Faz o conserto temporário de biotecnologia (Treat Injury) como ação padrão em vez de rodada completa.", T("Expert Shaper", "expert-shaper")),
  t("Expert Shaper", "expert-shaper", "Pode rerrolar qualquer teste de Treat Injury para consertar ou modificar um objeto biotecnológico (fica com o novo resultado)."),
  t("Master Mender", "master-mender", "Ao consertar temporariamente um dispositivo biotecnológico, ele sobe +4 passos na trilha; no fim da cena, desce só −3 passos e só fica desativado se isso o levar a −5.", T("Expert Shaper", "expert-shaper")),
  t("Skilled Implanter", "skilled-implanter", "Ao instalar um implante com Biotech Surgery, o bônus de ataque do implante contra a Fortitude do receptor cai à metade.", { text: "Biotech Surgery", feats: ["biotech-surgery"] })
);

export default out;
export const CLASS_TREES = {
  noble: ["Provocateur"], charlatan: ["Provocateur"], scoundrel: ["Yuuzhan Vong Biotech"], scout: ["Versatility"], soldier: ["Brute Squad"],
  "bounty-hunter": ["Force Hunter"], "elite-trooper": ["Protection"], gunslinger: ["Carbineer"], "jedi-knight": ["Jedi Refugee"],
  officer: ["Fugitive Commander"], "sith-apprentice": ["Sith Commander"]
};
