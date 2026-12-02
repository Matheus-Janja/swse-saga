// Rebellion Era Campaign Guide — Cap. 3: armas, armaduras e equipamentos.
const SRC = "Rebellion Era Campaign Guide";
const IMG = {
  blade: "icons/weapons/swords/sword-guard-blue.webp", saber: "icons/weapons/swords/sword-guard-glowing-white.webp", whip: "icons/weapons/misc/whip-red-yellow.webp",
  pistol: "icons/weapons/guns/gun-pistol-flintlock-white.webp", rifle: "icons/weapons/guns/rifle-brown.webp", bug: "icons/creatures/invertebrates/bug-sixlegged-red.webp",
  tech: "icons/commodities/tech/circuit-board.webp", implant: "icons/commodities/biological/organ-heart-red.webp", tpl: "icons/sundries/documents/blueprint-recipe-alchemical.webp"
};
const W = (name, key, o) => ({
  name, type: "weapon", img: o.img ?? IMG.pistol,
  system: {
    key, group: "simple", size: "medium", rangeType: "melee", damage: "1d4", damage2: "", damageType: "energy",
    stun: false, stunDamage: "", ion: false, rateOfFire: "S", area: "", accurate: false, inaccurate: false, thrown: false,
    reach: false, double: false, strDamage: false, noStrDamage: false, ignoresDR: false, attackBonus: 0, damageBonus: 0,
    critRange: 20, critMultiplier: 2, ammo: { value: 0, max: 0 }, special: "", cost: 0, weight: 0, quantity: 1,
    availability: "", equipped: false, modifiers: [], settings: "", upgradeSlots: 1, upgrades: [], source: SRC, ...o,
    description: o.description ? `<p>${o.description}</p>` : ""
  }
});
const mod = (target, value, type = "untyped") => ({ target, value: String(value), type, label: "", disabled: false });
const EQ = (name, key, category, cost, weight, description, o = {}) => ({
  name, type: "equipment", img: o.img ?? IMG.tech,
  system: { key, category, cost, weight, quantity: 1, availability: o.availability ?? "", equipped: false, special: o.special ?? "", modifiers: o.modifiers ?? [], source: SRC, description: `<p>${description}</p>` }
});
const AR = (name, key, o) => ({
  name, type: "armor", img: "icons/equipment/chest/breastplate-banded-steel.webp",
  system: { key, category: "light", reflexBonus: 0, fortBonus: 0, maxDex: 5, special: "", cost: 0, weight: 0, quantity: 1, availability: "", equipped: false, modifiers: [], upgradeSlots: 1, upgrades: [], source: SRC, ...o, description: o.description ? `<p>${o.description}</p>` : "" }
});
const AREA = "Ataque de área: uma jogada comparada à Reflexos de cada alvo na área; acerto causa dano total, erro metade (Evasion: metade/nada).";

