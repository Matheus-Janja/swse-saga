// Rebellion Era Campaign Guide — Cap. 1: feats, feats de espécie e backgrounds. Textos resumidos.
const SRC = "Rebellion Era Campaign Guide";
const P = (o = {}) => ({
  text: "", abilities: {}, bab: 0, level: 0, trained: [], feats: [], featsAny: [], talents: [], talentsAny: [],
  talentTrees: { trees: [], count: 0 }, forceTalents: 0, forceTechniques: 0, forcePowers: [], sameChoice: "",
  species: [], sizes: [], darkSide: "", nonDroid: false, droidOnly: false, locomotion: [], appendage: false, ...o
});
const feat = (name, key, benefit, pre = {}, o = {}) => ({
  name, type: "feat", img: o.img ?? "icons/skills/melee/strike-sword-steel-yellow.webp",
  system: { key, description: `<p>${benefit}</p>`, source: SRC, prerequisites: P(pre), choice: { type: o.choice ?? "", value: "", options: [] }, repeatable: false,
    modifiers: o.modifiers ?? [], rerolls: o.rerolls ?? [], grantedBy: "" },
  folder: o.folder ?? SRC
});
const mod = (target, value, type = "species") => ({ target, value: String(value), type, label: "", disabled: false });
const F = (text, ...k) => ({ text, feats: k });

const SF = "Feats de Espécie (Rebellion Era)";
const S = (name, key, species, benefit, o = {}) => feat(name, key, benefit, { text: `espécie ${species.join(" ou ")}${o.extra ? ", " + o.extra : ""}`, species, feats: o.feats ?? [] }, { folder: SF, ...o });

