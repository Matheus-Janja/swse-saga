// Rebellion Era Campaign Guide — talentos novos (Caps. 2-3). Textos resumidos.
const SRC = "Rebellion Era Campaign Guide";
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

const IMGF = "icons/magic/control/silhouette-aura-energy.webp";

/* ---------------- Jedi ---------------- */
tree("Jedi Consular");
push(
  t("Guiding Strikes", "guiding-strikes", "Ao causar dano com um ataque de sabre de luz no seu turno, ação rápida até o fim do turno: aliados adjacentes ao alvo recebem +2 de circunstância nos ataques corpo a corpo contra ele até o início do seu próximo turno."),
  t("Recall (Jedi)", "recall-consular", "Ao gastar um Ponto da Força para recuperar um poder da Força, recupera dois poderes em vez de um.")
);
tree("Jedi Guardian");
push(
  t("Close Maneuvering", "close-maneuvering", "1/turno, ação rápida: designa um alvo; até o início do seu próximo turno, seu movimento não provoca ataques de oportunidade dele, desde que você termine adjacente a ele."),
  t("Immovable", "immovable", "Ação rápida: até o início do seu próximo turno, quem tentar movê-lo involuntariamente (Bantha Rush, move object etc.) sofre −5 no ataque ou teste. Um inimigo só sofre a penalidade uma vez por tentativa.")
);
tree("Jedi Sentinel");
push(
  t("Gradual Resistance", "gradual-resistance", "Ao sofrer dano de um poder da Força, recebe +2 da Força em todas as Defesas contra esse poder até o fim do encontro."),
  t("Reap Retribution", "reap-retribution", "Ao sofrer dano de um poder da Força, causa +2 de dano contra a criatura que o usou até o fim do encontro.")
);
tree("Lightsaber Combat");
push(t("Precise Redirect", "precise-redirect", "Ao redirecionar com sucesso um disparo blaster e acertar o alvo, o ataque redirecionado causa +1 dado de dano.", T("Redirect Shot", "redirect-shot")));

/* ---------------- Noble ---------------- */
tree("Gambling Leader");
push(
  t("Assault Gambit", "assault-gambit", "1/turno, ação padrão: designa um aliado e um inimigo com linha de efeito entre si; os dois fazem testes resistidos de Initiative e o vencedor faz imediatamente um único ataque corpo a corpo ou à distância contra o perdedor. Ninguém se beneficia mais de uma vez por rodada."),
  t("Direct Fire", "direct-fire", "1/turno, ação rápida: designa um aliado e um alvo sem cobertura contra você; até o início do seu próximo turno, o aliado ignora os bônus de cobertura do alvo na Reflexos.", T("Assault Gambit", "assault-gambit")),
  t("Face the Foe", "face-the-foe", "Se você não tem cobertura contra um alvo, recebe +1 de moral nos ataques contra ele."),
  t("Lead From the Front", "lead-from-the-front", "Se você não tem cobertura contra um alvo que fere com ataque à distância, todos os aliados recebem +2 de moral nos ataques contra ele e +5 de circunstância em Initiative resistida contra ele até o início do seu próximo turno.", T("Face the Foe", "face-the-foe")),
  t("Luck Favors the Bold", "luck-favors-the-bold", "Se pelo menos um inimigo em linha de visão sabe de você e você não tem cobertura contra ele, no início do seu turno (consciente) ganha PV bônus iguais a 5 + metade do nível (perdidos no fim do encontro; não acumulam).", T("Face the Foe", "face-the-foe"))
);
tree("Leadership");
push(t("Unwavering Ally", "unwavering-ally", "1/turno, ação rápida: um aliado em linha de visão que possa ouvi-lo e entendê-lo fica imune, até o início do seu próximo turno, a efeitos que o deixariam desprevenido ou negariam o bônus de Destreza na Reflexos."));

/* ---------------- Scoundrel ---------------- */
tree("Recklessness");
push(
  t("Find Openings", "find-openings", "Sempre que um ataque errar você, recebe +2 de moral no próximo ataque antes do fim do seu próximo turno."),
  t("Hit the Deck", "hit-the-deck", "Ao fazer um ataque de área, os aliados na área não sofrem dano se o ataque não superar a Reflexos deles, e só metade se superar."),
  t("Lure Closer", "lure-closer", "1/turno, ação de movimento: Deception contra a Vontade de um inimigo a até 12 quadrados em linha de visão; se igualar ou superar, ele move até metade do deslocamento em sua direção (evitando perigos; movimento involuntário, sem ataques de oportunidade). Efeito mental.", T("Trick Step", "trick-step")),
  t("Risk for Reward", "risk-for-reward", "1/turno, quando um inimigo o fere com ataque de oportunidade, como reação faz um único ataque corpo a corpo ou à distância contra um alvo ao alcance.", T("Find Openings", "find-openings")),
  t("Trick Step", "trick-step", "Ação rápida: Initiative resistida contra um inimigo em linha de visão; se vencer, ele fica desprevenido contra seu próximo ataque antes do fim do turno; se ele vencer, você fica desprevenido contra o próximo ataque dele antes do início do seu próximo turno.")
);