export const weapons = [
  W("Energy Lance", "energy-lance", { group: "advancedMelee", size: "large", damage: "2d8", damageType: "piercing", reach: true, cost: 3500, weight: 5, availability: "restricted", img: IMG.blade, description: "Force pike com gerador de pulso eletromagnético, usada por guardas de honra e cavalaria. Uma criatura Média treinada em Ride a usa com uma mão montada; a pé, −1 nos ataques. Também dispara raios de plasma como uma carabina blaster (sem atordoamento; usa pacote de energia). Requer duas células de energia." }),
  W("Power Lance", "power-lance", { group: "advancedMelee", size: "large", damage: "2d8", damageType: "bludgeoning", reach: true, cost: 2500, weight: 5, availability: "licensed", img: IMG.blade, description: "Lança de energia sem o disparo de plasma; arma secundária barata de batedores em speeder bikes e cavalaria. Uma criatura Média treinada em Ride a usa com uma mão montada; a pé, −1 nos ataques." }),
  W("Axe", "axe", { group: "simple", damage: "1d8", damageType: "slashing", thrown: true, cost: 35, weight: 2, img: IMG.blade, description: "Machado comum, sem energia, legal em quase todo lugar. Pode ser arremessado." }),
  W("Gaderffii", "gaderffii", { group: "simple", size: "large", damage: "2d4", damage2: "2d4", double: true, damageType: "bludgeoning", cost: 60, weight: 5, img: IMG.blade, description: "Bastão gaffi dos Tusken Raiders: lâmina numa ponta e peso na outra (concussão e corte). Arma dupla: ataca com as duas pontas como rodada completa, −10 nos dois ataques." }),
  W("Siang Lance", "siang-lance", { group: "exotic", rangeType: "rifle", damage: "3d8", stun: true, stunDamage: "3d8", accurate: true, cost: 2000, weight: 4, availability: "illegal", ammo: { value: 100, max: 100 }, img: IMG.rifle, description: "Antigo rifle blaster esportivo com baioneta, distintivo dos Kilian Rangers; usado com uma mão. Em ataques de oportunidade, pode disparar ou usar a baioneta como arma corpo a corpo. Preciso. Disponibilidade: Ilegal, Rara." }),
  W("Merr-Sonn PLX-2M Portable Missile Launcher", "plx-2m", { group: "heavy", size: "large", rangeType: "heavy", damage: "8d6", area: "Explosão 3", cost: 2250, weight: 48, availability: "military", ammo: { value: 6, max: 6 }, img: IMG.rifle, description: `Lança-mísseis de ombro com mísseis Arakyd 3t3. Modo direto ou guiado por calor/gravidade (−2 na Reflexos de todos os alvos de um tipo: personagem, droide, veículo ou artilharia). ${AREA} Recarregar é rodada completa; pacote de 6 mísseis: 350 cr. Repulsores embutidos: não conta na carga quando empunhado.` }),
  W("Miniature Proton Torpedo Launcher", "mini-proton-torpedo-launcher", { group: "heavy", size: "large", rangeType: "heavy", damage: "6d10", area: "Explosão 2", cost: 1500, weight: 8, availability: "military", ammo: { value: 4, max: 4 }, img: IMG.rifle, description: `Lançador da manopla da armadura zero-g, adaptado pelos rebeldes para o ombro. Depois de disparar, ação padrão para rearmar (4 torpedos). ${AREA} Ação rápida: modo alvo único contra naves e veículos pesados (6d10×2, sem área, −10 contra alvos menores que Enorme).` }),
  W("Blastech 500 Riot Gun (Rebellion)", "blastech-500-riot-gun", { group: "rifles", rangeType: "rifle", damage: "3d8", stun: true, stunDamage: "3d8", rateOfFire: "SA", cost: 1200, weight: 2.2, availability: "military", ammo: { value: 50, max: 50 }, img: IMG.rifle, description: "Arma padrão dos Espos: tiro único com −1, mas +2 de equipamento nos ataques em autofire (autofire com −3 em vez de −5). Funciona como carabina blaster." }),
  W("SG-4 Blaster Rifle", "sg-4-blaster-rifle", { group: "rifles", rangeType: "rifle", damage: "3d8", stun: true, stunDamage: "2d8", rateOfFire: "SA", cost: 400, weight: 5, availability: "military", ammo: { value: 50, max: 50 }, img: IMG.rifle, description: "Rifle combinado para uso aquático: modo blaster normal ou arpão (2d6 perfurante, tiro único, recarregar com ação rápida a cada disparo). Disparar o blaster debaixo d'água ou o arpão fora dela reduz o alcance à metade." }),
  W("Concussion Grenade", "concussion-grenade", { group: "simple", size: "tiny", rangeType: "thrown", thrown: true, damage: "8d6", damageType: "bludgeoning", area: "Raio 2", noStrDamage: true, cost: 400, weight: 0.5, availability: "military", img: IMG.bug, description: `Explosão de energia cinética que esmaga ossos e órgãos, no mesmo turno em que é lançada. ${AREA}` }),
  W("Gas Grenade", "gas-grenade", { group: "simple", size: "tiny", rangeType: "thrown", thrown: true, damage: "4d6", stun: true, stunDamage: "4d6", special: "stunOnly", area: "Raio 4", noStrDamage: true, cost: 250, weight: 0.5, availability: "military", img: IMG.bug, description: "Agente químico: uma jogada contra a Fortitude de cada alvo num raio de 4 quadrados; quem for atingido desce −2 passos na trilha (−1 com Evasion); erro não tem efeito. Quem tem proteção contra perigos atmosféricos não é afetado. O gás dá camuflagem na área até o fim do próximo turno de quem o lançou." })
];