export default [
  feat("Assured Attack", "assured-attack", "Ao causar dano com um ataque e rolar vários dados de dano, rerrola o dado mais baixo e fica com o segundo resultado."),
  feat("Deft Charge", "deft-charge", "Depois de uma investida, ainda pode fazer ações rápidas, reações e ações livres antes do fim do turno (normalmente a investida encerra o turno)."),
  feat("Fast Surge", "fast-surge", "No seu turno, usa o Second Wind como ação livre em vez de ação rápida."),
  feat("Imperial Military Training", "imperial-military-training", "1/encontro, ação livre no seu turno: nega um efeito mental que o tenha como alvo ou que o esteja afetando."),
  feat("Moving Target", "moving-target", "Se terminar o turno a pelo menos 3 quadrados de onde começou, +1 de esquiva na Reflexos até o início do seu próximo turno.", F("Dodge", "dodge")),
  feat("Prime Shot", "prime-shot", "Num ataque à distância, se nenhum aliado estiver mais perto do alvo que você, +1 de circunstância no ataque (alvo à queima-roupa ou curta distância).", F("Point Blank Shot", "point-blank-shot")),
  feat("Rapid Reaction", "rapid-reaction", "1/encontro, pode usar duas reações diferentes em resposta ao mesmo gatilho (por exemplo, Deflect e depois negate energy)."),
  feat("Rebel Military Training", "rebel-military-training", "Ao usar Running Attack para mover antes e depois do ataque, recebe +2 de esquiva na Reflexos até o início do seu próximo turno.", F("Running Attack", "running-attack")),
  feat("Recovering Surge", "recovering-surge", "Ao usar o Second Wind, sobe +1 passo na trilha de condição."),
  feat("Unstoppable Combatant", "unstoppable-combatant", "Pode usar mais de um Second Wind por encontro (respeitando o limite diário).", F("Extra Second Wind", "extra-second-wind")),
  feat("Vehicular Surge", "vehicular-surge", "1/dia, ação rápida: se o veículo Colossal ou menor que você pilota cair abaixo da metade dos PV, ganha PV bônus iguais a ¼ dos PV máximos (perdidos no fim do encontro; não acumulam).", { text: "treinado em Pilot", trained: ["pilot"] }),
  feat("Vitality Surge", "vitality-surge", "Pode usar o Second Wind mesmo acima da metade dos PV máximos.", F("Extra Second Wind", "extra-second-wind")),

  S("Bothan Will", "bothan-will", ["bothan"], "Quando um ataque ou perícia contra sua Vontade falha em igualá-la, +2 de circunstância na Vontade até o fim do seu próximo turno."),
  S("Confident Success", "confident-success", ["bothan"], "Ao obter informação secreta com Gather Information, ganha 1 Ponto da Força (máx. 3 por nível; nunca mais do que os ganhos ao subir de nível)."),
  S("Lasting Influence", "lasting-influence", ["bothan"], "Após um teste bem-sucedido de Persuasion contra a Vontade de alguém, tem circunstâncias favoráveis em Persuasion contra ele por 24 horas."),
  S("Binary Mind", "binary-mind", ["cerean"], "Quando um inimigo usa um efeito mental contra você, ele rola duas vezes e fica com o pior resultado."),
  S("Mind of Reason", "mind-of-reason", ["cerean"], "Usa o bônus de Sabedoria no lugar do de Inteligência em perícias de Inteligência."),
  S("Perfect Intuition", "perfect-intuition", ["cerean"], "Ao rerrolar Initiative, sempre fica com o melhor resultado, mesmo com várias rerrolagens."),
  S("Flawless Pilot", "flawless-pilot", ["duros"], "Ao rerrolar Pilot, sempre fica com o melhor resultado."),
  S("Spacer's Surge", "spacers-surge", ["duros"], "Ao tirar 20 natural em Pilot, ganha 1 Ponto da Força temporário (perdido no fim do encontro)."),
  S("Veteran Spacer", "veteran-spacer", ["duros"], "+5 de espécie em Use Computer para astrogação a bordo de uma nave."),
  S("Ample Foraging", "ample-foraging", ["ewok"], "Ao usar Survival para sobrevivência básica, cada criatura que comer o que você achar recebe +2 de moral na Fortitude até o dia seguinte."),
  S("Forest Stalker", "forest-stalker", ["ewok"], "Ao rerrolar Stealth, sempre fica com o melhor resultado."),
  S("Keen Scent", "keen-scent", ["ewok"], "O alcance do seu traço Scent aumenta para 20 quadrados."),
  S("Increased Resistance", "increased-resistance", ["gamorrean"], "Quando um ataque ou perícia contra sua Fortitude falha em igualá-la, +2 de circunstância na Fortitude até o fim do seu próximo turno."),
  S("Primitive Warrior", "primitive-warrior", ["gamorrean"], "Causa +1 dado de dano com armas simples corpo a corpo."),
  S("Quick Comeback", "quick-comeback", ["gamorrean"], "Quando um ataque que iguala ou supera seu Limiar o move na trilha, até o fim do seu próximo turno pode subir +1 passo como ação rápida (uma vez por ataque)."),
  S("Gungan Weapon Master", "gungan-weapon-master", ["gungan"], "Ao gastar um Ponto da Força num ataque com atlatl ou cesta, o dado do Ponto da Força sobe um passo (d6→d8, d8→d10)."),
  S("Perfect Swimmer", "perfect-swimmer", ["gungan"], "Ao rerrolar Swim, sempre fica com o melhor resultado."),
  S("Warrior Heritage", "warrior-heritage", ["gungan"], "+2 de moral na Vontade empunhando um atlatl ou uma cesta."),
  S("Devastating Bellow", "devastating-bellow", ["ithorian"], "Seu Bellow causa 4d6 de dano se acertar e metade se errar (normalmente 3d6)."),
  S("Nature Specialist", "nature-specialist", ["ithorian"], "Ao gastar um Ponto da Força num teste de Knowledge (life sciences), o dado sobe dois passos (d6→d10, d8→d12)."),
  S("Strong Bellow", "strong-bellow", ["ithorian"], "1/encontro, ao usar o Bellow, desce um passo a menos na trilha de condição."),
  S("Justice Seeker", "justice-seeker", ["kel-dor"], "+2 nas jogadas de dano contra alvos que feriram um aliado seu desde o fim do seu último turno."),
  S("Read the Winds", "read-the-winds", ["kel-dor"], "Ignora camuflagem e cobertura em Perception contra alvos a até 10 quadrados."),
  S("Scion of Dorin", "scion-of-dorin", ["kel-dor"], "+5 de espécie na Fortitude contra todos os perigos naturais."),
  S("Fast Swimmer", "fast-swimmer", ["mon-calamari"], "Seu deslocamento de natação aumenta em 2 quadrados."),
  S("Mon Calamari Shipwright", "mon-calamari-shipwright", ["mon-calamari"], "Sobe o veículo que ocupa +1 passo na trilha com duas ações rápidas (em vez de três) e passa automaticamente em Mechanics para redirecionar energia."),
  S("Sharp Senses", "sharp-senses", ["mon-calamari"], "Ao gastar um Ponto da Força em Perception, o dado sobe dois passos (d6→d10, d8→d12)."),
  S("Clawed Subspecies", "clawed-subspecies", ["quarren"], "Garras: ataques desarmados podem causar 1d6 de dano cortante; sempre considerado armado."),
  S("Deep Sight", "deep-sight", ["quarren"], "Ganha darkvision (ignora camuflagem, inclusive total, causada por escuridão; não distingue cores no escuro total)."),
  S("Shrewd Bargainer", "shrewd-bargainer", ["quarren"], "Ao fazer Persuasion contra a Vontade de alguém, o alvo não soma bônus de intuição nem de moral na Vontade."),
  S("Fringe Benefits", "fringe-benefits", ["rodian"], "Ao comprar no mercado negro, o multiplicador de custo cai 2 (×5 vira ×3), mínimo ×1."),
  S("Hunter's Instincts", "hunters-instincts", ["rodian"], "Ao rerrolar Perception, sempre fica com o melhor resultado."),
  S("Master Tracker", "master-tracker", ["rodian"], "Ao gastar um Ponto da Força em Survival, o dado sobe dois passos (d6→d10, d8→d12)."),
  S("Darkness Dweller", "darkness-dweller", ["sullustan"], "Inimigos que façam Stealth a até 10 quadrados de você sofrem −2 (não acumula com o mesmo feat de outros)."),
  S("Disarming Charm", "disarming-charm", ["sullustan"], "Ao mudar com sucesso a atitude de um alvo com Persuasion, +2 de circunstância em Deception e Persuasion contra ele por 24 horas."),
  S("Sure Climber", "sure-climber", ["sullustan"], "Sem distrações ou ameaças, ganha deslocamento de escalada 4."),
  S("Pitiless Warrior", "pitiless-warrior", ["trandoshan"], "Ao reduzir um oponente a 0 PV, ganha PV bônus iguais a 5 + metade do nível (perdidos no fim do encontro; não acumulam)."),
  S("Regenerative Healing", "regenerative-healing", ["trandoshan"], "1/dia, ao usar o Second Wind, em vez de curar na hora recupera 5 PV no fim de cada turno até recuperar todos os PV ou o encontro acabar."),
  S("Thick Skin", "thick-skin", ["trandoshan"], "+2 de espécie na Fortitude.", { modifiers: [mod("defenses.fortitude", 2)] }),
  S("Imperceptible Liar", "imperceptible-liar", ["twilek"], "Ao gastar um Ponto da Força em Deception, o dado sobe dois passos (d6→d10, d8→d12)."),
  S("Jedi Heritage", "jedi-heritage", ["twilek"], "Sua Sabedoria conta como 4 pontos maior para calcular quantos poderes o Force Training concede (dois poderes extras por Force Training).", { extra: "Force Sensitivity", feats: ["force-sensitivity"] }),
  S("Survivor of Ryloth", "survivor-of-ryloth", ["twilek"], "1/hora em calor ou frio extremo: Survival; você e até 10 aliados usam o resultado no lugar da Fortitude contra o ataque horário do clima."),
  S("Bowcaster Marksman", "bowcaster-marksman", ["wookiee"], "Ao gastar um Ponto da Força num ataque com bowcaster e acertar, soma ao dano o mesmo valor (bônus de competência)."),
  S("Resurgent Vitality", "resurgent-vitality", ["wookiee"], "Ao usar o Second Wind, recupera PV adicionais iguais ao dobro do bônus de Constituição (mín. 2)."),
  S("Wroshyr Rage", "wroshyr-rage", ["wookiee"], "Ao entrar em fúria, ganha PV bônus iguais a 10 + metade do nível (perdidos no fim do encontro; não acumulam)."),
  S("Inborn Resilience", "inborn-resilience", ["zabrak"], "Pode reduzir seu bônus de espécie numa Defesa a +0 e aumentar o de outra para +2; depois de escolhido, não muda."),
  S("Instinctive Perception", "instinctive-perception", ["zabrak"], "Ao rerrolar Perception e o segundo resultado ser menor, ganha 1 Ponto da Força temporário só para somar a Perception (perdido no fim do encontro)."),
  S("Unwavering Focus", "unwavering-focus", ["zabrak"], "Reação: quando um efeito mental que exige perícia contra sua Vontade o tem como alvo, impõe −2 a esse teste.")
];