/* ---------------- Scout ---------------- */
tree("Unpredictable");
push(
  t("Aggressive Surge", "aggressive-surge", "1/encontro, ao usar o Second Wind, pode fazer uma investida como ação livre contra um alvo válido."),
  t("Blast Back", "blast-back", "1/rodada, ao sofrer dano de um ataque de área inimigo, como reação faz um ataque corpo a corpo ou à distância contra a fonte, se estiver em linha de visão e ao alcance."),
  t("Fade Away", "fade-away", "1/turno, ao sofrer dano de um ataque inimigo, como reação move até metade do deslocamento, sem provocar ataques de oportunidade."),
  t("Second Strike", "second-strike", "1/encontro, ao errar um alvo com um único ataque corpo a corpo ou à distância, como ação livre move até metade do deslocamento e faz um segundo ataque do mesmo tipo contra outro alvo (sem ataques de oportunidade). Com Combat Reflexes, usos por encontro iguais ao bônus de Destreza (mín. 1), só 1 por rodada.", T("Blast Back", "blast-back")),
  t("Swerve", "swerve", "1/encontro, quando um inimigo faz um ataque de oportunidade contra você, como reação o nega automaticamente e move até metade do deslocamento (sem ataques de oportunidade). Com Combat Reflexes, usos por encontro iguais ao bônus de Destreza (mín. 1), só 1 por rodada.", T("Fade Away", "fade-away"))
);

/* ---------------- Soldier ---------------- */
tree("Ambusher");
push(
  t("Ambush Specialist", "ambush-specialist", "Se não estiver surpreso na primeira rodada de um encontro, trata essa rodada como rodada surpresa para talentos e feats que só funcionam nela. Na rodada surpresa, ação livre: designa um alvo principal (+2 de moral nos ataques contra ele até o fim do encontro)."),
  t("Destructive Ambusher", "destructive-ambusher", "Depois de designar um alvo principal, causa +1 dado de dano nos ataques contra ele até o fim do encontro.", T("Ambush Specialist", "ambush-specialist")),
  t("Keep It Going", "keep-it-going", "Ao reduzir seu alvo principal a 0 PV, ação livre: designa outro alvo em linha de visão como novo alvo principal até o fim do encontro.", T("Ambush Specialist", "ambush-specialist")),
  t("Keep Them Reeling (Ambusher)", "keep-them-reeling-ambusher", "1/turno, ação rápida: Initiative resistida contra seu alvo principal; se igualar ou superar, ele fica desprevenido contra todos os seus ataques até o fim do seu próximo turno.", T("Ambush Specialist", "ambush-specialist")),
  t("Perceptive Ambusher", "perceptive-ambusher", "+5 de circunstância em Perception contra seu alvo principal até o fim do encontro.", T("Ambush Specialist", "ambush-specialist")),
  t("Spring the Trap", "spring-the-trap", "Se você e todos os aliados tirarem Initiative maior que todos os oponentes ao iniciar o combate, ganham automaticamente uma rodada surpresa, mesmo que os oponentes saibam de vocês.")
);