export const armor = [
  AR("Merr-Sonn KZZ Riot Armor", "kzz-riot-armor", { category: "light", reflexBonus: 2, fortBonus: 2, maxDex: 5, cost: 2500, weight: 6, availability: "military", description: "Armadura dos Espos do Setor Corporativo: capacete, colete reforçado e um pequeno escudo preso ao braço que não atrapalha o uso da mão." }),
  AR("Shield Gauntlet", "shield-gauntlet", { category: "light", reflexBonus: 0, fortBonus: 0, maxDex: 5, cost: 1500, weight: 1, availability: "rare", description: "Manopla de escudo dos Kilian Rangers, usável junto com outra armadura (mas não com luvas de combate, manoplas de choque ou de cortosis). Não dá bônus a quem não treinou: com os talentos da árvore Kilian Ranger, deflete ataques à distância. Sem Armor Proficiency (light), sofre a penalidade normal. Requer célula de energia." }),
  AR("Seatrooper Armor", "seatrooper-armor", { category: "light", reflexBonus: 4, fortBonus: 2, maxDex: 2, cost: 6750, weight: 14, availability: "military", upgrades: ["helmet"], description: "Armadura aquática dos seatroopers, pressurizada até 10 atmosferas (cerca de 200 m), com respirador; além do bônus de equipamento padrão de stormtrooper, +2 de equipamento em Swim (propulsor e nadadeiras)." }),
  AR("Zero-Gravity Stormtrooper Armor", "zero-gravity-stormtrooper-armor", { category: "heavy", reflexBonus: 9, fortBonus: 3, maxDex: 0, cost: 21000, weight: 38, availability: "military", description: "Armadura dos spacetroopers (\"tanques andantes\"): quase um caça pequeno, aumenta o tamanho do usuário Médio para Grande. Inclui lança-granadas no ombro (concussão, atordoantes e de gás), canhão blaster, lança-torpedos de prótons em miniatura e lâminas ou cortadores a laser nos punhos. Manobras em gravidade zero exigem Pilot CD 15 (o movimento simples não). Deslocamento 4 (3 com 4), correndo só 3×." })
];

export const equipment = [
  EQ("Ambient Aural Amplifier", "ambient-aural-amplifier", "detection", 3000, 0.5, "Amplificador auditivo discreto alimentado pelo calor do corpo: +5 de equipamento em Perception para escutar conversas ou ouvir ruídos distantes."),
  EQ("Computerized Interface Scope", "computerized-interface-scope", "accessory", 2000, 0.5, "Mira eletrobinocular que projeta a imagem num monóculo, visor de capacete, datapad ou comlink remoto. Ao mirar, reduz o alcance do alvo em uma faixa (mín. queima-roupa); não acumula com mira comum."),
  EQ("Propulsion Pack", "propulsion-pack", "lifeSupport", 200, 10, "Propulsor aquático: ação rápida para ativar, deslocamento de natação 8 até o fim do turno (ativo continuamente nas rodadas seguintes sem nova ação). 10 cargas. Sem as nadadeiras da armadura de seatrooper, o deslocamento cai 25%.", { availability: "military" }),
  EQ("Modelo: Stygian-Triprismatic Polymer", "gear-template-stygian-triprismatic", "gearTemplate", 0, 0, "Modelo de armadura (Rebellion Era): +1 no bônus de armadura e +2 de equipamento em Stealth contra detecção por sensores eletrônicos. +20% no custo. Usado nas armaduras dos Blackhole stormtroopers e em algumas mandalorianas.", { img: IMG.tpl, availability: "military" })
];