/* Backgrounds (alternativa aos destinos), como itens de feat numa pasta própria. */
const BF = "Backgrounds (Rebellion Era)";
const BIMG = "icons/sundries/books/book-worn-brown.webp";
const EV = " <em>Background de evento: some uma das perícias relevantes à lista de perícias de classe.</em>";
const OC = " <em>Background de ocupação: some uma das perícias relevantes à lista de perícias de classe e receba +2 de competência em testes sem treino dessas perícias.</em>";
const PL = " <em>Background de planeta de origem: some duas das perícias relevantes à lista de perícias de classe e aprenda o idioma bônus. Não pode ser o mundo natal da sua espécie.</em>";
const B = (name, key, skills, text, tail) => feat(name, key, `${text} <strong>Perícias relevantes:</strong> ${skills}.${tail}`, {}, { folder: BF, img: BIMG });
const E = (n, k, s, t) => B(`Evento: ${n}`, `background-${k}`, s, t, EV);
const O = (n, k, s) => B(`Ocupação: ${n}`, `background-${k}`, s, "", OC);
const W = (n, k, s, lang) => B(`Planeta: ${n}`, `background-${k}`, s, `Idioma bônus: ${lang}.`, PL);
export const backgrounds = [
  E("Bankrupt", "bankrupt", "Deception, Gather Information, Survival", "Pode usar a aplicação de sobrevivência básica de Survival em ambientes urbanos ou civilizados."),
  E("Conspiracy", "conspiracy", "Deception, Stealth, Use Computer", "Pode rerrolar Perception para perceber enganação ou influência, ficando com o melhor."),
  E("Crippled", "crippled", "Endurance, Mechanics, Treat Injury", "Começa com uma prótese cibernética sem custo; quando a Fortitude cai por descer na trilha, o Limiar de Dano continua o mesmo."),
  E("Disgraced", "disgraced", "Deception, Gather Information, Stealth", "Disfarces de si mesmo contam como enganação um passo mais simples (difícil vira moderada)."),
  E("Enslaved", "enslaved", "Climb, Endurance, Jump", "+2 de competência em testes de agarrar."),
  E("Exiled", "exiled", "Gather Information, Knowledge (galactic lore), Survival", "Calcula saltos hiperespaciais seguros na metade do tempo (30 segundos); se treinado em Knowledge (galactic lore), ganha Skill Focus nela."),
  E("Imprisoned", "imprisoned", "Acrobatics, Gather Information, Stealth", "Contatos criminosos: obtém mercadorias do mercado negro na metade do tempo (mín. 1 dia)."),
  E("Marooned", "marooned", "Ride, Survival, Swim", "Sem penalidade em Treat Injury para curar a si mesmo (ou Mechanics para se consertar, se droide)."),
  E("Orphaned", "orphaned", "Gather Information, Survival, Treat Injury", "Ao gastar um Ponto da Força num teste de perícia sem treino, soma +1d6 extra."),
  E("Scarred", "scarred", "Deception, Persuasion, Treat Injury", "Sempre tem circunstâncias favoráveis em Persuasion para intimidar."),
  E("Widowed", "widowed", "Gather Information, Knowledge (galactic lore), Use Computer", "Pode escolher 20 em Gather Information (leva 20 vezes o tempo normal)."),
  O("Academic", "academic", "Knowledge (qualquer uma), Persuasion, Use Computer"),
  O("Celebrity", "celebrity", "Deception, Gather Information, Persuasion"),
  O("Criminal", "criminal", "Deception, Gather Information, Stealth"),
  O("Executive", "executive", "Initiative, Persuasion, Use Computer"),
  O("Labor", "labor", "Climb, Endurance, Jump"),
  O("Law Enforcement", "law-enforcement", "Acrobatics, Gather Information, Knowledge (bureaucracy)"),
  O("Medical", "medical", "Knowledge (life sciences), Treat Injury, Use Computer"),
  O("Military", "military", "Endurance, Ride, Treat Injury"),
  O("Pilot", "pilot", "Knowledge (galactic lore), Mechanics, Use Computer"),
  O("Politics", "politics", "Deception, Gather Information, Persuasion"),
  O("Technology", "technology", "Knowledge (technology), Mechanics, Use Computer"),
  W("Alderaan", "alderaan", "Knowledge (qualquer uma), Persuasion, Treat Injury", "High Galactic"),
  W("Bakura", "bakura", "Mechanics, Treat Injury, Use Computer", "High Galactic"),
  W("Bespin", "bespin", "Deception, Knowledge (bureaucracy), Persuasion", "Bocce"),
  W("Bothawui", "bothawui", "Deception, Gather Information, Persuasion", "Bothese"),
  W("Cerea", "cerea", "Acrobatics, Knowledge (life sciences), Survival", "Cerean"),
  W("Corellia", "corellia", "Initiative, Knowledge (technology), Mechanics", "Old Corellian"),
  W("Coruscant", "coruscant", "Gather Information, Knowledge (bureaucracy), Knowledge (galactic lore)", "High Galactic"),
  W("Dorin", "dorin", "Endurance, Survival, Treat Injury", "Kel Dor"),
  W("Duro", "duro", "Knowledge (technology), Mechanics, Use Computer", "Durese"),
  W("Fondor", "fondor", "Knowledge (technology), Mechanics, Use Computer", "Bocce"),
  W("Gamorr", "gamorr", "Climb, Endurance, Survival", "Gamorrean"),
  W("Iridonia", "iridonia", "Acrobatics, Endurance, Survival", "Zabrak"),
  W("Ithor", "ithor", "Knowledge (life sciences), Persuasion, Treat Injury", "Ithorese"),
  W("Kashyyyk", "kashyyyk", "Climb, Persuasion, Survival", "Shyriiwook (só entende)"),
  W("Mon Calamari", "mon-calamari", "Mechanics, Persuasion, Swim", "Mon Calamarian ou Quarrenese"),
  W("Naboo", "naboo", "Ride, Persuasion, Swim", "Gunganese"),
  W("Nar Shaddaa", "nar-shaddaa", "Deception, Gather Information, Stealth", "Huttese"),
  W("Rodia", "rodia", "Climb, Stealth, Survival", "Rodese"),
  W("Ryloth", "ryloth", "Deception, Persuasion, Survival", "Ryl"),
  W("Socorro", "socorro", "Deception, Stealth, Survival", "Socorran"),
  W("Sullust", "sullust", "Climb, Mechanics, Survival", "Sullustese"),
  W("Taris", "taris", "Deception, Mechanics, Stealth", "Sy Bisti"),
  W("Tatooine", "tatooine", "Endurance, Ride, Survival", "Jawa Trade Language"),
  W("Trandosha", "trandosha", "Endurance, Persuasion, Survival", "Dosh")
];

export const CLASS_BONUS_FEATS = {
  jedi: ["assured-attack", "deft-charge", "fast-surge", "moving-target", "rapid-reaction", "recovering-surge"],
  noble: ["fast-surge", "rapid-reaction", "recovering-surge"],
  scoundrel: ["fast-surge", "moving-target", "prime-shot", "rapid-reaction", "recovering-surge", "vehicular-surge"],
  scout: ["deft-charge", "fast-surge", "moving-target", "prime-shot", "rapid-reaction", "rebel-military-training", "recovering-surge", "vehicular-surge"],
  soldier: ["assured-attack", "deft-charge", "fast-surge", "imperial-military-training", "prime-shot", "rapid-reaction", "rebel-military-training", "recovering-surge", "vehicular-surge"]
};
