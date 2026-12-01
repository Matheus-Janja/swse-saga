// Legacy Era Campaign Guide — Cap. 4: poderes, talentos, técnicas e tradições da Força. Efeitos resumidos.
// (Force shield já vem do The Force Unleashed Campaign Guide.)
const SRC = "Legacy Era Campaign Guide";
const P = (o = {}) => ({
  text: "", abilities: {}, bab: 0, level: 0, trained: [], feats: [], featsAny: [], talents: [], talentsAny: [],
  talentTrees: { trees: [], count: 0 }, forceTalents: 0, forceTechniques: 0, forcePowers: [], sameChoice: "",
  species: [], sizes: [], darkSide: "", nonDroid: false, droidOnly: false, locomotion: [], appendage: false, ...o
});
const fp = (name, key, o) => ({
  name, type: "forcePower", img: o.img ?? "icons/magic/lightning/bolt-strike-blue.webp",
  system: { key, descriptors: [], time: "", target: "", defense: "", dcs: [], special: "", uses: 1, spent: 0, damage: "", source: SRC, ...o, description: `<p>${o.description}</p>` },
  folder: "Poderes da Força"
});
const dc = (n, text) => ({ dc: n, text });

export const powers = [
  fp("Ballistakinesis", "ballistakinesis", { descriptors: ["telekinetic"], time: "Ação padrão", target: "Todos os alvos numa área 2×2 a até 12 quadrados e em linha de visão", defense: "reflex", img: "icons/magic/earth/projectiles-stone-salvo.webp",
    description: "Você lança uma chuva de detritos perigosos numa área.",
    dcs: [dc(0, "Compare com a Reflexos de cada alvo: quem for superado sofre 3d8 de dano (concussão, perfuração ou corte, à escolha) e −2 nos ataques até o início do seu próximo turno. Ataque de área.")],
    special: "Ponto da Força: quem não for superado sofre metade do dano." }),
  fp("Combustion", "combustion", { time: "Ação padrão", target: "Todos os alvos numa área 2×2 a até 12 quadrados e em linha de visão", defense: "fortitude", img: "icons/magic/fire/explosion-fireball-small-orange.webp",
    description: "Você agita partículas no ar criando uma chuva pirocinética de faíscas.",
    dcs: [dc(0, "Compare com a Fortitude de cada alvo: quem for superado sofre 4d6 de dano de fogo e pega fogo; quem não for sofre metade e não pega fogo. O resultado do teste é o bônus de ataque do fogo a cada rodada. Ataque de área.")],
    special: "Ponto da Força: um alvo atingido desce −1 passo na trilha de condição." }),
  fp("Dark Transfer", "dark-transfer", { descriptors: ["darkSide"], time: "Ação padrão", target: "Uma criatura viva tocada", img: "icons/magic/unholy/hand-light-pink.webp",
    description: "Você usa o lado sombrio para restaurar a vitalidade de um ser vivo.",
    dcs: [dc(15, "O alvo recupera PV iguais ao seu nível de personagem."), dc(20, "2 × o nível."), dc(25, "3 × o nível."), dc(30, "4 × o nível.")],
    special: "A cada uso você desce −1 passo persistente na trilha (8 horas de descanso para remover) e ganha 1 ponto de Lado Sombrio. Ponto da Força: evita a descida na trilha." }),
  fp("Detonate", "detonate", { descriptors: ["telekinetic"], time: "Ação padrão", target: "Um objeto sem dono a até 12 quadrados e em linha de visão", img: "icons/magic/sonic/explosion-impact-shock-wave.webp",
    description: "Você pressiona os pontos fracos de um objeto até despedaçá-lo.",
    dcs: [dc(20, "O objeto sofre 4d6 de dano."), dc(25, "6d6."), dc(30, "8d6."), dc(35, "10d6.")],
    special: "Ponto da Força: +2d6 de dano." }),
  fp("Enlighten", "enlighten", { descriptors: ["lightSide", "mindAffecting"], time: "Ação rápida ou reação", target: "Um aliado a até 12 quadrados e em linha de visão", img: "icons/magic/perception/eye-ringed-glow-yellow.webp",
    description: "Você compartilha telepaticamente visões do futuro próximo com um aliado.",
    dcs: [dc(0, "O aliado pode usar o resultado do teste no lugar de um ataque, teste de perícia ou teste resistido antes do início do seu próximo turno, ou no lugar de uma das Defesas dele até o início do seu próximo turno.")],
    special: "Ponto da Força: o efeito dura até o fim do seu próximo turno." }),
  fp("Lightning Burst", "lightning-burst", { descriptors: ["darkSide"], time: "Ação padrão", target: "Todos os inimigos adjacentes", defense: "reflex", img: "icons/magic/lightning/bolt-strike-purple.webp",
    description: "Relâmpagos do lado sombrio saem do seu corpo e atingem os inimigos ao redor.",
    dcs: [dc(0, "Compare com a Reflexos de cada alvo: quem for superado sofre 3d6 de dano da Força e desce −1 passo na trilha; quem não for sofre metade e não desce.")],
    special: "Ponto da Força: +2d6 de dano. Pode manter como ação padrão se não tiver se movido desde a ativação (novo teste contra cada alvo)." }),
  fp("Obscure", "obscure", { descriptors: ["mindAffecting"], time: "Reação", target: "Um inimigo a até 12 quadrados e em linha de visão que acabou de atacar", defense: "will", img: "icons/magic/perception/silhouette-stealth-shadow.webp",
    description: "Você nubla a mente do inimigo, dificultando que ele enxergue o alvo.",
    dcs: [dc(0, "Compare com a Vontade: se superar, o alvo sofre −5 no ataque; se errar, você pode fazê-lo rerrolar o ataque contra outra criatura adjacente ao alvo original (também com −5).")],
    special: "Ponto da Força: a penalidade vale para todos os ataques do alvo até o início do próximo turno dele." }),
  fp("Prescience", "prescience", { time: "Ação rápida", target: "Um inimigo em linha de visão", img: "icons/magic/perception/third-eye-blue-red.webp",
    description: "A Força lhe dá um lampejo de intuição sobre o inimigo.",
    dcs: [dc(15, "Até o fim do seu próximo turno, +1 de intuição em todas as Defesas contra ataques ou efeitos do alvo e +1 de intuição nos ataques contra ele."), dc(20, "+2."), dc(25, "+3.")],
    special: "Ponto da Força: afeta mais um inimigo em linha de visão." }),
  fp("Stagger", "stagger", { descriptors: ["telekinetic"], time: "Ação rápida", target: "Um inimigo adjacente", defense: "fortitude", img: "icons/magic/air/wind-stream-blue-gray.webp",
    description: "Você golpeia um inimigo próximo com a Força, fazendo-o cambalear.",
    dcs: [dc(0, "Compare com a Fortitude: se superar, o alvo sofre 2d6 de dano da Força e é empurrado 1 quadrado (sem provocar ataques de oportunidade).")],
    special: "Ponto da Força: afeta todos os inimigos adjacentes (compare com a Fortitude de cada um)." })
];