/* ---------------- Kilian Ranger (tradição) ---------------- */
tree("Kilian Ranger", "forceTalent");
push(
  t("Empower Siang Lance", "empower-siang-lance", "Ação de rodada completa e 1 Ponto da Força: a siang lance empunhada causa +1 dado de dano (só nas suas mãos).", { text: "Siang Lance Mastery, BBA +7", bab: 7, talents: ["siang-lance-mastery"] }),
  t("Shield Gauntlet Defense", "shield-gauntlet-defense", "1/turno, reação: +2 de deflexão na Reflexos contra um ataque à distância. Precisa usar uma manopla de escudo ativa, saber do ataque e não estar desprevenido."),
  t("Shield Gauntlet Deflect", "shield-gauntlet-deflect", "1/rodada, reação: nega um ataque à distância com Use the Force (CD = resultado do ataque), usando uma manopla de escudo ativa. 1 Ponto da Força: nega um ataque à distância contra um aliado adjacente. Contra autofire, sucesso reduz o dano à metade se acertar e a zero se errar.", T("Shield Gauntlet Defense", "shield-gauntlet-defense")),
  t("Shield Gauntlet Redirect", "shield-gauntlet-redirect", "Ao defletir um disparo blaster com a manopla de escudo, faz um ataque à distância imediato contra outro alvo a até 6 quadrados em linha de visão; se acertar, causa o dano normal da arma (não vale contra autofire ou projéteis).", { text: "Shield Gauntlet Defense, Shield Gauntlet Deflect, BBA +5", bab: 5, talents: ["shield-gauntlet-defense", "shield-gauntlet-deflect"] }),
  t("Siang Lance Mastery", "siang-lance-mastery", "Trata a siang lance como rifle em vez de arma exótica e recebe +1 nos ataques com ela. Conta como Weapon Focus (siang lance) para pré-requisitos; não acumula com Weapon Focus (rifles).")
);
for (const x of out.slice(-5)) x.img = IMGF;

/* ---------------- Classes de prestígio existentes ---------------- */
tree("Wingman");
push(
  t("Concentrate All Fire", "concentrate-all-fire", "Ao usar Aid Another no ataque de um aliado com arma de veículo, se o ataque acertar causa +1 dado de dano (no máximo um dado por ataque, mesmo com vários aliados). Pilotando veículo Colossal ou menor."),
  t("Escort Pilot", "escort-pilot", "Pilotando um veículo Colossal ou menor adjacente a outro pilotado por um aliado, os dois recebem +10 no Limiar de Dano."),
  t("Lose Pursuit", "lose-pursuit", "Pilotando um veículo adjacente a outro pilotado por um aliado, os dois recebem +5 de circunstância em Pilot para evitar dogfight ou ataque de oportunidade."),
  t("Run Interference", "run-interference", "Reação: usa Vehicular Combat para negar um ataque contra um veículo adjacente Colossal ou menor pilotado por um aliado (conta no limite de usos por rodada).", T("Escort Pilot", "escort-pilot")),
  t("Wingman Retribution", "wingman-retribution", "1/rodada, quando um veículo Colossal ou menor pilotado por um aliado sofre dano, como reação faz um ataque com arma de veículo, com −5, contra o atacante.", T("Escort Pilot", "escort-pilot"))
);
tree("Rebel Recruiter");
push(
  t("Bolstered Numbers", "bolstered-numbers", "Ao usar Recruit Enemy com sucesso, você e todos os aliados em linha de visão recebem +2 de moral nos ataques até o fim do encontro.", T("Recruit Enemy", "recruit-enemy")),
  t("Noble Sacrifice", "noble-sacrifice", "Ao usar Recruit Enemy com sucesso, se esse alvo depois cair a 0 PV ou ao fim da trilha, como reação você e todos os aliados em linha de visão ganham PV bônus iguais a 10 + seu nível de classe (perdidos no fim do encontro; não acumulam).", T("Recruit Enemy", "recruit-enemy")),
  t("Recruit Enemy", "recruit-enemy", "1/encontro, ao causar a um alvo vivo dano igual ou maior que os PV atuais e o Limiar dele: Persuasion contra a Vontade; se igualar ou superar, causa metade do dano, o alvo desce −1 passo e passa a ser amistoso, lutando do seu lado até o fim do encontro (ou de vez, a critério do Mestre). Quem não pode ser subornado, chantageado ou seduzido (como stormtroopers) é imune; +5 na Vontade se for de nível maior. Efeito mental."),
  t("Stay in the Fight (Recruiter)", "stay-in-the-fight-recruiter", "Ao usar Recruit Enemy com sucesso, o alvo pode usar o Second Wind imediatamente como reação.", T("Recruit Enemy", "recruit-enemy")),
  t("Team Recruiting", "team-recruiting", "Pode usar Recruit Enemy quando você ou um aliado causar dano suficiente para matar o alvo, não só você.", T("Recruit Enemy", "recruit-enemy"))
);

