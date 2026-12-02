// Rebellion Era Campaign Guide — veículos e naves. Mesmo formato de tools/data/vehicles.mjs.
const notes = o => `<p><em>Rebellion Era Campaign Guide</em></p>` + Object.entries(o).map(([k, v]) => `<p><strong>${k}:</strong> ${v}</p>`).join("");
const v = (name, folder, o) => ({ name, folder, source: "Rebellion Era Campaign Guide", ...o });
const SK = (i, m, p, pi, u) => ({ initiative: i, mechanics: m, perception: p, pilot: pi, useComputer: u });
const CAP = n => `${n} contra alvos menores que Colossal`;


export default [
  /* ---------------- Cap. 4 ---------------- */
  v("Bantha-II Cargo Skiff", "Speeders", {
    cl: 3, cat: "speeder", type: "Veículo terrestre (speeder)", size: "huge", ab: [34, 14, 12], armor: 3,
    def: [13, 22], hp: 60, dr: 5, dt: 32, speed: [10, 0], maxv: "250 km/h", bab: 0, crew: "normal", sk: SK(5, 5, 5, 5, 5),
    crewText: "1 (normal)", passengers: "16", cargo: "135 toneladas", cons: "1 dia", avail: "Restrito", cost: "8.000 (3.000 usado)", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Nenhuma", w: [],
    notes: notes({ Fragilidade: "sempre desce −2 passos na primeira vez que sofre dano acima do Limiar", Pilotagem: "+2 de equipamento em Pilot (pilotos sem treino não recebem)", Descrição: "plataforma de carga lenta e fácil de pilotar; criminosos a blindam e armam para intimidação (velocidade cai a 200 km/h)" })
  }),
  v("Bespin Motors Storm IV Twin-Pod Cloud Car", "Airspeeders", {
    cl: 6, cat: "airspeeder", type: "Veículo aéreo (airspeeder)", size: "gargantuan", ab: [26, 20, 12], armor: 5,
    def: [15, 18], hp: 80, dr: 10, dt: 38, speed: [16, 6], maxv: "1.500 km/h", bab: 2, crew: "skilled", sk: SK(6, 6, 6, 6, 6),
    crewText: "2 (skilled)", passengers: "nenhum", cargo: "10 kg", cons: "1 dia", avail: "Licenciado", cost: "75.000 (28.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Double Blaster Cannon", t: "blaster", st: "copilot", atk: 3, dmg: "5d10", x: 1, auto: true }],
    notes: notes({ Descrição: "carro-nuvem de duas cabines da segurança de Cloud City, capaz de voar quase em órbita" })
  }),
  v("Talon I Combat Cloud Car", "Airspeeders", {
    cl: 7, cat: "airspeeder", type: "Veículo aéreo (airspeeder)", size: "gargantuan", ab: [32, 22, 12], armor: 7,
    def: [18, 21], hp: 110, dr: 10, dt: 41, speed: [16, 6], maxv: "1.500 km/h", bab: 2, crew: "skilled", sk: SK(7, 6, 6, 7, 6),
    crewText: "1 (skilled)", passengers: "1", cargo: "50 kg", cons: "1 dia", avail: "Restrito", cost: "80.000", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Double Blaster Cannon", t: "blaster", st: "pilot", atk: 5, dmg: "4d10", x: 2, auto: true }],
    notes: notes({ Descrição: "carro-nuvem de combate ágil, com armas de escala de nave; não sai da atmosfera" })
  }),
  v("Ubrikkian 9000 Z004 Landspeeder", "Speeders", {
    cl: 2, cat: "speeder", type: "Veículo terrestre (speeder)", size: "large", ab: [18, 16, 12], armor: 1,
    def: [13, 14], hp: 40, dr: 5, dt: 19, speed: [12, 0], maxv: "300 km/h", bab: 0, crew: "normal", sk: SK(7, 5, 5, 7, 5),
    crewText: "1 (normal)", passengers: "1", cargo: "30 kg", cons: "1 dia", avail: "Licenciado", cost: "8.000 (2.500 usado)", space: "2×2", cover: "Total", w: [],
    notes: notes({ Pilotagem: "+2 de equipamento em Pilot para manobras difíceis (pilotos treinados)", Descrição: "o \"Zeefour\", landspeeder esférico veloz; versões paramilitares levam blindagem e um rifle blaster pesado" })
  }),
  v("TaggeCo Air-2 Racing Swoop", "Speeders", {
    cl: 2, cat: "speeder", type: "Veículo terrestre (swoop)", size: "large", ab: [22, 20, 12], armor: 2,
    def: [16, 16], hp: 50, dr: 5, dt: 21, speed: [16, 0], maxv: "600 km/h", bab: 0, crew: "normal", sk: SK(9, 5, 5, 9, 5),
    crewText: "1 (normal)", passengers: "nenhum", cargo: "50 kg", cons: "1 dia", avail: "Licenciado", cost: "4.500 (1.200 usado)", space: "2×2", cover: "Nenhuma", w: [],
    notes: notes({ Pilotagem: "pilotos sem treino em Pilot sofrem −2", Manutenção: "+5 de equipamento em Mechanics para consertar ou improvisar reparos", Descrição: "swoop de corrida robusta da era das Guerras Clônicas, teto de 1 km" })
  }),
  v("MandalMotors G1-M4-C Dunelizard Fighter", "Caças Estelares", {
    cl: 8, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [44, 18, 14], armor: 8,
    def: [17, 27], hp: 140, dr: 10, sr: 25, dt: 47, speed: [15, 4], maxv: "950 km/h", bab: 0, crew: "normal", sk: SK(4, 5, 5, 4, 5),
    crewText: "1 + astromecânico opcional (normal)", passengers: "1", cargo: "110 kg", cons: "2 semanas", hyper: "×2, navicomputador limitado (3 saltos) ou astromecânico (10)",
    avail: "Restrito", cost: "115.000 (55.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Double Medium Laser Cannons", t: "laser", st: "pilot", atk: 4, dmg: "5d10", x: 2, auto: true }],
    notes: notes({ Astromecânico: "com o droide, Mechanics, Perception e Use Computer +13", Manutenção: "+1 de equipamento em Mechanics para consertar", Instalação: "3 pontos de instalação livres; os lasers podem ser trocados por canhões iônicos ou lançadores (6 cargas)", Descrição: "caça básico e robusto da MandalMotors, popular entre piratas e contrabandistas" })
  }),
  v("TransGalMeg Ixiyen-class Fast Attack Craft", "Caças Estelares", {
    cl: 8, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [44, 16, 18], armor: 8,
    def: [16, 27], hp: 120, dr: 10, sr: 10, dt: 47, speed: [16, 4], maxv: "1.050 km/h", bab: 0, crew: "normal", sk: SK(3, 5, 5, 3, 5),
    crewText: "1 (normal)", passengers: "nenhum", cargo: "440 kg", cons: "4 semanas", payload: "5 mísseis de concussão médios", hyper: "×1, navicomputador",
    avail: "Restrito", cost: "180.000 (40.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Double Medium Laser Cannons", t: "laser", st: "pilot", atk: 6, dmg: "5d10", x: 2, auto: true },
      { n: "Medium Concussion Missiles", t: "missile", st: "pilot", atk: 6, dmg: "8d10", x: 2, ammo: 5 }
    ],
    notes: notes({ Descrição: "caça de ataque frontal fortemente armado e blindado, sem droide nem artilheiro" })
  }),
  v("MandalMotors M12-L Kimogila Heavy Fighter", "Caças Estelares", {
    cl: 10, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [46, 18, 16], armor: 8,
    def: [17, 28], hp: 160, dr: 10, sr: 15, dt: 48, speed: [14, 4], maxv: "850 km/h", bab: 0, crew: "normal", sk: SK(4, 5, 5, 4, 5),
    crewText: "1 + astromecânico (normal)", passengers: "nenhum", cargo: "110 kg", cons: "2 semanas", payload: "12 mísseis de concussão médios", hyper: "×2, 10 saltos (astromecânico)",
    avail: "Restrito", cost: "175.000 (125.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Heavy Laser Cannons", t: "laser", st: "pilot", atk: 5, dmg: "6d10", x: 2, auto: true, special: "fire-link" },
      { n: "Medium Concussion Missiles", t: "missile", st: "gunner", atk: 3, dmg: "8d10", x: 2, ammo: 12 },
      { n: "Proton Torpedoes", t: "missile", st: "pilot", atk: 3, dmg: "9d10", x: 2, special: "piloto ou artilheiro (+5 pelo piloto)" }
    ],
    notes: notes({ Astromecânico: "com o droide, Mechanics, Perception e Use Computer +13", Descrição: "caça pesado e resistente, popular entre forças não alinhadas" })
  }),
  v("MandalMotors M22-T Krayt Gunship", "Caças Estelares", {
    cl: 12, cat: "starfighter", type: "Caça estelar (canhoneira)", size: "gargantuan", ab: [46, 16, 18], armor: 8,
    def: [16, 28], hp: 160, dr: 10, sr: 20, dt: 48, speed: [12, 3], maxv: "800 km/h", bab: 2, crew: "skilled", sk: SK(4, 6, 6, 4, 6),
    crewText: "2 (skilled)", passengers: "nenhum", cargo: "440 kg", cons: "1 semana", payload: "16 mísseis de concussão", hyper: "×1, navicomputador",
    avail: "Militar", cost: "350.000 (210.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Heavy Laser Cannons", t: "laser", st: "pilot", atk: 8, dmg: "5d10", x: 2, auto: true },
      { n: "Ion Cannons", t: "ion", st: "gunner", atk: 7, dmg: "4d10", x: 2, ion: true, auto: true },
      { n: "Medium Concussion Missiles", t: "missile", st: "gunner", atk: 6, dmg: "8d10", x: 2, ammo: 16, special: "piloto ou artilheiro (+8 pelo piloto)" }
    ],
    notes: notes({ "Computador de mira": "+1 de equipamento nos ataques das armas da torreta (não nos mísseis)", Descrição: "canhoneira encomendada por Jabba, com espaço para dois passageiros ou prisioneiros" })
  }),
  v("Joraan Pinook Fighter", "Caças Estelares", {
    cl: 10, cat: "starfighter", type: "Caça estelar", size: "huge", ab: [38, 12, 14], armor: 3,
    def: [12, 24], hp: 75, dr: 10, sr: 10, dt: 34, speed: [9, 3], maxv: "600 km/h", bab: 0, crew: "normal", sk: SK(4, 5, 5, 4, 5),
    crewText: "1 (normal)", passengers: "nenhum", cargo: "25 kg", cons: "1 semana", hyper: "×1,5, navicomputador",
    avail: "Militar", cost: "50.000 (25.000 usado)", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Light Laser Cannons", t: "laser", st: "pilot", atk: 4, dmg: "3d10", x: 2, auto: true }],
    notes: notes({ "Nível de desafio": "o livro imprime ND 10 (alto para a ficha)", Descrição: "caça lento e mal armado, usado para treino e reconhecimento" })
  }),
  v("Starypan Razor-class Starfighter", "Caças Estelares", {
    cl: 9, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [38, 20, 16], armor: 6,
    def: [16, 24], hp: 90, dr: 10, sr: 15, dt: 44, speed: [16, 4], maxv: "1.050 km/h", bab: 2, crew: "skilled", sk: SK(6, 6, 6, 6, 6),
    crewText: "1 (skilled)", passengers: "1", cargo: "110 kg", cons: "1 semana", payload: "8 mísseis de concussão médios por tubo", hyper: "×2, navicomputador",
    avail: "Licenciado", cost: "75.000 (45.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Medium Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "5d10", x: 2 },
      { n: "Ion Cannons", t: "ion", st: "pilot", atk: 5, dmg: "3d10", x: 2, ion: true },
      { n: "Medium Concussion Missiles", t: "missile", st: "pilot", atk: 5, dmg: "9d10", x: 2, ammo: 8 }
    ],
    notes: notes({ Descrição: "caça de segurança corporativa baseado no R-41 Starchaser, de escudos fracos" })
  }),
  v("Mobquet Medium Transport", "Naves Capitais", {
    cl: 8, cat: "capital", type: "Nave capital (transporte médio)", size: "colossalFrigate", ab: [69, 16, 14], armor: 12,
    def: [15, 39], hp: 900, dr: 15, sr: 90, dt: 139, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(-1, 6, 6, -1, 6),
    crewText: "2 (skilled)", passengers: "24", cargo: "700 toneladas", cons: "2 meses", payload: "32 mísseis de concussão médios", hyper: "×2, navicomputador",
    avail: "Licenciado", cost: "750.000 (225.000 usado)", space: "1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannon", t: "laser", st: "gunner", atk: 4, dmg: "4d10", x: 2, auto: true },
      { n: "Medium Concussion Missile", t: "missile", st: "gunner", atk: 4, dmg: "8d10", x: 2, ammo: 32 }
    ],
    notes: notes({ Instalação: "10 pontos livres; os três módulos podem virar porta-caças, transporte de tropas ou cruzador de mísseis", Descrição: "transporte modular de 113 m da TaggeCo, licenciado como transporte médio" })
  }),
  v("Gallofree YKL-37R Nova Courier", "Transportes", {
    cl: 8, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [44, 16, 14], armor: 15,
    def: [18, 27], hp: 180, dr: 15, sr: 60, dt: 77, speed: [12, 3], maxv: "800 km/h", bab: 0, crew: "normal", sk: SK(-2, 5, 5, -2, 5),
    crewText: "4 (normal)", passengers: "6", cargo: "60 toneladas", cons: "6 meses", payload: "12 mísseis de concussão por tubo", hyper: "×2 (reserva ×12), navicomputador",
    avail: "Licenciado", cost: "150.000 (45.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "gunner", atk: 2, dmg: "5d10", x: 2, auto: true, count: 2, special: "2 artilheiros" },
      { n: "Medium Concussion Missiles", t: "missile", st: "copilot", atk: 2, dmg: "8d10", x: 2, ammo: 12, count: 3, special: "copiloto e 2 artilheiros" }
    ],
    notes: notes({ Manutenção: "+5 de equipamento em Mechanics (personagens treinados); 5 pontos de instalação livres", Descrição: "transporte bem defendido, popular entre diplomatas e chefes do crime" })
  }),
  v("Corellian YV-545 Light Freighter", "Transportes", {
    cl: 9, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [44, 20, 16], armor: 14,
    def: [19, 27], hp: 90, dr: 15, sr: 30, dt: 77, speed: [12, 2], maxv: "800 km/h", bab: 0, crew: "normal", sk: SK(0, 5, 5, 0, 5),
    crewText: "2 (normal)", passengers: "5", cargo: "80 toneladas", cons: "3 meses", hyper: "×2 (reserva ×15), navicomputador",
    avail: "Licenciado", cost: "120.000 (35.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Double Lasers", t: "laser", st: "gunner", atk: 3, dmg: "4d10", x: 2, auto: true }],
    notes: notes({ Pilotagem: "pilotos sem treino em Pilot sofrem −2", Instalação: "só 3 pontos livres", Descrição: "cargueiro com cabine giratória e propulsores de manobra que o tornam ágil como um caça" })
  }),
  /* ---------------- Cap. 6: Aliança Rebelde ---------------- */
  v("Atgar 1.4 FD P-Tower Light Anti-Vehicle Laser Cannon", "Armas Fixas (Emplacements)", {
    cl: 5, cat: "walker", type: "Arma fixa (emplacement)", size: "huge", ab: [26, 0, 12], armor: 3,
    def: [11, 18], hp: 80, dr: 5, sr: 0, dt: 28, speed: [0, 0], maxv: "Imóvel", bab: 2, crew: "skilled", sk: SK(4, 6, 6, 0, 6),
    crewText: "4 (skilled)", passengers: "Nenhum", cargo: "—", cons: "—", avail: "Militar", cost: "12.000 (6.000 usado)", space: "3×3 ou 1 quadrado (escala de nave)", cover: "+5",
    w: [{ n: "Antivehicle Cannon", t: "laser", st: "gunner", atk: 3, dmg: "3d10", x: 2 }],
    notes: notes({ Descrição: "artilharia antiveículo leve e obsoleta das Guerras Clônicas, de disparo lento e prato de mira grande" })
  }),
  v("Golan Arms DF.9 Anti-Infantry Battery", "Armas Fixas (Emplacements)", {
    cl: 5, cat: "walker", type: "Arma fixa (emplacement)", size: "huge", ab: [30, 10, 12], armor: 4,
    def: [12, 20], hp: 120, dr: 5, sr: 0, dt: 30, speed: [0, 0], maxv: "Imóvel", bab: 2, crew: "skilled", sk: SK(4, 6, 6, 0, 6),
    crewText: "3 (skilled)", passengers: "Nenhum", cargo: "—", cons: "—", avail: "Militar", cost: "14.000 (7.000 usado)", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Anti-Infantry Cannon", t: "laser", st: "gunner", atk: 3, dmg: "4d10", x: 2 }],
    notes: notes({ Descrição: "torre antipessoal blindada de disparo rápido, modificada pelos rebeldes contra AT-STs" })
  }),
  v("Golan Arms FPC 6.7 Anti-Aircraft Battery", "Armas Fixas (Emplacements)", {
    cl: 5, cat: "walker", type: "Arma fixa (emplacement)", size: "huge", ab: [34, 10, 16], armor: 5,
    def: [13, 22], hp: 120, dr: 5, sr: 0, dt: 32, speed: [0, 0], maxv: "Imóvel", bab: 2, crew: "skilled", sk: SK(4, 6, 6, 0, 6),
    crewText: "4 (skilled)", passengers: "Nenhum", cargo: "—", cons: "—", avail: "Militar", cost: "14.000 (7.000 usado)", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Anti-Aircraft Laser Cannon", t: "laser", st: "gunner", atk: 5, dmg: "6d10", x: 2 }],
    notes: notes({ Descrição: "bateria antiaérea barata e fácil de montar e desmontar" })
  }),
  v("KDY v-150 Planet Defender", "Armas Fixas (Emplacements)", {
    cl: 12, cat: "walker", type: "Arma fixa (canhão iônico de superfície)", size: "colossalFrigate", ab: [57, 10, 20], armor: 11,
    def: [11, 33], hp: 550, dr: 15, sr: 0, dt: 133, speed: [0, 0], maxv: "Imóvel", bab: 5, crew: "expert", sk: SK(-2, 8, 8, 0, 8),
    crewText: "150 (expert)", passengers: "Nenhum", cargo: "—", cons: "—", avail: "Militar", cost: "1,5 milhão (1 milhão usado)", space: "1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Surface-to-Space Ion Cannon", t: "ion", st: "gunner", atk: 10, dmg: "9d10", x: 10, ion: true, special: "−20 contra alvos menores que Colossal; Double Attack +5/+5" }],
    notes: notes({ Descrição: "o \"canhão iônico\" de Hoth, capaz de desativar um Star Destroyer por alguns minutos" })
  }),
  v("Loratus MPTL-2a Mobile Proton Torpedo Launcher", "Walkers", {
    cl: 8, cat: "walker", type: "Veículo terrestre (lagartas)", size: "gargantuan", ab: [39, 12, 14], armor: 8,
    def: [14, 24], hp: 100, dr: 10, dt: 44, speed: [6, 0], maxv: "95 km/h", bab: 2, crew: "skilled", sk: SK(2, 6, 6, 2, 6),
    crewText: "3 (skilled)", passengers: "1 (droide observador)", cargo: "600 kg", cons: "1 semana", payload: "30 torpedos de prótons", avail: "Militar", cost: "20.000 (11.000 usado)", space: "4×6", cover: "Total",
    w: [{ n: "Proton Torpedo Launcher", t: "missile", st: "gunner", atk: 4, dmg: "13d10", x: 2, area: "Splash 4", ammo: 30, special: "imóvel ao disparar (duas rodadas completas para posicionar); alcance de 20 km com observador" }],
    notes: notes({ "Sem observador": "alcance limitado à linha de visão ou programação manual (Use Computer CD 20, ou 25 sem proficiência em armas pesadas)", Descrição: "lançador de nove torpedos ligados para ataques em grande escala" })
  }),
  v("Gallofree HTT-26 Heavy Troop Transport", "Speeders", {
    cl: 8, cat: "speeder", type: "Veículo terrestre (speeder)", size: "gargantuan", ab: [36, 14, 14], armor: 6,
    def: [13, 23], hp: 80, dr: 10, dt: 43, speed: [6, 0], maxv: "95 km/h", bab: 2, crew: "skilled", sk: SK(3, 6, 6, 3, 6),
    crewText: "2 (skilled)", passengers: "16", cargo: "1 tonelada", cons: "1 semana", avail: "Militar", cost: "20.000 (11.000 usado)", space: "4×6", cover: "Total",
    w: [{ n: "Medium Blaster Cannon", t: "blaster", st: "gunner", atk: 4, dmg: "4d10", x: 2 }],
    notes: notes({ Descrição: "transporte de tropas blindado e antigo, barato no mercado de excedentes" })
  }),
  v("Sienar Ultra-Light Assault Vehicle (ULAV)", "Speeders", {
    cl: 5, cat: "speeder", type: "Veículo terrestre (speeder)", size: "huge", ab: [34, 22, 14], armor: 3,
    def: [17, 22], hp: 60, dr: 5, dt: 32, speed: [12, 0], maxv: "400 km/h", bab: 2, crew: "skilled", sk: SK(10, 6, 6, 10, 6),
    crewText: "2 (skilled)", passengers: "nenhum", cargo: "25 kg", cons: "1 semana", avail: "Militar", cost: "50.000 (22.000 usado)", space: "3×3", cover: "Total",
    w: [
      { n: "Double Light Laser Cannon", t: "laser", st: "pilot", atk: 6, dmg: "4d10", x: 2 },
      { n: "Concussion Grenade Launcher", t: "missile", st: "pilot", atk: 6, dmg: "8d6", x: 1, area: "Explosão 2" },
      { n: "Heavy Blaster Cannon", t: "blaster", st: "gunner", atk: 4, dmg: "5d10", x: 2, special: "voltado para trás" }
    ],
    notes: notes({ Descrição: "landspeeder de assalto rápido das Guerras Clônicas, roubado em massa pelos rebeldes em Hiffis" })
  }),
  v("Mekuun Heavy Tracker", "Speeders", {
    cl: 8, cat: "speeder", type: "Veículo terrestre (speeder)", size: "colossal", ab: [52, 14, 18], armor: 14,
    def: [16, 31], hp: 200, dr: 15, dt: 81, speed: [8, 0], maxv: "130 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "6 (skilled)", passengers: "5", cargo: "250 kg", cons: "1 semana", avail: "Militar", cost: "125.000 (75.000 usado)", space: "6×10", cover: "Total",
    w: [{ n: "Heavy Laser Cannon", t: "laser", st: "gunner", atk: 6, dmg: "5d10", x: 2, special: "+3 sem a Omniprobe" }],
    notes: notes({ Descrição: "centro móvel de sensores e comunicações (Omniprobe), usado como posto de comando" })
  }),
  v("T2-B Repulsor Tank", "Speeders", {
    cl: 7, cat: "speeder", type: "Veículo terrestre (speeder)", size: "huge", ab: [39, 16, 16], armor: 4,
    def: [15, 24], hp: 100, dr: 10, sr: 10, dt: 34, speed: [6, 0], maxv: "80 km/h", bab: 2, crew: "skilled", sk: SK(7, 6, 6, 7, 6),
    crewText: "3 (skilled)", passengers: "nenhum", cargo: "200 kg", cons: "1 semana", avail: "Militar", cost: "não está à venda", space: "3×3", cover: "Total",
    w: [{ n: "Quad Light Blaster Cannon", t: "blaster", st: "gunner", atk: 5, dmg: "4d10", x: 2, auto: true }],
    notes: notes({ Descrição: "tanque de repulsão rápido com sensores avançados, comprado em segredo da Yutrane-Trackata" })
  }),
  v("T4-B Heavy Tank", "Walkers", {
    cl: 12, cat: "walker", type: "Veículo terrestre (lagartas)", size: "gargantuan", ab: [52, 12, 14], armor: 9,
    def: [15, 31], hp: 200, dr: 15, dt: 51, speed: [6, 0], maxv: "40 km/h", bab: 2, crew: "skilled", sk: SK(2, 6, 6, 2, 6),
    crewText: "3 (skilled)", passengers: "nenhum", cargo: "300 kg", cons: "1 semana", avail: "Militar", cost: "não está à venda", space: "4×4", cover: "Total",
    w: [
      { n: "Heavy Laser Cannons", t: "laser", st: "gunner", atk: 4, dmg: "5d10", x: 2, area: "Splash 2" },
      { n: "Triple Concussion Missile Launcher", t: "missile", st: "gunner", atk: 4, dmg: "8d10", x: 2, area: "Explosão 2" }
    ],
    notes: notes({ Descrição: "um dos blindados mais pesados da Aliança, letal contra infantaria e blindados" })
  }),
  v("Corellian YM-2800 Limpet Ship", "Transportes", {
    cl: 7, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [42, 10, 14], armor: 12,
    def: [12, 26], hp: 120, dr: 15, sr: 10, dt: 76, speed: [6, 2], maxv: "800 km/h", bab: 2, crew: "skilled", sk: SK(-4, 6, 6, -4, 6),
    crewText: "6 (skilled)", passengers: "6", cargo: "125 toneladas", cons: "2 meses", avail: "Restrito", cost: "150.000 (70.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Medium Laser Cannons", t: "laser", st: "pilot", atk: 6, dmg: "4d10", x: 2 },
      { n: "Plasma Beam Cutter", t: "tractor", st: "pilot", atk: 6, dmg: "0", x: 1, grp: 38, special: "ver notas" }
    ],
    notes: notes({ "Cortador de plasma": "ação padrão contra uma nave adjacente: se acertar, a limpet se prende ao casco sem colisão; cada rodada seguinte, teste de agarrar e dano igual ao resultado, ignorando SR; ao acumular dano acima do Limiar, abre a brecha para abordagem. Enquanto corta, escudos e armas ficam desligados até o início do próximo turno", Descrição: "nave de mineração usada para abrir caminho em naves inimigas para equipes de abordagem" })
  }),
  v("Hoersch-Kessel T-Wing Interceptor", "Caças Estelares", {
    cl: 8, cat: "starfighter", type: "Caça estelar", size: "huge", ab: [35, 24, 16], armor: 3,
    def: [18, 22], hp: 70, dr: 10, sr: 10, dt: 32, speed: [16, 6], maxv: "1.300 km/h", bab: 2, crew: "skilled", sk: SK(11, 6, 6, 11, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "50 kg", cons: "1 semana", payload: "4 torpedos de prótons", hyper: "×1, navicomputador limitado (2 saltos)",
    avail: "Militar", cost: "150.000 (60.000 usado)", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannon", t: "laser", st: "pilot", atk: 7, dmg: "4d10", x: 2, auto: true },
      { n: "Proton Torpedoes", t: "missile", st: "pilot", atk: 7, dmg: "9d10", x: 2, area: "Splash 4", ammo: 4, special: "fire-link" }
    ],
    notes: notes({ "Vehicular Combat": "a Reflexos já conta o feat Vehicular Combat do piloto", Descrição: "interceptador pequeno e muito rápido, bom em ataques relâmpago" })
  }),
  v("Incom X4 Gunship", "Transportes", {
    cl: 10, cat: "transport", type: "Transporte espacial (canhoneira)", size: "colossal", ab: [46, 14, 14], armor: 13,
    def: [15, 28], hp: 150, dr: 15, sr: 20, dt: 78, speed: [12, 3], maxv: "800 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "8 (skilled)", passengers: "6", cargo: "20 toneladas", cons: "1 mês", hyper: "×3 (reserva ×15), navicomputador",
    avail: "Licenciado", cost: "200.000 (75.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "pilot", atk: 6, dmg: "4d10", x: 2, auto: true, special: "fire-link" },
      { n: "Light Laser Cannons", t: "laser", st: "gunner", atk: 4, dmg: "3d10", x: 2, auto: true, count: 6 }
    ],
    notes: notes({ "Vehicular Combat": "a Reflexos já conta o feat Vehicular Combat do piloto", Descrição: "canhoneira de escolta com seis torretas, quase toda em mãos rebeldes" })
  }),
  /* ---------------- Cap. 7: Império ---------------- */
  v("Assassin-class Corvette", "Naves Capitais", {
    cl: 16, cat: "capital", type: "Nave capital", size: "colossalFrigate", ab: [66, 14, 18], armor: 12,
    def: [14, 38], hp: 880, dr: 15, sr: 120, dt: 138, speed: [12, 3], maxv: "950 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "60 a 150 (skilled)", passengers: "até 60", cargo: "até 2.100 toneladas", cons: "1 ano", payload: "10 torpedos de prótons", hyper: "×2 (reserva ×8), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "1 quadrado (escala de nave)", cover: "Total (tripulação e passageiros)",
    w: [
      { n: "Dual Turbolasers", t: "turbolaser", st: "gunner", atk: 10, dmg: "6d10", x: 5, count: 2, special: "3 artilheiros; −20 contra alvos menores que Colossal" },
      { n: "Proton Torpedo Launcher", t: "missile", st: "gunner", atk: 6, dmg: "9d10", x: 2, ammo: 10, special: "−14 contra alvos menores que Colossal" }
    ],
    notes: notes({ Configuração: "valores máximos; a configuração típica tem 84 tripulantes, 51 passageiros e 1.500 toneladas de carga", Descrição: "variante combativa do CR90, mais blindada e menos veloz, usada contra rebeldes e piratas" })
  }),
  v("Cygnus Alpha-class Xg-1 Assault Gunboat", "Caças Estelares", {
    cl: 12, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [48, 18, 16], armor: 7,
    def: [16, 29], hp: 145, dr: 10, sr: 15, dt: 49, speed: [16, 4], maxv: "1.050 km/h", bab: 2, crew: "skilled", sk: SK(5, 6, 6, 5, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "100 kg", cons: "3 dias", payload: "40 mísseis de concussão médios", hyper: "×12, navicomputador",
    avail: "Militar", cost: "125.000 (75.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Medium Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "5d10", x: 2, auto: true, special: "fire-link" },
      { n: "Medium Ion Cannons", t: "ion", st: "pilot", atk: 7, dmg: "6d10", x: 2, ion: true, auto: true, special: "fire-link" },
      { n: "Concussion Missile Launcher", t: "missile", st: "pilot", atk: 7, dmg: "9d10", x: 2, ammo: 40 }
    ],
    notes: notes({ Descrição: "canhoneira de longo alcance com escudos e hiperpropulsor, base do Missile Boat" })
  }),
  v("All Terrain Anti-Aircraft Platform (AT-AA)", "Walkers", {
    cl: 10, cat: "walker", type: "Veículo terrestre (walker)", size: "colossal", ab: [44, 10, 14], armor: 14,
    def: [14, 27], hp: 210, dr: 20, dt: 77, speed: [4, 0], maxv: "60 km/h", bab: 0, crew: "normal", sk: SK(-5, 5, 5, -5, 5),
    crewText: "3 (normal)", passengers: "nenhum", cargo: "250 kg", cons: "3 dias", payload: "36 mísseis de concussão leves", avail: "Militar", cost: "não está à venda", space: "6×12 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [
      { n: "Flak Pod", t: "missile", st: "gunner", atk: 2, dmg: "5d10", x: 5, area: "2×2 (escala de nave)", special: "ataque de área contra Reflexos 10, depois contra cada nave na área; acerto dano total, erro metade (Vehicular Evasion: metade/nada)" },
      { n: "Light Missile Launcher", t: "missile", st: "gunner", atk: 2, dmg: "7d10", x: 2, ammo: 36 }
    ],
    notes: notes({ Contramedidas: "+5 na Reflexos contra mísseis e torpedos", Descrição: "walker de defesa antiaérea; variantes trocam o flak pod por lançadores de mísseis contra naves de desembarque" })
  }),
  v("All Terrain Personal Transport (AT-PT)", "Walkers", {
    cl: 6, cat: "walker", type: "Veículo terrestre (walker)", size: "large", ab: [24, 14, 12], armor: 4,
    def: [15, 17], hp: 120, dr: 10, dt: 22, speed: [6, 0], maxv: "60 km/h", bab: 2, crew: "skilled", sk: SK(7, 6, 6, 7, 6),
    crewText: "1 (skilled)", passengers: "1 (ou carga)", cargo: "150 kg", cons: "2 dias", payload: "8 granadas de concussão", avail: "Militar", cost: "não está à venda", space: "2×2", cover: "Aprimorada (+10)",
    w: [
      { n: "Double Heavy Blaster Cannon", t: "blaster", st: "pilot", atk: 5, dmg: "5d10", x: 2, auto: true },
      { n: "Grenade Launcher", t: "missile", st: "pilot", atk: 5, dmg: "8d6", x: 1, area: "Explosão 2", ammo: 8 }
    ],
    notes: notes({ Descrição: "precursor do AT-ST das Guerras Clônicas, usado em sentinela e patrulha" })
  }),
  v("Imperial Cargo Ship (Acclamator Conversion)", "Naves Capitais", {
    cl: 12, cat: "capital", type: "Nave capital (cargueiro)", size: "colossalCruiser", ab: [96, 12, 16], armor: 12,
    def: [13, 53], hp: 980, dr: 20, sr: 110, dt: 253, speed: [0, 4], maxv: "980 km/h", bab: 2, crew: "skilled", sk: SK(-3, 6, 6, -3, 6),
    crewText: "14.857 (skilled)", passengers: "16.000 (stormtroopers)", cargo: "502.212 toneladas", cons: "2 anos", craft: "varia", hyper: "×2, navicomputador avançado",
    avail: "Militar", cost: "não está à venda", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Quad Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 15, dmg: "6d10", x: 5, count: 2, special: "6 artilheiros; −20 contra alvos menores que Colossal" },
      { n: "Point-Defense Light Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 15, dmg: "2d10", x: 2, auto: true, count: 4, special: "6 artilheiros" }
    ],
    notes: notes({ Descrição: "Acclamator das Guerras Clônicas convertido em cargueiro e transporte de suprimentos" })
  }),
  v("Imperial II-class Frigate", "Naves Capitais", {
    cl: 17, cat: "capital", type: "Nave capital", size: "colossalFrigate", ab: [94, 14, 16], armor: 14,
    def: [16, 52], hp: 1500, dr: 20, sr: 120, dt: 152, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "19.899 (skilled)", passengers: "4.400 (tropas)", cargo: "46.350 toneladas", cons: "6 anos", craft: "36 TIE fighters, 36 TIE/Interceptors, 2 shuttles Lambda, veículos de apoio", hyper: "×4 (reserva ×12), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 11, dmg: "5d10", x: 5, count: 4, special: "4 artilheiros; −9 contra alvos menores que Colossal" },
      { n: "Ion Cannon Battery", t: "ion", st: "gunner", atk: 11, dmg: "3d10", x: 5, ion: true, count: 4, special: "4 artilheiros; −9 contra alvos menores que Colossal" },
      { n: "Point-Defense Laser Battery", t: "pointDefense", st: "gunner", atk: 11, dmg: "2d10", x: 2, count: 4, special: "4 artilheiros" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 11, dmg: "0", x: 1, grp: 69, count: 4, special: "4 artilheiros; −9 contra alvos menores que Colossal" }
    ],
    notes: notes({ Descrição: "o \"cruzador de batalha\" menor que um Star Destroyer, patrulheiro de rotas e primeiro posto de oficiais recém-formados" })
  }),
  v("Lancet Aerial Artillery", "Airspeeders", {
    cl: 12, cat: "airspeeder", type: "Veículo aéreo (repulsorcraft)", size: "gargantuan", ab: [39, 14, 15], armor: 6,
    def: [13, 24], hp: 120, dr: 10, dt: 44, speed: [12, 0], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(3, 6, 6, 3, 6),
    crewText: "2 (skilled)", passengers: "nenhum", cargo: "850 kg", cons: "2 dias", avail: "Militar", cost: "não está à venda", space: "4×4", cover: "Total",
    w: [
      { n: "Proton Beam Cannon", t: "turbolaser", st: "pilot", atk: 6, dmg: "6d10", x: 5, special: "só aponta para baixo; difícil contra alvos móveis" },
      { n: "Laser Cannons", t: "laser", st: "gunner", atk: 4, dmg: "2d10", x: 2, count: 2 }
    ],
    notes: notes({ Descrição: "artilharia aérea com casulos de TIE bomber e asas de Lambda, contra fortificações" })
  }),
  v("Missile Boat", "Caças Estelares", {
    cl: 15, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [54, 18, 18], armor: 7,
    def: [16, 32], hp: 145, dr: 10, sr: 15, dt: 52, speed: [16, 4], maxv: "1.150 km/h", bab: 2, crew: "skilled", sk: SK(5, 6, 6, 5, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "100 kg", cons: "3 dias", payload: "20 mísseis de concussão avançados, 20 mísseis de concussão", hyper: "×6, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Medium Laser Cannon", t: "laser", st: "pilot", atk: 8, dmg: "5d10", x: 2, auto: true },
      { n: "Advanced Missile Launchers", t: "missile", st: "pilot", atk: 8, dmg: "5d10", x: 5, ammo: 20, count: 2 },
      { n: "Missile Launchers", t: "missile", st: "pilot", atk: 8, dmg: "9d10", x: 2, ammo: 20, count: 2 }
    ],
    notes: notes({ "SLAM": "o motor SubLight Acceleration Motor troca o uso do laser por um surto temporário de velocidade", Descrição: "projetado por Thrawn: o canhoneiro Xg-1 trocado por mísseis" })
  }),
  v("Royal Guard Starfighter", "Caças Estelares", {
    cl: 12, cat: "starfighter", type: "Caça estelar", size: "huge", ab: [38, 24, 16], armor: 3,
    def: [18, 24], hp: 90, dr: 10, sr: 15, dt: 34, speed: [16, 5], maxv: "1.250 km/h", bab: 10, crew: "ace", sk: SK(17, 12, 12, 17, 12),
    crewText: "1 (ace)", passengers: "nenhum", cargo: "75 kg", cons: "2 dias", hyper: "nenhum",
    avail: "Militar", cost: "não está à venda", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Laser Cannons", t: "laser", st: "pilot", atk: 15, dmg: "6d10", x: 2, auto: true }],
    notes: notes({ Descrição: "TIE/Interceptor vermelho e preto com gerador de escudo, só pilotado pela Guarda Real" })
  }),
  v("TIE Aggressor Starfighter", "Caças Estelares", {
    cl: 10, cat: "starfighter", type: "Caça estelar", size: "huge", ab: [38, 22, 16], armor: 3,
    def: [17, 24], hp: 90, dr: 10, sr: 0, dt: 34, speed: [16, 5], maxv: "1.100 km/h", bab: 2, crew: "skilled", sk: SK(10, 6, 6, 10, 6),
    crewText: "2 (skilled)", passengers: "nenhum", cargo: "75 kg", cons: "2 dias", payload: "6 mísseis de concussão", hyper: "nenhum",
    avail: "Militar", cost: "não está à venda", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannon", t: "laser", st: "pilot", atk: 7, dmg: "6d10", x: 2, auto: true },
      { n: "Laser Cannon (Turret)", t: "laser", st: "gunner", atk: 5, dmg: "6d10", x: 2, auto: true },
      { n: "Missile Launcher", t: "missile", st: "pilot", atk: 7, dmg: "7d10", x: 2, ammo: 6 }
    ],
    notes: notes({ Descrição: "caça TIE multifunção de dois tripulantes, com torreta giratória e mísseis" })
  }),
  v("TIE ap-1 Mauler", "Walkers", {
    cl: 7, cat: "walker", type: "Veículo terrestre (lagartas)", size: "huge", ab: [40, 14, 14], armor: 4,
    def: [14, 25], hp: 70, dr: 10, dt: 35, speed: [6, 0], maxv: "90 km/h", bab: 2, crew: "skilled", sk: SK(6, 6, 6, 6, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "95 kg", cons: "5 dias", avail: "Militar", cost: "não está à venda", space: "3×3", cover: "Total",
    w: [{ n: "Triple Medium Blaster Cannons", t: "blaster", st: "pilot", atk: 6, dmg: "6d10", x: 2 }],
    notes: notes({ Descrição: "tanque de lagartas com cabine de TIE, precursor do TIE Crawler" })
  }),
  v("TIE Crawler", "Walkers", {
    cl: 6, cat: "walker", type: "Veículo terrestre (lagartas)", size: "huge", ab: [38, 12, 12], armor: 4,
    def: [13, 24], hp: 60, dr: 10, dt: 34, speed: [6, 0], maxv: "90 km/h", bab: 2, crew: "skilled", sk: SK(5, 6, 6, 5, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "65 kg", cons: "5 dias", avail: "Militar", cost: "não está à venda", space: "3×3", cover: "Total",
    w: [
      { n: "Light Turbolaser Cannon", t: "turbolaser", st: "pilot", atk: 5, dmg: "3d10", x: 5, auto: true },
      { n: "Medium Blaster Cannons", t: "blaster", st: "pilot", atk: 5, dmg: "5d10", x: 2 }
    ],
    notes: notes({ Descrição: "o \"century tank\", tanque leve de lagartas com cabine de TIE" })
  }),
  v("TIE Experimental M2", "Caças Estelares", {
    cl: 8, cat: "starfighter", type: "Caça estelar (droide)", size: "huge", ab: [34, 18, 14], armor: 3,
    def: [15, 22], hp: 60, dr: 10, sr: 0, dt: 32, speed: [16, 5], maxv: "1.200 km/h", bab: 2, crew: "skilled", sk: SK(8, 6, 6, 8, 6),
    crewText: "controle remoto (skilled)", passengers: "nenhum", cargo: "65 kg", cons: "nenhum", hyper: "nenhum",
    avail: "Militar", cost: "não está à venda", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Turbolaser Cannons", t: "turbolaser", st: "pilot", atk: 4, dmg: "3d10", x: 5, auto: true, count: 2 }],
    notes: notes({ Descrição: "protótipo da Sienar controlado à distância a partir de um transporte ETR-3" })
  }),
  v("TIE Experimental M3", "Caças Estelares", {
    cl: 9, cat: "starfighter", type: "Caça estelar (droide)", size: "huge", ab: [38, 24, 16], armor: 3,
    def: [18, 24], hp: 90, dr: 10, sr: 15, dt: 34, speed: [16, 5], maxv: "1.250 km/h", bab: 2, crew: "skilled", sk: SK(11, 6, 6, 11, 6),
    crewText: "controle remoto (skilled)", passengers: "nenhum", cargo: "75 kg", cons: "nenhum", payload: "8 mísseis de concussão", hyper: "nenhum",
    avail: "Militar", cost: "não está à venda", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Missile Launchers", t: "missile", st: "pilot", atk: 5, dmg: "9d10", x: 2, ammo: 8, count: 2 }],
    notes: notes({ Descrição: "protótipo remoto da Sienar armado com mísseis" })
  }),
  v("TIE Oppressor Starfighter", "Caças Estelares", {
    cl: 11, cat: "starfighter", type: "Caça estelar (bombardeiro leve)", size: "huge", ab: [36, 24, 16], armor: 3,
    def: [18, 23], hp: 100, dr: 10, sr: 30, dt: 33, speed: [16, 5], maxv: "1.450 km/h", bab: 5, crew: "expert", sk: SK(13, 8, 8, 13, 8),
    crewText: "1 (expert)", passengers: "nenhum", cargo: "50 kg", cons: "2 dias", payload: "8 mísseis de concussão", hyper: "nenhum",
    avail: "Militar", cost: "não está à venda", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Medium Laser Cannons", t: "laser", st: "pilot", atk: 10, dmg: "6d10", x: 2, auto: true },
      { n: "Missile Launchers", t: "missile", st: "pilot", atk: 10, dmg: "10d10", x: 2, ammo: 8 }
    ],
    notes: notes({ Descrição: "bombardeiro leve da Sienar preferido por pilotos veteranos" })
  }),
  v("TIE Phantom Starfighter", "Caças Estelares", {
    cl: 13, cat: "starfighter", type: "Caça estelar", size: "huge", ab: [38, 26, 18], armor: 3,
    def: [19, 24], hp: 75, dr: 10, sr: 20, dt: 34, speed: [16, 5], maxv: "1.490 km/h", bab: 2, crew: "skilled", sk: SK(12, 6, 6, 12, 6),
    crewText: "2 (skilled)", passengers: "nenhum", cargo: "90 kg", cons: "3 dias", hyper: "×6, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannon", t: "laser", st: "pilot", atk: 8, dmg: "5d10", x: 2, auto: true, special: "fire-link" },
      { n: "Laser Cannon (Gunner)", t: "laser", st: "gunner", atk: 6, dmg: "4d10", x: 2, auto: true }
    ],
    notes: notes({ "Camuflagem (cristal stygium)": "camuflagem total quando o dispositivo está ativo (não pode atirar camuflado); Stealth +6", Descrição: "caça furtivo de ataque e fuga, quase todos destruídos no Super Star Destroyer Terror" })
  }),
  v("TIE Scout (TIE/sr)", "Caças Estelares", {
    cl: 5, cat: "starfighter", type: "Caça estelar (reconhecimento)", size: "gargantuan", ab: [46, 14, 24], armor: 7,
    def: [14, 28], hp: 110, dr: 10, sr: 0, dt: 48, speed: [12, 3], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(3, 6, 6, 3, 6),
    crewText: "1 a 3 (skilled)", passengers: "nenhum (3 no Lone Scout-A civil)", cargo: "25 toneladas (150 no civil)", cons: "6 meses", hyper: "×3, navicomputador",
    avail: "Restrito", cost: "148.000 (75.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Laser Cannon", t: "laser", st: "pilot", atk: 11, dmg: "3d10", x: 2, auto: true }],
    notes: notes({ Sensores: "+5 de equipamento em Use Computer para detectar naves camufladas (\"ping\" Com-scan)", Descrição: "nave de reconhecimento de longo alcance com até três pilotos em turnos" })
  }),
  v("TIE Shuttle (TIE/sh)", "Transportes", {
    cl: 4, cat: "transport", type: "Transporte espacial", size: "gargantuan", ab: [42, 14, 14], armor: 5,
    def: [12, 26], hp: 120, dr: 10, sr: 0, dt: 46, speed: [12, 3], maxv: "650 km/h", bab: 2, crew: "skilled", sk: SK(3, 6, 6, 3, 6),
    crewText: "1 (skilled)", passengers: "2", cargo: "1 tonelada", cons: "2 dias", hyper: "nenhum",
    avail: "Militar", cost: "120.000 (45.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Laser Cannon", t: "laser", st: "pilot", atk: 6, dmg: "3d10", x: 2, auto: true }],
    notes: notes({ Descrição: "variante do TIE bomber com compartimento de passageiros, para oficiais subalternos" })
  }),
  v("VT-49 Decimator", "Transportes", {
    cl: 12, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [45, 18, 18], armor: 15,
    def: [19, 27], hp: 215, dr: 15, sr: 40, dt: 77, speed: [16, 6], maxv: "975 km/h", bab: 2, crew: "skilled", sk: SK(0, 6, 6, 0, 6),
    crewText: "2 a 4 (skilled)", passengers: "6", cargo: "80 toneladas", cons: "1 mês", payload: "40 mísseis de concussão médios", hyper: "×1 (reserva ×12), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "6×6 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "pilot", atk: 8, dmg: "4d10", x: 2, auto: true },
      { n: "Laser Cannon Turrets", t: "laser", st: "gunner", atk: 6, dmg: "4d10", x: 2, auto: true },
      { n: "Missile Launchers", t: "missile", st: "pilot", atk: 6, dmg: "9d10", x: 2, ammo: 40 }
    ],
    notes: notes({ Descrição: "transporte de reconhecimento armado, temido pelos rebeldes; comandá-lo é degrau para uma nave capital" })
  }),
  v("YE-4 Gunship", "Transportes", {
    cl: 15, cat: "transport", type: "Transporte espacial (canhoneira)", size: "gargantuan", ab: [48, 16, 18], armor: 14,
    def: [22, 29], hp: 145, dr: 15, sr: 25, dt: 49, speed: [12, 4], maxv: "900 km/h", bab: 5, crew: "expert", sk: SK(6, 8, 8, 6, 8),
    crewText: "8 (expert)", passengers: "6", cargo: "40 toneladas", cons: "6 meses", hyper: "×4, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Medium Blaster Cannons", t: "blaster", st: "gunner", atk: 11, dmg: "4d10", x: 2, auto: true, count: 3, special: "2 artilheiros cada" }],
    notes: notes({ Descrição: "canhoneira de patrulha do sistema Kessel, fortemente armada e blindada" })
  }),
  /* ---------------- Cap. 8: Orla ---------------- */
  v("Xizor Transport Systems AEG-77 \"Vigo\" Gunship", "Transportes", {
    cl: 10, cat: "transport", type: "Transporte espacial (canhoneira)", size: "colossal", ab: [42, 14, 14], armor: 12,
    def: [14, 26], hp: 120, dr: 15, sr: 20, dt: 76, speed: [12, 3], maxv: "800 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "8 (skilled)", passengers: "6", cargo: "25 toneladas", cons: "1 mês", hyper: "×3 (reserva ×15), navicomputador",
    avail: "Licenciado", cost: "200.000 (75.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "pilot", atk: 6, dmg: "4d10", x: 2, auto: true, special: "fire-link" },
      { n: "Light Laser Cannons", t: "laser", st: "gunner", atk: 4, dmg: "3d10", x: 2, auto: true, count: 6 }
    ],
    notes: notes({ "Vehicular Combat": "a Reflexos já conta o feat do piloto", "Versão de transporte": "sem armas, SR 10, carga 100 toneladas", Descrição: "cargueiro de fachada do Black Sun, com compartimentos ocultos" })
  }),
  v("TransGalMeg Kihraxz Light Fighter", "Caças Estelares", {
    cl: 9, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [38, 22, 14], armor: 6,
    def: [17, 24], hp: 90, dr: 10, sr: 10, dt: 44, speed: [16, 4], maxv: "1.050 km/h", bab: 2, crew: "skilled", sk: SK(7, 6, 6, 7, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "130 kg", cons: "2 dias", hyper: "nenhum",
    avail: "Restrito", cost: "70.000 (45.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [
      { n: "Light Blaster Cannons", t: "blaster", st: "pilot", atk: 4, dmg: "3d10", x: 2 },
      { n: "Light Concussion Missiles", t: "missile", st: "pilot", atk: 4, dmg: "7d10", x: 2, area: "Splash 4" }
    ],
    notes: notes({ Descrição: "caça barato, rápido e muito modificável, o mais comum do Black Sun" })
  }),
  v("TransGalMeg Vaksai Fighter", "Caças Estelares", {
    cl: 11, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [42, 24, 18], armor: 7,
    def: [19, 26], hp: 120, dr: 10, sr: 15, dt: 46, speed: [16, 4], maxv: "1.250 km/h", bab: 2, crew: "skilled", sk: SK(8, 6, 6, 8, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "95 kg", cons: "2 dias", hyper: "nenhum",
    avail: "Restrito", cost: "185.000 (115.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [
      { n: "Enhanced Medium Laser Cannons", t: "laser", st: "pilot", atk: 6, dmg: "5d10", x: 2 },
      { n: "Medium Concussion Missiles", t: "missile", st: "pilot", atk: 6, dmg: "9d10", x: 2, area: "Splash 4" }
    ],
    notes: notes({ Descrição: "versão cara e eficaz do Kihraxz" })
  }),
  v("Joraan Supa Fighter", "Caças Estelares", {
    cl: 9, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [42, 24, 16], armor: 7,
    def: [19, 26], hp: 120, dr: 10, sr: 10, dt: 46, speed: [12, 3], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(8, 6, 6, 8, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "80 kg", cons: "1 dia", hyper: "nenhum",
    avail: "Restrito", cost: "110.000 (70.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [
      { n: "Double Medium Laser Cannons", t: "laser", st: "pilot", atk: 5, dmg: "5d10", x: 2, auto: true },
      { n: "Medium Ion Cannons", t: "ion", st: "pilot", atk: 5, dmg: "5d10", x: 2, ion: true },
      { n: "Medium Concussion Missiles", t: "missile", st: "pilot", atk: 5, dmg: "9d10", x: 2, area: "Splash 4", special: "fire-link" }
    ],
    notes: notes({ "Vehicular Combat": "a Reflexos já conta o feat do piloto", Descrição: "caça de defesa de estações e comboios do Black Sun" })
  }),
  v("TransGalMeg Rihkxyrk Assault Fighter", "Caças Estelares", {
    cl: 11, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [46, 14, 16], armor: 8,
    def: [15, 28], hp: 150, dr: 10, sr: 25, dt: 48, speed: [12, 3], maxv: "750 km/h", bab: 2, crew: "skilled", sk: SK(3, 6, 6, 3, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "80 kg", cons: "1 dia", hyper: "nenhum",
    avail: "Restrito", cost: "240.000 (150.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [
      { n: "Enhanced Triple Heavy Laser Cannons", t: "laser", st: "pilot", atk: 5, dmg: "7d10", x: 2, auto: true },
      { n: "Medium Concussion Missiles", t: "missile", st: "pilot", atk: 7, dmg: "9d10", x: 2, area: "Splash 4", special: "fire-link" }
    ],
    notes: notes({ "Vehicular Combat": "a Reflexos já conta o feat do piloto", Descrição: "o maior caça de assalto do Black Sun, lento e muito blindado" })
  }),
  v("MandalMotors Canderous-class Assault Tank", "Speeders", {
    cl: 10, cat: "speeder", type: "Veículo terrestre (speeder)", size: "gargantuan", ab: [59, 12, 14], armor: 10,
    def: [16, 34], hp: 250, dr: 15, sr: 10, dt: 54, speed: [6, 0], maxv: "50 km/h", bab: 4, crew: "skilled", sk: SK(2, 6, 6, 2, 6),
    crewText: "3 (skilled)", passengers: "nenhum", cargo: "100 kg", cons: "1 semana", avail: "Restrito", cost: "não está à venda", space: "4×4", cover: "Total",
    w: [
      { n: "Heavy Laser Cannons", t: "laser", st: "gunner", atk: 4, dmg: "6d10", x: 2, auto: true },
      { n: "Concussion Missile Launcher", t: "missile", st: "gunner", atk: 4, dmg: "9d10", x: 2, area: "Splash 2" }
    ],
    notes: notes({ "Atrair fogo inimigo": "ação padrão: Persuasion do piloto contra CD 10 de cada veículo inimigo atacante em linha de visão; quem for superado ataca o tanque em vez de outro alvo (heróis usam a Vontade em vez de CD 10)", Descrição: "um dos tanques mais pesados da galáxia, usado pelo Consórcio Zann" })
  }),
  v("F9-TZ Transport", "Speeders", {
    cl: 8, cat: "speeder", type: "Veículo terrestre (speeder)", size: "gargantuan", ab: [38, 14, 14], armor: 6,
    def: [13, 24], hp: 90, dr: 10, sr: 10, dt: 44, speed: [6, 0], maxv: "95 km/h", bab: 4, crew: "skilled", sk: SK(3, 6, 6, 3, 6),
    crewText: "2 (skilled)", passengers: "40", cargo: "1 tonelada", cons: "1 semana", avail: "Restrito", cost: "não está à venda", space: "4×6", cover: "Total", w: [],
    notes: notes({ "Dispositivo de camuflagem": "não funciona junto com os escudos; dura 15 minutos e recarrega em 30 minutos (Mechanics CD 20). Camuflado, tem camuflagem total e pode usar Stealth para se esgueirar (−10 para notá-lo)", Descrição: "transporte de tropas camuflado do Consórcio Zann, sem armas" })
  }),
  v("MandalMotors Keldabe-class Battleship", "Naves Capitais", {
    cl: 19, cat: "capital", type: "Nave capital", size: "colossalCruiser", ab: [96, 14, 14], armor: 13,
    def: [15, 53], hp: 1700, dr: 20, sr: 150, dt: 253, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "6.000 (skilled)", passengers: "1.000 (tropas)", cargo: "20.000 toneladas", cons: "2 anos", craft: "36 caças, 2 shuttles, 2 cargueiros leves", hyper: "×2 (reserva ×10), navicomputador",
    avail: "Restrito", cost: "não está à venda", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 14, dmg: "5d10", x: 5, count: 5, special: "6 artilheiros; −6 contra alvos menores que Colossal" },
      { n: "Heavy Ion Cannon Battery", t: "ion", st: "gunner", atk: 10, dmg: "3d10", x: 5, ion: true, count: 3, special: "4 artilheiros; −10 contra alvos menores que Colossal" },
      { n: "Mass Driver Missile Launcher", t: "missile", st: "gunner", atk: 6, dmg: "8d20", x: 5, area: "Splash 2", special: "2 artilheiros; ignora SR; −14 contra alvos menores que Colossal" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 6, dmg: "0", x: 1, grp: 65, special: "2 artilheiros; −14 contra alvos menores que Colossal" }
    ],
    notes: notes({ "Vehicular Combat": "a Reflexos já conta o feat do piloto", "Dreno de escudos": "alcance 1 quadrado, dura 5 rodadas, recarga de 5 rodadas: o SR de cada nave adjacente cai 10 por rodada (cumulativo) e os turbolasers e canhões iônicos ganham +1 de dano por nave drenada (máx. +5)", Descrição: "encouraçado da MandalMotors roubado pelo Consórcio Zann" })
  }),
  v("CSA Authority IRD Starfighter", "Caças Estelares", {
    cl: 9, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [42, 18, 16], armor: 7,
    def: [16, 26], hp: 120, dr: 10, sr: 0, dt: 46, speed: [12, 3], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(5, 6, 6, 5, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "30 kg", cons: "1 dia", hyper: "nenhum",
    avail: "Militar", cost: "75.000", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [{ n: "Twin Medium Blaster Cannons", t: "blaster", st: "pilot", atk: 7, dmg: "5d10", x: 2, auto: true }],
    notes: notes({ Descrição: "caça de interceptação da Frota de Piquete do Setor Corporativo, ruim em atmosfera" })
  }),
  v("CSA Authority IRD-A Starfighter", "Caças Estelares", {
    cl: 10, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [42, 19, 12], armor: 7,
    def: [16, 26], hp: 120, dr: 10, sr: 0, dt: 46, speed: [16, 4], maxv: "1.150 km/h", bab: 2, crew: "skilled", sk: SK(5, 6, 6, 5, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "40 kg", cons: "1 dia", hyper: "nenhum",
    avail: "Militar", cost: "90.000", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [
      { n: "Twin Medium Blaster Cannons", t: "blaster", st: "pilot", atk: 5, dmg: "5d10", x: 2 },
      { n: "Light Concussion Missiles", t: "missile", st: "pilot", atk: 5, dmg: "7d10", x: 2, area: "Splash 4", special: "fire-link" }
    ],
    notes: notes({ Descrição: "segunda geração do IRD, com estabilizadores e mísseis, apta ao combate atmosférico" })
  })
];