const IMG = { forceTalent: "icons/magic/control/silhouette-aura-energy.webp", forceTechnique: "icons/magic/perception/eye-ringed-glow-angry-small-teal.webp" };
let TREE = "";
let CAT = "forceTalent";
const tree = (n, c = "forceTalent") => { TREE = n; CAT = c; };
const t = (name, key, text, pre = {}, o = {}) => ({
  name, type: "talent", img: IMG[CAT],
  system: { key, tree: TREE, category: CAT, classes: [], source: SRC, description: `<p>${text}</p>`, prerequisites: P(pre), choice: { type: "", value: "", options: [] }, repeatable: !!o.repeatable, modifiers: [], rerolls: [] }
});
const pre = (text, o = {}) => ({ text, ...o });
const FPW = (k, n) => pre(n, { forcePowers: [k] });
const out = [];
const push = (...x) => out.push(...x);

tree("Alter");
push(t("Move Massive Object", "move-massive-object", "Ao mover com sucesso com move object um objeto Grande ou maior, 1 Ponto da Força: em vez de arremessá-lo num alvo, faz um ataque de área (Grande 2×2, Enorme 3×3, Gargantuesco 4×4, Colossal ou maior 6×6) comparando o Use the Force à Reflexos de cada criatura, droide e veículo; quem for superado sofre o dano do objeto, os demais metade.", pre("Telekinetic Power, move object", { talents: ["telekinetic-power"], forcePowers: ["move-object"] })));
tree("Control");
push(t("Telekinetic Stability", "telekinetic-stability", "Quando um ataque ou efeito o moveria contra a sua vontade (Bantha Rush, Force thrust, stagger), gaste 1 Ponto da Força para anular o movimento."));
tree("Dark Side");
push(t("Dark Preservation", "dark-preservation", "Quando um efeito o faria descer na trilha de condição, gaste 1 Ponto da Força e aumente sua Pontuação do Lado Sombrio em 1 para anular a descida.", pre("Power of the Dark Side", { talents: ["power-of-the-dark-side"] })));