/* ---------------- Novas classes de prestígio ---------------- */
tree("Procurement");
push(
  t("Black Market Buyer", "black-market-buyer", "Ao procurar um item no mercado negro, encontra o vendedor automaticamente (sem Gather Information)."),
  t("Excellent Kit", "excellent-kit", "Todo equipamento que você compra (legal ou no mercado negro) tem 50% a mais de PV e +5 de RD; aliados que fazem Mechanics num objeto comprado por você recebem +2 de equipamento."),
  t("Just What Is Needed", "just-what-is-needed", "Ao consertar com Mechanics, o objeto recupera 1d8 PV extras; ao ajudar um aliado a consertar (Aid Another), ele também recupera 1d8 extras (no máximo uma vez por teste)."),
  t("Only the Finest", "only-the-finest", "Pode obter no mercado negro itens com modificações do feat Tech Specialist sem aumentar o valor base.", T("Black Market Buyer", "black-market-buyer")),
  t("Right Gear for the Job", "right-gear-for-the-job", "1/dia, quando um aliado faz um teste de perícia sem treino, como reação dá +5 de equipamento e o trata como treinado (não vale para Use the Force).")
);
tree("Improviser");
push(
  t("Bigger Bang", "bigger-bang", "Granadas criadas com Improvised Device causam +1 dado de dano.", T("Improvised Device", "improvised-device")),
  t("Capture Droid", "capture-droid", "1/encontro, ação padrão: Mechanics contra a Vontade de um droide adjacente reduzido a 0 PV ou ao fim da trilha (não destruído); se igualar ou superar, ele sobe +2 passos, recupera 1d8 PV e luta do seu lado (amistoso) até o fim do encontro."),
  t("Custom Model", "custom-model", "Ao criar um dispositivo com Improvised Device, aplica uma modificação do feat Tech Specialist sem aumentar o valor do item.", { text: "Improvised Device, Tech Specialist", talents: ["improvised-device"], feats: ["tech-specialist"] }),
  t("Improved Jury-Rig", "improved-jury-rig", "Usa a aplicação jury-rig de Mechanics como ação padrão e sem teste; o dispositivo ou veículo sobe +3 passos na trilha (em vez de +2)."),
  t("Improvised Device", "improvised-device", "1/dia: Mechanics CD 25 e 1 hora para montar com sucata um equipamento temporário (valor até 200 × nível de classe; não raro, ilegal ou único; algo que você conheça). Dura 24 horas.")
);
tree("Pathfinder");
push(
  t("Bunker Blaster", "bunker-blaster", "Adjacente a um objeto que lhe dá cobertura contra um alvo, pode mirar nele como ação de movimento."),
  t("Defensive Measures", "defensive-measures", "Inimigos tratam sua zona segura como terreno difícil.", T("Safe Zone", "safe-zone")),
  t("Enhance Cover", "enhance-cover", "Ação rápida: um aliado em linha de visão com cobertura contra um ou mais inimigos passa a ter cobertura aprimorada contra eles até o início do seu próximo turno, enquanto mantiver a cobertura."),
  t("Escort Fighter", "escort-fighter", "Ação rápida: designa um aliado adjacente; até o início do seu próximo turno, quando você se mover ele pode mover o mesmo número de quadrados, terminando adjacente a você (até o deslocamento dele)."),
  t("Launch Point", "launch-point", "Aliados que começam o turno na sua zona segura e saem dela recebem +2 nos ataques até o fim do turno, se o alvo não estiver na zona.", T("Safe Zone", "safe-zone")),
  t("Obscuring Defenses", "obscuring-defenses", "Inimigos que atiram para dentro da sua zona segura sofrem −2 nos ataques.", T("Safe Zone", "safe-zone")),
  t("Relocate", "relocate", "Ação rápida: dissolve a zona segura; os aliados que estavam nela recebem +2 quadrados de deslocamento até o início do seu próximo turno. Não pode criar outra zona até lá.", T("Safe Zone", "safe-zone")),
  t("Safe Passage", "safe-passage", "1/turno, ação de movimento: um aliado em linha de visão move até o deslocamento como reação; se um alvo fizer ataque de oportunidade contra ele, você pode fazer um contra esse alvo.", T("Escort Fighter", "escort-fighter")),
  t("Safe Zone", "safe-zone", "Ação padrão: designa uma área de 4×4 quadrados (que inclua seu quadrado) como zona segura; aliados que comecem o turno nela recebem +2 de circunstância na Fortitude e na Vontade até o início do próximo turno deles. Dura o encontro; só uma por vez; não pode sobrepor a de outro pathfinder."),
  t("Zone of Recuperation", "zone-of-recuperation", "Aliados que usem o Second Wind dentro da sua zona segura recuperam PV adicionais iguais ao seu nível de classe.", T("Safe Zone", "safe-zone"))
);

export default out;
export const CLASS_TREES = {
  noble: ["Gambling Leader"], scoundrel: ["Recklessness"], scout: ["Unpredictable"], soldier: ["Ambusher"],
  "ace-pilot": ["Wingman"], officer: ["Rebel Recruiter"]
};