tree("Force Techniques", "forceTechnique");
push(
  t("Detoxify Poison", "detoxify-poison", "Pode usar vital transfer para tratar um veneno: compare o Use the Force com a CD do veneno; se igualar ou superar, desintoxica como a aplicação de Treat Injury.", FPW("vital-transfer", "vital transfer")),
  t("Improved Ballistakinesis", "improved-ballistakinesis", "Com ballistakinesis, 1 Ponto da Força: atinge uma área 3×3 em vez de 2×2.", FPW("ballistakinesis", "ballistakinesis")),
  t("Improved Dark Transfer", "improved-dark-transfer", "Com dark transfer, 1 Ponto da Força: revive uma criatura morta desde o fim do seu último turno (Use the Force CD 25); ela fica inconsciente em vez de morta e não cura PV.", FPW("dark-transfer", "dark transfer")),
  t("Improved Detonate", "improved-detonate", "Com detonate, compare o Use the Force à Reflexos dos inimigos a até 2 quadrados do objeto; quem for superado sofre dano cortante igual à metade do dano do objeto. Ataque de área.", FPW("detonate", "detonate")),
  t("Improved Enlighten", "improved-enlighten", "Com enlighten, 1 Ponto da Força: afeta mais um aliado.", FPW("enlighten", "enlighten")),
  t("Improved Lightning Burst", "improved-lightning-burst", "Com lightning burst, compare também com a Fortitude de cada alvo; quem tiver Reflexos e Fortitude superadas é empurrado 1 quadrado e derrubado (sem ataques de oportunidade).", FPW("lightning-burst", "lightning burst")),
  t("Improved Obscure", "improved-obscure", "Com obscure, 1 Ponto da Força: +5 da Força no teste de Use the Force.", FPW("obscure", "obscure")),
  t("Improved Force Shield", "improved-force-shield", "Com Force shield, 1 Ponto da Força: o escudo protege também os aliados adjacentes. Ou 1 Ponto de Destino: protege um veículo que você ocupa, de qualquer tamanho (o SR do poder não acumula com o do veículo).", FPW("force-shield", "Force shield")),
  t("Improved Stagger", "improved-stagger", "Com stagger, 1 Ponto da Força: empurra o alvo 2 quadrados em vez de 1.", FPW("stagger", "stagger"))
);

tree("Disciple of Twilight");
push(
  t("Cloak of Shadow", "cloak-of-shadow", "Ação rápida, 1 Ponto da Força: até o fim do encontro, sempre que terminar um movimento a pelo menos 3 quadrados da posição inicial, tem camuflagem contra todos os alvos até o início do seu próximo turno."),
  t("Phantasm", "phantasm", "Depois de acertar um poder [mind-affecting] num alvo, até o fim do encontro pode gastar 1 Ponto da Força para criar fantasmas ao redor dele: você e os aliados em linha de visão do alvo têm camuflagem contra ele até o fim do seu próximo turno."),
  t("Revelation", "revelation", "Ação padrão: Use the Force contra a Vontade de um inimigo com camuflagem contra você ou aliados; se superar, ele perde os bônus de camuflagem na Reflexos até o fim do seu próximo turno."),
  t("Shadow Armor", "shadow-armor", "Ação rápida: +1 da Força na Reflexos até o início do seu próximo turno. Pode ser escolhido várias vezes (+1 por escolha, máx. +4).", pre("Cloak of Shadow", { talents: ["cloak-of-shadow"] }), { repeatable: true }),
  t("Shadow Vision", "shadow-vision", "Ação rápida: ganha visão na penumbra por 5 minutos ou até o fim do encontro.")
);
tree("Ember of Vahl");
push(
  t("Initiate of Vahl", "initiate-of-vahl", "Sofre metade do dano de fogo (nenhum se errar, quando o fogo faz parte de um ataque de área)."),
  t("Reading the Flame", "reading-the-flame", "Ao usar farseeing ou a aplicação Search Your Feelings de Use the Force meditando diante de uma chama, pode rerrolar o Use the Force, ficando com o melhor.", pre("Initiate of Vahl", { talents: ["initiate-of-vahl"] })),
  t("Sword of Vahl", "sword-of-vahl", "+1 da Força nos ataques com armas simples.", pre("Initiate of Vahl", { talents: ["initiate-of-vahl"] })),
  t("Vahl's Brand", "vahls-brand", "Todo dano adicional que você causa com uma arma imbuída (Empower Weapon) é dano de fogo.", pre("Empower Weapon", { talents: ["empower-weapon"] })),
  t("Vahl's Flame", "vahls-flame", "Ação rápida: até o início do seu próximo turno, seus ataques corpo a corpo bem-sucedidos causam +1d6 de dano de fogo.", pre("Initiate of Vahl", { talents: ["initiate-of-vahl"] }))
);

export const talents = out;
