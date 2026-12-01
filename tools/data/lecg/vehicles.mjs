// Legacy Era Campaign Guide — veículos e naves. Mesmo formato de tools/data/vehicles.mjs.
const notes = o => `<p><em>Legacy Era Campaign Guide</em></p>` + Object.entries(o).map(([k, v]) => `<p><strong>${k}:</strong> ${v}</p>`).join("");
const v = (name, folder, o) => ({ name, folder, source: "Legacy Era Campaign Guide", ...o });
const SK = (i, m, p, pi, u) => ({ initiative: i, mechanics: m, perception: p, pilot: pi, useComputer: u });
const CAP = n => `${n} contra alvos menores que Colossal`;


export default [
  v("Ikas-Adno Model 67 Shrieker Speeder Bike", "Speeders", {
    cl: 6, cat: "speeder", type: "Veículo terrestre (speeder bike)", size: "large", ab: [18, 24, 16], armor: 1,
    def: [17, 14], hp: 40, dr: 5, dt: 19, speed: [12, 0], maxv: "800 km/h", bab: 2, crew: "skilled", sk: SK(12, 6, 6, 12, 12),
    crewText: "1 (skilled)", passengers: "1", cargo: "2 kg", cons: "nenhum", avail: "Licenciado", cost: "9.000 (5.000 usado)", space: "2×2", cover: "Nenhuma", w: [],
    notes: notes({ Altitude: "voa até 10 quadrados (15 m) sem perder velocidade nem manobrabilidade", Descrição: "speeder bike barata e rápida, favorita dos corredores e de Bantha Rawk" })
  }),
  v("Mobquet QuickFire Speeder Bike", "Speeders", {
    cl: 7, cat: "speeder", type: "Veículo terrestre (speeder bike)", size: "large", ab: [22, 22, 16], armor: 4,
    def: [19, 16], hp: 60, dr: 5, dt: 21, speed: [12, 0], maxv: "600 km/h", bab: 2, crew: "skilled", sk: SK(11, 6, 6, 11, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "5 kg", cons: "nenhum", avail: "Restrito", cost: "14.000 (9.000 usado)", space: "2×2", cover: "+5",
    w: [{ n: "Blaster Cannon", t: "blaster", st: "pilot", atk: 7, dmg: "3d10", x: 1 }],
    notes: notes({ Descrição: "speeder bike pesada e blindada com canhão blaster, favorita das gangues de swoop e do Black Sun" })
  }),
  v("GPE-3300 Twin Engine Airspeeder", "Airspeeders", {
    cl: 6, cat: "airspeeder", type: "Veículo aéreo (airspeeder)", size: "huge", ab: [21, 22, 14], armor: 3,
    def: [17, 15], hp: 55, dr: 5, dt: 25, speed: [16, 0], maxv: "1.000 km/h", bab: 0, crew: "normal", sk: SK(9, 5, 5, 9, 5),
    crewText: "1 (normal)", passengers: "nenhum", cargo: "90 kg", cons: "1 dia", avail: "Licenciado", cost: "60.000 (35.000 usado)", space: "3×3", cover: "+5", w: [],
    notes: notes({ Descrição: "airspeeder de dois motores com cabine suspensa, moda entre oficiais imperiais e usado em perseguições policiais" })
  }),
  v("Veltiss-2 Airspeeder", "Airspeeders", {
    cl: 6, cat: "airspeeder", type: "Veículo aéreo (airspeeder)", size: "large", ab: [20, 20, 14], armor: 2,
    def: [16, 15], hp: 50, dr: 5, dt: 20, speed: [12, 0], maxv: "950 km/h", bab: 0, crew: "normal", sk: SK(9, 5, 5, 9, 5),
    crewText: "1 (normal)", passengers: "1", cargo: "30 kg", cons: "nenhum", avail: "Licenciado", cost: "19.000 (9.200 usado)", space: "2×2", cover: "+5", w: [],
    notes: notes({ Descrição: "airspeeder leve de luxo com \"teto virtual\" de microrrepulsores; Moff Nyna Calixte usa um em Coruscant" })
  }),
  v("Besh-Type Personal Starfighter", "Caças Estelares", {
    cl: 8, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [50, 16, 18], armor: 8,
    def: [16, 30], hp: 180, dr: 10, sr: 20, dt: 50, speed: [12, 3], maxv: "970 km/h", bab: 2, crew: "skilled", sk: SK(4, 6, 6, 4, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "60 kg", cons: "2 semanas", hyper: "×2, navicomputador",
    avail: "Restrito", cost: "105.000 (65.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [{ n: "Light Laser Cannons", t: "laser", st: "pilot", atk: 8, dmg: "5d10", x: 2, auto: true, special: "fire-link" }],
    notes: notes({ Descrição: "versão civil do B-wing, com cabine central e armamento reduzido" })
  }),
  v("Ubrikkian Phoebos-class Starfighter", "Caças Estelares", {
    cl: 8, cat: "starfighter", type: "Caça estelar", size: "huge", ab: [38, 24, 16], armor: 3,
    def: [18, 24], hp: 90, dr: 10, sr: 30, dt: 34, speed: [16, 6], maxv: "1.350 km/h", bab: 2, crew: "skilled", sk: SK(11, 6, 6, 11, 11),
    crewText: "1 (skilled)", passengers: "1", cargo: "80 kg", cons: "1 semana", hyper: "×0,5",
    avail: "Licenciado", cost: "190.000 (100.000 usado)", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [{ n: "Double Light Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "4d10", x: 2, auto: true }],
    notes: notes({ Rastreador: "vem com rastreador da HoloNet cujos dados vão para o Império", Descrição: "caça \"esportivo\" veloz dos novos nobres, muito roubado" })
  }),
  v("Incom R-28 Starfighter", "Caças Estelares", {
    cl: 10, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [46, 20, 16], armor: 8,
    def: [18, 28], hp: 150, dr: 10, sr: 30, dt: 48, speed: [16, 4], maxv: "1.050 km/h", bab: 2, crew: "skilled", sk: SK(6, 6, 6, 6, 6),
    crewText: "1", passengers: "nenhum", cargo: "50 kg", cons: "5 dias", hyper: "×2",
    avail: "Restrito", cost: "120.000 (55.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [
      { n: "Medium Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "5d10", x: 2, auto: true, special: "fire-link" },
      { n: "Medium Ion Cannons", t: "ion", st: "pilot", atk: 7, dmg: "6d10", x: 2, ion: true, auto: true, special: "fire-link" }
    ],
    notes: notes({ Descrição: "caça intermediário entre o X-wing e o TwinTail; metade das armas é iônica para passar na fiscalização imperial" })
  }),
  v("Incom X-83 TwinTail Starfighter", "Caças Estelares", {
    cl: 12, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [48, 24, 16], armor: 8,
    def: [20, 29], hp: 170, dr: 10, sr: 30, dt: 49, speed: [16, 5], maxv: "1.200 km/h", bab: 2, crew: "skilled", sk: SK(8, 6, 6, 8, 6),
    crewText: "1 + droide astromecânico (skilled)", passengers: "nenhum", cargo: "70 kg", cons: "6 dias", payload: "16 torpedos de prótons", hyper: "×1, memória de 10 saltos (astromecânico)",
    avail: "Restrito", cost: "160.000 (75.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total (tripulação), +5 (astromecânico)",
    w: [
      { n: "Enhanced Heavy Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "8d10", x: 2, auto: true, special: "fire-link" },
      { n: "Proton Torpedoes", t: "missile", st: "pilot", atk: 7, dmg: "10d10", x: 2, ammo: 16, special: "fire-link" }
    ],
    notes: notes({ Astromecânico: "com o droide, Mechanics e Use Computer +13", Descrição: "caça de ponta usado pela Ordem Jedi; proibido a civis pelo Império, mas fabricado em segredo" })
  }),
  v("KSE Gladius-class Light Freighter", "Transportes", {
    cl: 9, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [44, 18, 16], armor: 12,
    def: [16, 27], hp: 140, dr: 10, sr: 30, dt: 77, speed: [12, 3], maxv: "950 km/h", bab: 2, crew: "skilled", sk: SK(0, 6, 6, 0, 6),
    crewText: "1 (skilled)", passengers: "2", cargo: "50 toneladas", cons: "2 meses", hyper: "×1, navicomputador",
    avail: "Restrito", cost: "190.000 (105.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [{ n: "Advanced Heavy Quad Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "9d10", x: 2, auto: true }],
    notes: notes({ Descrição: "cargueiro leve herdeiro do Firespray, usado por forças planetárias e caçadores de recompensas (o Raider de Jor Torlin)" })
  }),
  v("GPE-7300 Space Transport", "Transportes", {
    cl: 7, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [47, 14, 16], armor: 13,
    def: [15, 28], hp: 160, dr: 15, sr: 20, dt: 78, speed: [16, 4], maxv: "1.050 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "1 (skilled)", passengers: "4", cargo: "45 toneladas", cons: "1 mês", hyper: "×2, navicomputador",
    avail: "Licenciado", cost: "165.000 (90.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [{ n: "Heavy Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "6d10", x: 2, auto: true, special: "fire-link" }],
    notes: notes({ Descrição: "transporte rápido e discreto da Galactic Power Engineering, bom para contrabando; a Imperial Knight Azlyn Rae usa um" })
  }),
  v("Helot-class Medium Transport", "Transportes", {
    cl: 7, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [50, 12, 14], armor: 14,
    def: [15, 30], hp: 180, dr: 15, sr: 0, dt: 80, speed: [12, 3], maxv: "850 km/h", bab: 0, crew: "normal", sk: SK(-4, 5, 5, -4, 5),
    crewText: "2 (normal)", passengers: "6", cargo: "100 toneladas", cons: "3 meses", hyper: "×2 (reserva ×10), navicomputador",
    avail: "Licenciado", cost: "105.000 (45.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [{ n: "Medium Laser Cannons", t: "laser", st: "copilot", atk: 6, dmg: "5d10", x: 2, auto: true, special: "fire-link" }],
    notes: notes({ Descrição: "transporte antigo e resistente, sem escudos; o Mynock de Cade Skywalker é um deles" })
  }),
  v("Koensayr J-1 Shuttle", "Transportes", {
    cl: 8, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [40, 14, 14], armor: 12,
    def: [14, 25], hp: 110, dr: 10, sr: 25, dt: 75, speed: [12, 4], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "2 (skilled)", passengers: "20", cargo: "90 toneladas", cons: "2 meses", craft: "1 X-83 TwinTail Starfighter", hyper: "×2, navicomputador",
    avail: "Restrito", cost: "220.000 (100.000 usado)", space: "8×8 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Double Laser Cannons", t: "laser", st: "pilot", atk: 4, dmg: "2d10", x: 2, auto: true }],
    notes: notes({ Descrição: "a \"Lançadeira Jedi\", feita para levar estudantes entre Coruscant e Ossus; a maioria é desarmada" })
  }),
  v("MC-24a Light Shuttle", "Transportes", {
    cl: 6, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [39, 16, 14], armor: 12,
    def: [15, 24], hp: 100, dr: 15, sr: 20, dt: 74, speed: [16, 4], maxv: "1.030 km/h", bab: 2, crew: "skilled", sk: SK(-1, 6, 6, -1, 6),
    crewText: "2 (skilled)", passengers: "6", cargo: "10 toneladas", cons: "2 dias", hyper: "nenhum",
    avail: "Licenciado", cost: "90.000 (50.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [{ n: "Light Laser Cannons", t: "laser", st: "pilot", atk: 6, dmg: "3d10", x: 2 }],
    notes: notes({ Escudos: "recupera 10 pontos de SR ao recarregar escudos (geradores de reserva Mon Calamari)", Descrição: "lançadeira leve de curto alcance dos estaleiros Mon Calamari, usada pela resistência" })
  }),
  v("CEC YX-1980 Space Transport", "Transportes", {
    cl: 8, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [46, 20, 16], armor: 13,
    def: [18, 28], hp: 150, dr: 15, sr: 40, dt: 88, speed: [12, 3], maxv: "950 km/h", bab: 0, crew: "normal", sk: SK(0, 5, 5, 0, 5),
    crewText: "2 (normal)", passengers: "6", cargo: "110 toneladas", cons: "2 meses", hyper: "×2 (reserva ×10), navicomputador",
    avail: "Licenciado", cost: "150.000 (80.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [{ n: "Medium Laser Cannons", t: "laser", st: "copilot", atk: 3, dmg: "4d10", x: 2 }],
    notes: notes({ Sistemas: "sistemas espalhados: −5 em Mechanics para instalar ou melhorar, mas o Limiar é maior", Descrição: "transporte bem blindado da série Y; o Grinning Liar de Kee e Chak é um deles" })
  }),
  v("CEC YZ-2500 Heavy Transport", "Naves Capitais", {
    cl: 12, cat: "capital", type: "Transporte espacial (fragata)", size: "colossalFrigate", ab: [59, 14, 18], armor: 11,
    def: [13, 34], hp: 700, dr: 15, sr: 60, dt: 134, speed: [12, 2], maxv: "800 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "10 (skilled)", passengers: "16", cargo: "60.000 toneladas", cons: "2 meses", hyper: "×2 (reserva ×10), navicomputador",
    avail: "Restrito", cost: "1,5 milhão (590.000 usado)", space: "1 quadrado (escala de nave)", cover: "Total (tripulação)",
    w: [
      { n: "Double Medium Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 8, dmg: "6d10", x: 5, special: "2 artilheiros; −20 contra alvos menores que Colossal (o livro dá −12 na linha da arma)" },
      { n: "Heavy Laser Cannons", t: "laser", st: "pilot", atk: 8, dmg: "6d10", x: 2, auto: true, special: "piloto/copiloto; fire-link" }
    ],
    notes: notes({ Descrição: "transporte pesado quase uma nave capital, usado por corporações, pela Frota Central da Aliança e por barões do contrabando" })
  }),  /* ---------------- Cap. 9: Aliança Galáctica ---------------- */
  v("SoroSuub BB-2 Starfire Fighter/Bomber", "Caças Estelares", {
    cl: 13, cat: "starfighter", type: "Caça estelar (caça-bombardeiro)", size: "gargantuan", ab: [48, 20, 18], armor: 8,
    def: [18, 29], hp: 170, dr: 10, sr: 30, dt: 49, speed: [16, 5], maxv: "1.200 km/h", bab: 2, crew: "skilled", sk: SK(6, 6, 6, 6, 6),
    crewText: "2 (skilled)", passengers: "nenhum", cargo: "90 kg", cons: "1 semana", payload: "10 mísseis interceptadores, 2 salvas de torpedos de prótons, 3 bombas iônicas", hyper: "×1, navicomputador",
    avail: "Militar", cost: "200.000 (90.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "pilot", atk: 8, dmg: "4d10", x: 2, auto: true },
      { n: "Light Laser Cannon", t: "laser", st: "gunner", atk: 6, dmg: "3d10", x: 2, auto: true },
      { n: "Interceptor Missile", t: "missile", st: "gunner", atk: 6, dmg: "4d10", x: 2, area: "Splash 4", ammo: 10 },
      { n: "Proton Torpedo Salvo", t: "missile", st: "gunner", atk: 11, dmg: "12d10", x: 2, area: "Splash 10", ammo: 2 },
      { n: "Ion Bomb", t: "ion", st: "gunner", atk: 0, dmg: "5d10", x: 1, ion: true, area: "Splash 10", ammo: 3, special: "só em atmosfera" }
    ],
    notes: notes({ "Escudos regenerativos": "ao recarregar escudos, recupera 10 pontos de SR (até o máximo)", Descrição: "caça-bombardeiro de três tripulantes (piloto, copiloto e artilheiro) que dispara salvas de mísseis e torpedos" })
  }),
  v("Incom CF9 Crossfire Starfighter", "Caças Estelares", {
    cl: 12, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [46, 26, 16], armor: 8,
    def: [21, 28], hp: 150, dr: 10, sr: 30, dt: 48, speed: [16, 5], maxv: "1.200 km/h", bab: 2, crew: "skilled", sk: SK(9, 6, 6, 9, 6),
    crewText: "1 (skilled)", passengers: "1 (artilheiro)", cargo: "70 kg", cons: "1 semana", payload: "6 torpedos de prótons", hyper: "×1, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "6d10", x: 2, auto: true },
      { n: "Double Light Laser Cannon", t: "laser", st: "gunner", atk: 5, dmg: "3d10", x: 2, auto: true },
      { n: "Proton Torpedoes", t: "missile", st: "pilot", atk: 7, dmg: "10d10", x: 2, area: "Splash 4", ammo: 6 }
    ],
    notes: notes({ Descrição: "caça de asas cruzadas da Incom para a Aliança Galáctica, montado pelo Rogue Squadron" })
  }),
  v("Koensayr I4 Ionizer Starfighter", "Caças Estelares", {
    cl: 11, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [42, 24, 16], armor: 7,
    def: [19, 26], hp: 120, dr: 10, sr: 15, dt: 46, speed: [16, 5], maxv: "1.200 km/h", bab: 2, crew: "skilled", sk: SK(9, 6, 6, 9, 6),
    crewText: "1 + droide astromecânico (skilled)", passengers: "nenhum", cargo: "70 kg", cons: "1 semana", payload: "2 torpedos disruptores", hyper: "×1, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "6d10", x: 2, auto: true },
      { n: "Quad Medium Ion Cannons", t: "ion", st: "pilot", atk: 7, dmg: "7d10", x: 2, ion: true, auto: true },
      { n: "Disruptor Torpedo", t: "missile", st: "pilot", atk: 7, dmg: "7d10", x: 2, ion: true, area: "Splash 4", ammo: 2, special: "iônico" }
    ],
    notes: notes({ Astromecânico: "com o droide, Mechanics, Perception e Use Computer +13", Descrição: "caça que desativa naves com salvas de íons (Fireblue Squadron)" })
  }),
  v("Jumpstar HPF Starfighter", "Caças Estelares", {
    cl: 9, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [39, 22, 18], armor: 7,
    def: [18, 24], hp: 100, dr: 10, sr: 15, dt: 44, speed: [16, 5], maxv: "1.200 km/h", bab: 2, crew: "skilled", sk: SK(7, 6, 6, 7, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "70 kg", cons: "1 semana", payload: "8 mísseis marcadores", hyper: "×1, navicomputador",
    avail: "Militar", cost: "275.000 (125.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "pilot", atk: 8, dmg: "5d10", x: 2, auto: true },
      { n: "Marker Missile", t: "missile", st: "pilot", atk: 8, dmg: "0", x: 1, ammo: 8, special: "marca o alvo para rastreio no hiperespaço" }
    ],
    notes: notes({ "Escudos regenerativos": "ao recarregar escudos, recupera 10 pontos de SR", Perseguição: "rastrear uma nave marcada: Use Computer CD 15; sem marcador (tendo visto o salto): CD 25, −2 por faixa de alcance além da curta; soma a Inteligência da nave. Depois, teste normal de astrogação", Descrição: "caça de perseguição hiperespacial (Twisted Star Squadron)" })
  }),
  v("Incom RC-2 Twilight Scoutship", "Caças Estelares", {
    cl: 10, cat: "starfighter", type: "Caça estelar (batedor)", size: "gargantuan", ab: [43, 22, 16], armor: 7,
    def: [18, 26], hp: 130, dr: 10, sr: 10, dt: 46, speed: [16, 5], maxv: "1.200 km/h", bab: 2, crew: "skilled", sk: SK(7, 6, 6, 7, 6),
    crewText: "1 (skilled)", passengers: "2", cargo: "100 kg", cons: "2 semanas", payload: "2 torpedos de prótons", hyper: "×1, navicomputador",
    avail: "Militar", cost: "275.000 (125.000 usado)", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "5d10", x: 2, auto: true },
      { n: "Proton Torpedoes", t: "missile", st: "pilot", atk: 7, dmg: "10d10", x: 2, area: "Splash 4", ammo: 2 }
    ],
    notes: notes({ "Tecnologia furtiva": "Perception e Use Computer para detectá-la sofrem −10; quem ataca não soma o modificador de Inteligência da própria nave", Descrição: "batedor furtivo de longo alcance (Farsight Squadron)" })
  }),
  v("Crix-class Diplomatic Courier Shuttle", "Transportes", {
    cl: 13, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [52, 18, 16], armor: 14,
    def: [18, 31], hp: 200, dr: 15, sr: 25, dt: 81, speed: [12, 4], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(0, 6, 6, 0, 6),
    crewText: "5 (skilled)", passengers: "30", cargo: "50 toneladas", cons: "2 meses", hyper: "×1 (reserva ×10), navicomputador",
    avail: "Militar", cost: "500.000 (200.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Twin Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "3d10", x: 2, auto: true },
      { n: "Blaster Cannon Battery", t: "blaster", st: "gunner", atk: 11, dmg: "5d10", x: 2, auto: true, special: "4 artilheiros; torretas retráteis" }
    ],
    notes: notes({ Descrição: "versão mensageira diplomática (DC-4a) da lançadeira blindada de casco duplo" })
  }),
  v("Crix-class Assault Shuttle", "Transportes", {
    cl: 15, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [52, 18, 16], armor: 16,
    def: [20, 31], hp: 200, dr: 15, sr: 50, dt: 81, speed: [12, 4], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(0, 6, 6, 0, 6),
    crewText: "5 (skilled)", passengers: "50", cargo: "50 toneladas", cons: "1 mês", craft: "2 landspeeders ou 6 speeder bikes", hyper: "×1 (reserva ×10), navicomputador",
    avail: "Militar", cost: "600.000 (260.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Twin Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "5d10", x: 2, auto: true },
      { n: "Blaster Cannon Batteries", t: "blaster", st: "gunner", atk: 11, dmg: "7d10", x: 2, auto: true, count: 2, special: "4 artilheiros" }
    ],
    notes: notes({ "Escudos regenerativos": "ao recarregar escudos, recupera 10 pontos de SR", Descrição: "versão de assalto (A-2s) com quatro rampas de desembarque e canhões em anel" })
  }),
  v("CEC MT Dropship", "Transportes", {
    cl: 15, cat: "transport", type: "Transporte espacial (nave de desembarque)", size: "colossal", ab: [66, 14, 16], armor: 16,
    def: [18, 38], hp: 300, dr: 15, sr: 50, dt: 88, speed: [12, 4], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "15 (skilled)", passengers: "200", cargo: "500 toneladas", cons: "1 semana", craft: "especial (4 walkers ou speeders Enormes, ou até 50 tropas de apoio)", payload: "24 mísseis de concussão", hyper: "nenhum",
    avail: "Militar", cost: "600.000 (300.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Laser Cannon Battery", t: "laser", st: "gunner", atk: 15, dmg: "6d10", x: 2, auto: true, special: "6 artilheiros" },
      { n: "Concussion Missiles", t: "missile", st: "gunner", atk: 11, dmg: "9d10", x: 2, area: "Splash 4", ammo: 24, special: "4 artilheiros" }
    ],
    notes: notes({ Descrição: "nave cônica de desembarque de tropas e veículos; posto de comando em solo" })
  }),
  v("Scarlet Star (Modified YT-2400)", "Transportes", {
    cl: 10, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [42, 18, 14], armor: 15,
    def: [19, 27], hp: 120, dr: 15, sr: 30, dt: 77, speed: [12, 4], maxv: "850 km/h", bab: 2, crew: "skilled", sk: SK(3, 6, 6, 3, 6),
    crewText: "3 (skilled)", passengers: "6", cargo: "150 toneladas", cons: "2 meses", hyper: "×1, navicomputador",
    avail: "Única", cost: "não está à venda", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Laser Cannons", t: "laser", st: "gunner", atk: 4, dmg: "5d10", x: 2 }],
    notes: notes({ Descrição: "velho YT-2400 modernizado, cargueiro e lançadeira da Frota Central" })
  }),
  v("Sabertooth-class Assault & Rescue Vessel", "Naves Capitais", {
    cl: 17, cat: "capital", type: "Nave capital", size: "colossalFrigate", ab: [60, 18, 14], armor: 11,
    def: [15, 35], hp: 780, dr: 15, sr: 100, dt: 135, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(0, 6, 6, 0, 6),
    crewText: "800 (skilled)", passengers: "300 (tropas e equipe de resgate)", cargo: "3.000 toneladas", cons: "1 ano", hyper: "×1 (reserva ×10), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 12, dmg: "4d10", x: 5, count: 3, special: "5 artilheiros; −8 contra alvos menores que Colossal" },
      { n: "Point-Defense Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 12, dmg: "2d10", x: 2, auto: true, count: 2, special: "5 artilheiros" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 12, dmg: "0", x: 1, grp: 48, count: 2, special: "5 artilheiros; −8 contra alvos menores que Colossal" }
    ],
    notes: notes({ "Tiro tático": "ação padrão, abre mão dos ataques: ataques bem-sucedidos contra naves inimigas Colossal (fragata) ou maiores nos quadrados adjacentes causam +1 dado de dano", Dentes: "dois \"dentes\" agarram e perfuram naves para abordagem (esquadrões Venom) e podem ser ejetados", Descrição: "nave de assalto e resgate que captura e aborda naves" })
  }),
  v("ShaShore-class Frigate", "Naves Capitais", {
    cl: 18, cat: "capital", type: "Nave capital", size: "colossalFrigate", ab: [62, 16, 18], armor: 11,
    def: [14, 36], hp: 900, dr: 15, sr: 100, dt: 136, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(-1, 6, 6, -1, 6),
    crewText: "1.200 (skilled)", passengers: "250 (tropas)", cargo: "7.000 toneladas", cons: "2 anos", craft: "24 CF9 Crossfire, 2 shuttles", payload: "80 torpedos de prótons", hyper: "×1 (reserva ×10), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 16, dmg: "4d10", x: 5, count: 6, special: "6 artilheiros; −4 contra alvos menores que Colossal" },
      { n: "Point-Defense Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 16, dmg: "2d10", x: 2, auto: true, count: 2, special: "6 artilheiros" },
      { n: "Proton Torpedo Battery", t: "missile", st: "gunner", atk: 12, dmg: "10d10", x: 5, area: "Splash 4", ammo: 80, count: 2, special: "4 artilheiros; −8 contra alvos menores que Colossal" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 8, dmg: "0", x: 1, grp: 48, special: "2 artilheiros; −12 contra alvos menores que Colossal" }
    ],
    notes: notes({ "Tiro tático": "ação padrão, abre mão dos ataques: o comandante de cada nave aliada que comece o turno nos quadrados adjacentes escolhe +1 de moral nos ataques dos artilheiros, +1 de moral nas Defesas ou +2 de moral em Pilot", "Lâminas alternativas": "sensor de longo alcance (troca torpedos e 2 baterias de turbolaser: penalidade de sensores −2 por 10 quadrados, e Use Computer para identificar naves a 60 quadrados); bloqueador de comunicações (+4 na Inteligência; naves inimigas a até 6 quadrados sofrem −6/−4/−2 em Use Computer de comunicação e controle de tiro); lâminas de barragem (4 baterias de mísseis de concussão pesados +14, 9d10×5, splash 4)", Descrição: "fragata mon calamari versátil com lâminas de proa trocáveis" })
  }),
  v("Scythe-class Battle Cruiser", "Naves Capitais", {
    cl: 22, cat: "capital", type: "Nave capital", size: "colossalCruiser", ab: [99, 16, 20], armor: 13,
    def: [16, 54], hp: 1900, dr: 20, sr: 130, dt: 254, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(-1, 6, 6, -1, 6),
    crewText: "5.200 (skilled)", passengers: "1.500 (tropas)", cargo: "18.000 toneladas", cons: "1 ano", craft: "36 CF9 Crossfire, 4 shuttles", payload: "160 torpedos de prótons", hyper: "×0,75 (reserva ×8), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Heavy Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 13, dmg: "12d10", x: 5, count: 3, special: "4 artilheiros; −7 contra alvos menores que Colossal" },
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 13, dmg: "8d10", x: 5, count: 6, special: "4 artilheiros; −7 contra alvos menores que Colossal" },
      { n: "Heavy Ion Cannon Battery", t: "ion", st: "gunner", atk: 9, dmg: "6d10", x: 5, ion: true, count: 2, special: "2 artilheiros; −11 contra alvos menores que Colossal" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 9, dmg: "0", x: 1, grp: 66, count: 2, special: "2 artilheiros; −11 contra alvos menores que Colossal" },
      { n: "Proton Torpedo Battery", t: "missile", st: "gunner", atk: 13, dmg: "10d10", x: 5, area: "Splash 4", ammo: 160, count: 4, special: "4 artilheiros; −7 contra alvos menores que Colossal" }
    ],
    notes: notes({ "Cruz de fogo": "ação padrão: o comandante designa um quadrado a até 6 quadrados; ao disparar contra um único alvo nessa zona, +2 no ataque e +1 dado de dano", "Tiro tático": "ação padrão, abre mão dos ataques: naves inimigas que comecem o turno a até 2 quadrados sofrem −2 na Reflexos e −5 na RD até o início do próximo turno delas", Descrição: "espinha dorsal da frota da Aliança, com a grande lâmina vertical na proa" })
  }),
  v("Indomitable (Scythe-class Battle Cruiser)", "Naves Capitais", {
    cl: 23, cat: "capital", type: "Nave capital", size: "colossalCruiser", ab: [99, 16, 20], armor: 13,
    def: [16, 54], hp: 1900, dr: 20, sr: 130, dt: 254, speed: [0, 3], bab: 5, crew: "expert", sk: SK(1, 8, 8, 1, 8),
    crewText: "5.200 (expert)", passengers: "1.500 (tropas)", cargo: "18.000 toneladas", cons: "1 ano", craft: "36 CF9 Crossfire, 6 shuttles, 2 cargueiros leves", payload: "160 torpedos de prótons", hyper: "×0,75 (reserva ×8), navicomputador",
    avail: "Única", cost: "não está à venda", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Heavy Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 16, dmg: "12d10", x: 5, count: 3, special: "4 artilheiros; −4 contra alvos menores que Colossal" },
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 16, dmg: "8d10", x: 5, count: 6, special: "4 artilheiros; −4 contra alvos menores que Colossal" },
      { n: "Heavy Ion Cannon Battery", t: "ion", st: "gunner", atk: 12, dmg: "6d10", x: 5, ion: true, count: 2, special: "2 artilheiros; −8 contra alvos menores que Colossal" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 12, dmg: "0", x: 1, grp: 69, count: 2, special: "2 artilheiros; −8 contra alvos menores que Colossal" },
      { n: "Proton Torpedo Battery", t: "missile", st: "gunner", atk: 16, dmg: "10d10", x: 5, area: "Splash 4", ammo: 160, count: 4, special: "4 artilheiros; −4 contra alvos menores que Colossal" }
    ],
    notes: notes({ "Cruz de fogo": "ação padrão: o comandante designa um quadrado a até 6 quadrados; ao disparar contra um único alvo nessa zona, +2 no ataque e +1 dado de dano", "Tiro tático": "ação padrão, abre mão dos ataques: naves inimigas que comecem o turno a até 2 quadrados sofrem −2 na Reflexos e −5 na RD", Descrição: "nau capitânia do Almirante Stazi, destruída ao abalroar os estaleiros de Mon Calamari" })
  }),
  v("Tri-Scythe-class Frigate", "Naves Capitais", {
    cl: 18, cat: "capital", type: "Nave capital", size: "colossalFrigate", ab: [62, 14, 16], armor: 11,
    def: [13, 36], hp: 920, dr: 15, sr: 100, dt: 136, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "1.400 (skilled)", passengers: "250 (tropas)", cargo: "7.000 toneladas", cons: "2 anos", craft: "12 CF9 Crossfire, 2 shuttles", payload: "160 torpedos de prótons", hyper: "×1 (reserva ×10), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 15, dmg: "4d10", x: 5, count: 10, special: "6 artilheiros; −5 contra alvos menores que Colossal" },
      { n: "Point-Defense Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 15, dmg: "2d10", x: 2, auto: true, count: 2, special: "6 artilheiros" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 7, dmg: "0", x: 1, grp: 48, special: "2 artilheiros; −13 contra alvos menores que Colossal" },
      { n: "Proton Torpedo Battery", t: "missile", st: "gunner", atk: 11, dmg: "10d10", x: 5, area: "Splash 4", ammo: 160, count: 4, special: "4 artilheiros; −9 contra alvos menores que Colossal" }
    ],
    notes: notes({ "Tiro tático": "ação padrão, abre mão dos ataques: naves aliadas nos quadrados adjacentes recebem +1 nos ataques e +4 nas jogadas de dano", Descrição: "variante de três lâminas da Scythe, mais lenta e mais armada" })
  }),
  v("Spinward-class Tender", "Naves Capitais", {
    cl: 15, cat: "capital", type: "Nave capital (nave de reparos)", size: "colossalFrigate", ab: [55, 10, 12], armor: 10,
    def: [10, 32], hp: 400, dr: 15, sr: 60, dt: 132, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(-4, 6, 6, -4, 6),
    crewText: "1.000 (skilled)", passengers: "500 (técnicos)", cargo: "15.000 toneladas", cons: "1 ano", craft: "4 shuttles, 25 cápsulas de reparo", hyper: "×2 (reserva ×10), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Laser Cannon Battery", t: "laser", st: "gunner", atk: 9, dmg: "4d10", x: 2, special: "4 artilheiros; −11 contra alvos menores que Colossal" }],
    notes: notes({ Descrição: "nave de reparos do espaço profundo, um mini-estaleiro móvel dos acampamentos da Frota Central" })
  }),
  v("Golan VIII Space Defense Platform", "Naves Capitais", {
    cl: 25, cat: "station", type: "Estação espacial", size: "colossalStation", ab: [130, 2, 18], armor: 14,
    def: [10, 70], hp: 2500, dr: 20, sr: 300, dt: 570, speed: [0, 1], bab: 2, crew: "skilled", sk: SK(-8, 6, 6, -8, 6),
    crewText: "1.100 (skilled)", passengers: "100 (tropas)", cargo: "15.000 toneladas", cons: "6 meses", craft: "20 shuttles, 24 caças, 150 cápsulas de trabalho", payload: "240 torpedos de prótons", hyper: "×4 (reserva ×12), navicomputador",
    avail: "Licenciado", cost: "45 milhões (20 milhões usado)", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 14, dmg: "8d10", x: 5, count: 10, special: "5 artilheiros; −6 contra alvos menores que Colossal" },
      { n: "Point-Defense Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 12, dmg: "2d10", x: 2, auto: true, count: 4, special: "4 artilheiros" },
      { n: "Proton Torpedo Battery", t: "missile", st: "gunner", atk: 12, dmg: "10d10", x: 5, area: "Splash 4", ammo: 240, count: 4, special: "4 artilheiros; −8 contra alvos menores que Colossal" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 12, dmg: "0", x: 1, grp: 82, count: 4, special: "5 artilheiros; −8 contra alvos menores que Colossal" }
    ],
    notes: notes({ Movimento: "em qualquer turno em que se mova, perde todo o SR e não pode atacar", "Tiro tático": "ação padrão, abre mão dos ataques: transportes e naves capitais que entrem a até 3 quadrados param imediatamente o movimento", Descrição: "plataforma de defesa com hiperpropulsor que protege o Black Redoubt" })
  }),
  v("Rendili Star Drive Mobile Spacedock 220", "Naves Capitais", {
    cl: 20, cat: "station", type: "Estação espacial (doca móvel)", size: "colossalStation", ab: [126, 4, 16], armor: 14,
    def: [11, 68], hp: 2100, dr: 20, sr: 100, dt: 568, speed: [0, 1], bab: 0, crew: "normal", sk: SK(-8, 5, 5, -8, 5),
    crewText: "1.000 (normal)", passengers: "2.000 (técnicos)", cargo: "600.000 toneladas", cons: "1 ano", craft: "20 shuttles, 150 cápsulas de trabalho", hyper: "×4 (reserva ×12), navicomputador",
    avail: "Licenciado", cost: "100 milhões (45 milhões usado)", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 9, dmg: "8d10", x: 5, count: 2, special: "4 artilheiros; −11 contra alvos menores que Colossal" },
      { n: "Point-Defense Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 9, dmg: "2d10", x: 2, auto: true, count: 2, special: "4 artilheiros" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 9, dmg: "0", x: 1, grp: 78, count: 4, special: "4 artilheiros; −11 contra alvos menores que Colossal" }
    ],
    notes: notes({ Movimento: "não se move com uma nave atracada; preparar um salto leva 12 a 24 horas (2 horas em emergência, com danos)", Descrição: "estaleiro móvel para naves até o porte de uma fragata ShaShore" })
  }),  /* ---------------- Cap. 10: Império ---------------- */
  v("Arakyd Kybuck Speeder Bike", "Speeders", {
    cl: 5, cat: "speeder", type: "Veículo terrestre (speeder bike)", size: "large", ab: [20, 24, 14], armor: 2,
    def: [18, 15], hp: 50, dr: 5, dt: 20, speed: [12, 0], maxv: "500 km/h", bab: 5, crew: "expert", sk: SK(14, 8, 8, 14, 8),
    crewText: "1 (expert)", passengers: "1", cargo: "10 kg", cons: "1 dia", avail: "Militar", cost: "8.000 (3.500 usado)", space: "2×2", cover: "Nenhuma",
    w: [{ n: "Laser Cannon", t: "laser", st: "pilot", atk: 9, dmg: "4d10", x: 1, auto: true }],
    notes: notes({ Descrição: "speeder bike robusta dos batedores imperiais; Darth Talon usa uma em Vendaxa" })
  }),
  v("All Terrain Riot Control Transport (AT-RCT)", "Walkers", {
    cl: 8, cat: "walker", type: "Veículo terrestre (walker)", size: "huge", ab: [30, 18, 14], armor: 4,
    def: [16, 20], hp: 120, dr: 10, dt: 30, speed: [6, 0], maxv: "90 km/h", bab: 5, crew: "expert", sk: SK(10, 8, 8, 10, 8),
    crewText: "2", passengers: "nenhum", cargo: "nenhuma", cons: "2 dias", avail: "Militar", cost: "não está à venda", space: "3×3", cover: "+5",
    w: [
      { n: "Double Medium Blaster Cannons", t: "blaster", st: "pilot", atk: 9, dmg: "5d10", x: 2, auto: true },
      { n: "Suppression Cannons", t: "blaster", st: "copilot", atk: 7, dmg: "4d10", x: 2, auto: true, special: "dano de atordoamento, sem o limite normal de 6 quadrados para atordoar" }
    ],
    notes: notes({ Descrição: "sucessor urbano do AT-ST para controle de distúrbios, de cabine aberta" })
  }),
  v("All Terrain Armored Heavy Transport (AT-AHT)", "Walkers", {
    cl: 14, cat: "walker", type: "Veículo terrestre (walker)", size: "colossal", ab: [53, 10, 16], armor: 17,
    def: [17, 31], hp: 350, dr: 20, dt: 81, speed: [6, 0], maxv: "80 km/h", bab: 5, crew: "expert", sk: SK(-2, 8, 8, -2, 8),
    crewText: "5 (expert)", passengers: "60 (tropas)", cargo: "2 toneladas", cons: "1 semana", craft: "8 speeder bikes ou 3 AT-RCT", avail: "Militar", cost: "não está à venda", space: "6×12", cover: "Total",
    w: [
      { n: "Heavy Laser Cannons", t: "laser", st: "gunner", atk: 8, dmg: "8d10", x: 2, area: "Splash 2" },
      { n: "Heavy Blaster Cannons", t: "blaster", st: "gunner", atk: 8, dmg: "5d10", x: 2 }
    ],
    notes: notes({ Descrição: "sucessor do AT-AT, mais blindado e armado, para mundos hostis a repulsores" })
  }),
  v("SoroSuub Fury-class Starfighter", "Caças Estelares", {
    cl: 12, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [50, 18, 18], armor: 13,
    def: [17, 30], hp: 180, dr: 15, sr: 30, dt: 80, speed: [16, 6], maxv: "1.320 km/h", bab: 10, crew: "ace", sk: SK(6, 12, 12, 6, 12),
    crewText: "1 (ace)", passengers: "nenhum", cargo: "150 kg", cons: "2 meses", hyper: "×0,75, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Advanced Heavy Laser Cannons", t: "laser", st: "pilot", atk: 16, dmg: "8d10", x: 2, auto: true }],
    notes: notes({ Limiar: "o livro imprime Limiar 80 (incomum para um caça)", Descrição: "caça preferido dos Lordes Sith, também usado como transporte pessoal" })
  }),
  v("Sienar Predator-class Starfighter", "Caças Estelares", {
    cl: 11, cat: "starfighter", type: "Caça estelar", size: "gargantuan", ab: [39, 28, 14], armor: 7,
    def: [21, 24], hp: 100, dr: 10, sr: 15, dt: 44, speed: [16, 6], maxv: "1.500 km/h", bab: 2, crew: "skilled", sk: SK(10, 6, 6, 10, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "70 kg", cons: "1 semana", hyper: "×1, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Double Medium Laser Cannon", t: "laser", st: "pilot", atk: 6, dmg: "5d10", x: 2, auto: true }],
    notes: notes({ Descrição: "caça padrão da Marinha Imperial, sucessor do TIE, com escudos e hiperpropulsor" })
  }),
  v("Sienar Neutralizer-class Bomber", "Caças Estelares", {
    cl: 11, cat: "starfighter", type: "Caça estelar (bombardeiro)", size: "gargantuan", ab: [42, 24, 16], armor: 7,
    def: [19, 26], hp: 120, dr: 10, sr: 20, dt: 46, speed: [16, 6], maxv: "1.500 km/h", bab: 2, crew: "skilled", sk: SK(8, 6, 6, 8, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "110 kg", cons: "1 semana", payload: "10 torpedos de prótons", hyper: "×1, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "4×4 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Double Medium Laser Cannon", t: "laser", st: "pilot", atk: 7, dmg: "5d10", x: 2, auto: true },
      { n: "Proton Torpedoes", t: "missile", st: "pilot", atk: 7, dmg: "9d10", x: 2, area: "Splash 4", ammo: 10 }
    ],
    notes: notes({ Descrição: "bombardeiro derivado do Predator, para ataques a posições em solo" })
  }),
  v("Nune-class Imperial Shuttle", "Transportes", {
    cl: 13, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [46, 16, 16], armor: 13,
    def: [16, 28], hp: 150, dr: 15, sr: 30, dt: 78, speed: [12, 4], maxv: "900 km/h", bab: 2, crew: "skilled", sk: SK(-1, 6, 6, -1, 6),
    crewText: "8 (skilled)", passengers: "35", cargo: "250 toneladas", cons: "3 meses", hyper: "×1 (reserva ×10), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Medium Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "4d10", x: 2 },
      { n: "Medium Laser Cannon Battery", t: "laser", st: "gunner", atk: 9, dmg: "4d10", x: 2, auto: true, special: "3 artilheiros" },
      { n: "Double Heavy Laser Cannon", t: "laser", st: "copilot", atk: 5, dmg: "5d10", x: 2, auto: true }
    ],
    notes: notes({ Descrição: "lançadeira modular padrão da Marinha Imperial, herdeira da Lambda" })
  }),
  v("Sigma-class Long-Range Shuttle", "Transportes", {
    cl: 12, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [43, 18, 16], armor: 12,
    def: [16, 26], hp: 130, dr: 15, sr: 45, dt: 76, speed: [12, 4], maxv: "950 km/h", bab: 2, crew: "skilled", sk: SK(0, 6, 6, 0, 6),
    crewText: "1 (skilled)", passengers: "10", cargo: "200 toneladas", cons: "3 meses", hyper: "×1 (reserva ×8), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Double Heavy Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "6d10", x: 2, auto: true }],
    notes: notes({ "Variante Imperial Knight": "carga 30 toneladas, consumíveis 3 meses, transporta 3 Predator", Descrição: "lançadeira de longo alcance quase iate, usada por oficiais e pelos Imperial Knights" })
  }),
  v("KDY Ardent-class Fast Frigate", "Naves Capitais", {
    cl: 19, cat: "capital", type: "Nave capital", size: "colossalFrigate", ab: [66, 18, 20], armor: 14,
    def: [18, 38], hp: 1200, dr: 15, sr: 160, dt: 138, speed: [0, 4], bab: 2, crew: "skilled", sk: SK(0, 6, 6, 0, 6),
    crewText: "1.400", passengers: "200 (tropas)", cargo: "5.000 toneladas", cons: "1 ano", craft: "12 Predator", hyper: "×1 (reserva ×12), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Heavy Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 15, dmg: "7d10", x: 5, count: 5, special: "5 artilheiros; −5 contra alvos menores que Colossal" },
      { n: "Medium Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 15, dmg: "5d10", x: 5, count: 3, special: "5 artilheiros; −5 contra alvos menores que Colossal" },
      { n: "Point-Defense Medium Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 11, dmg: "4d10", x: 2, auto: true, count: 5, special: "3 artilheiros" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 9, dmg: "0", x: 1, grp: 66, count: 2, special: "2 artilheiros; −11 contra alvos menores que Colossal" }
    ],
    notes: notes({ "Tiro tático": "ação padrão, abre mão dos ataques: naves inimigas em quadrados adjacentes sofrem −1 nos ataques e −1 em todas as Defesas", Descrição: "fragata rápida que rompe as linhas de piquete inimigas" })
  }),
  v("Imperious-class Star Destroyer", "Naves Capitais", {
    cl: 29, cat: "capital", type: "Nave capital", size: "colossalCruiser", ab: [107, 14, 24], armor: 15,
    def: [17, 58], hp: 2500, dr: 20, sr: 140, dt: 258, speed: [0, 3], bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "6.700 (skilled)", passengers: "3.000 (tropas)", cargo: "13.000 toneladas", cons: "6 meses", craft: "48 Predator, 12 Neutralizer, 6 shuttles Nune", payload: "200 torpedos de prótons, 50 minas gravitacionais", hyper: "×0,75, navicomputador",
    avail: "Militar", cost: "não está à venda", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Heavy Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 17, dmg: "12d10", x: 5, count: 5, special: "5 artilheiros; −3 contra alvos menores que Colossal" },
      { n: "Medium Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 17, dmg: "8d10", x: 5, count: 5, special: "5 artilheiros; −3 contra alvos menores que Colossal" },
      { n: "Heavy Ion Cannon Battery", t: "ion", st: "gunner", atk: 17, dmg: "6d10", x: 5, ion: true, count: 4, special: "5 artilheiros; −3 contra alvos menores que Colossal" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 17, dmg: "0", x: 1, grp: 70, count: 3, special: "5 artilheiros; −3 contra alvos menores que Colossal" },
      { n: "Proton Torpedo Battery", t: "missile", st: "gunner", atk: 17, dmg: "10d10", x: 5, area: "Splash 4", ammo: 200, count: 5, special: "5 artilheiros; −3 contra alvos menores que Colossal" },
      { n: "Gravity Mine", t: "tractor", st: "gunner", atk: 0, dmg: "0", x: 1, ammo: 50, special: "mina gravitacional (ver notas)" }
    ],
    notes: notes({ "Escudos regenerativos": "ao recarregar escudos, recupera 10 pontos de SR", "Tiro tático": "ação padrão, abre mão dos ataques: 1/turno, quando uma nave aliada a até 2 quadrados acerta um ataque de arma de nave, ganha 20 PV bônus", "Minas gravitacionais": "ação padrão: lança uma mina num quadrado adjacente; quando uma nave entra nele ou num adjacente, cria uma sombra de massa 3×3 que tira naves do hiperespaço e impede o salto (Reflexos 12, 20 PV, Limiar 10). A versão magnética (agarrar +10 contra a Reflexos) gruda na nave que a ativou. Lançador 5.000 cr (2 pontos de instalação); mina 1.000 cr; magnética 4.000 cr", Descrição: "Star Destroyer de nova geração construído à força pelos mon calamari; o protótipo Imperious foi roubado pela Aliança e virou o Alliance" })
  }),  /* ---------------- Cap. 11: Orla ---------------- */
  v("Crimson Axe", "Naves Capitais", {
    cl: 17, cat: "capital", type: "Nave capital (pirata)", size: "colossalFrigate", ab: [60, 16, 14], armor: 11,
    def: [14, 35], hp: 790, dr: 15, sr: 100, dt: 135, speed: [0, 3], bab: 5, crew: "expert", sk: SK(1, 8, 8, 1, 8),
    crewText: "550 (expert)", passengers: "150 (prisioneiros)", cargo: "3.000 toneladas", cons: "1 ano", craft: "2 shuttles, 1 cargueiro leve, 12 caças", hyper: "×2 (reserva ×12), navicomputador",
    avail: "Militar", cost: "não está à venda", space: "1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 13, dmg: "4d10", x: 5, special: "4 artilheiros; −7 contra alvos menores que Colossal" },
      { n: "Point-Defense Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 13, dmg: "2d10", x: 2, auto: true, count: 2, special: "4 artilheiros" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 7, dmg: "0", x: 1, grp: 50, special: "−13 contra alvos menores que Colossal" }
    ],
    notes: notes({ "Em solo": "pousada e imóvel em Socorro: Reflexos 11 (desprevenido 9) e Iniciativa −2", Descrição: "nave pirata de Rav em forma de lâmina de machado, hoje encalhada no deserto de Killee" })
  }),
  v("The Wheel", "Naves Capitais", {
    cl: 19, cat: "station", type: "Estação espacial", size: "colossalStation", ab: [136, 0, 20], armor: 15,
    def: [10, 73], hp: 2900, dr: 20, sr: 250, dt: 573, speed: [0, 0], bab: 2, crew: "skilled", sk: SK(-9, 6, 6, -9, 6),
    crewText: "10.000 (skilled)", passengers: "15.000", cargo: "150.000 toneladas", cons: "5 anos", craft: "48 caças, várias naves de apoio e visitantes",
    avail: "Única", cost: "não está à venda", space: "2×2 (escala de nave)", cover: "Total",
    w: [
      { n: "Turbolaser Battery", t: "turbolaser", st: "gunner", atk: 17, dmg: "8d10", x: 5, count: 10, special: "6 artilheiros; −3 contra alvos menores que Colossal" },
      { n: "Point-Defense Laser Cannon Battery", t: "pointDefense", st: "gunner", atk: 15, dmg: "3d10", x: 2, auto: true, count: 8, special: "5 artilheiros" },
      { n: "Ion Cannon Battery", t: "ion", st: "gunner", atk: 17, dmg: "5d10", x: 5, ion: true, count: 10, special: "6 artilheiros; −3 contra alvos menores que Colossal" },
      { n: "Tractor Beam Battery", t: "tractor", st: "gunner", atk: 13, dmg: "0", x: 1, grp: 85, count: 10, special: "4 artilheiros; −7 contra alvos menores que Colossal" }
    ],
    notes: notes({ Descrição: "estação-cassino neutra em forma de anel no sistema Besh Gorgon, administrada por Pol Temm" })
  }),  v("KDY A519 Invader Close Support Starfighter", "Caças Estelares", {
    cl: 8, cat: "starfighter", type: "Caça estelar", size: "huge", ab: [36, 18, 14], armor: 3,
    def: [15, 23], hp: 80, dr: 10, sr: 20, dt: 33, speed: [16, 6], maxv: "1.450 km/h", bab: 2, crew: "skilled", sk: SK(8, 6, 6, 8, 6),
    crewText: "1 (skilled)", passengers: "nenhum", cargo: "75 kg", cons: "6 dias", hyper: "×2, navicomputador limitado (2 saltos)",
    avail: "Licenciado", cost: "125.000 (70.000 usado)", space: "3×3 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Twin Double Laser Cannons", t: "laser", st: "pilot", atk: 4, dmg: "5d10", x: 2, auto: true, special: "Burst Fire a queima-roupa ou curta distância: −1 autofire, 7d10×2 (qualquer piloto pode usar; quem já tem o feat sofre só −2)" }],
    notes: notes({ Descrição: "caça de apoio aproximado da KDY, robusto mas desajeitado em dogfights; comum em frotas piratas e do Black Sun" })
  }),
  v("CEC Nemesis-class Patrol Ship", "Transportes", {
    cl: 6, cat: "transport", type: "Transporte espacial", size: "colossal", ab: [46, 14, 16], armor: 13,
    def: [15, 28], hp: 150, dr: 15, sr: 30, dt: 78, speed: [12, 3], maxv: "830 km/h", bab: 2, crew: "skilled", sk: SK(-2, 6, 6, -2, 6),
    crewText: "4 (skilled)", passengers: "10", cargo: "5 toneladas", cons: "6 meses", craft: "6 speeder bikes", hyper: "×2, navicomputador",
    avail: "Licenciado", cost: "180.000 (95.000 usado)", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Fire-Linked Laser Cannons", t: "laser", st: "pilot", atk: 7, dmg: "6d10", x: 2, auto: true, special: "fire-link" },
      { n: "Laser Cannons", t: "laser", st: "gunner", atk: 5, dmg: "5d10", x: 2, auto: true, count: 4, special: "piloto ou artilheiros separados" }
    ],
    notes: notes({ Descrição: "patrulheiro armado de mundos remotos, muito usado pela polícia e pelo Black Sun" })
  }),
  v("Grinning Liar (Modified YX-1980)", "Transportes", {
    cl: 8, cat: "transport", type: "Transporte espacial (tratado como caça Gargantuesco)", size: "colossal", ab: [46, 20, 16], armor: 15,
    def: [20, 28], hp: 180, dr: 15, sr: 40, dt: 88, speed: [12, 3], maxv: "950 km/h", bab: 6, crew: "expert", sk: SK(2, 11, 10, 7, 9),
    crewText: "2 (únicos: Chak e Kee)", passengers: "6", cargo: "90 toneladas", cons: "2 meses", hyper: "×1 (reserva ×10), navicomputador",
    avail: "Única", cost: "não está à venda", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [{ n: "Medium Laser Cannons", t: "laser", st: "copilot", atk: 5, dmg: "6d10+1", x: 2 }],
    notes: notes({ "Tamanho efetivo": "conta como caça Gargantuesco para armas de naves capitais, dogfights e manobras", Descrição: "YX-1980 reforçado dos contrabandistas Chak e Kee" })
  }),
  v("Mynock (Modified Helot-class)", "Transportes", {
    cl: 9, cat: "transport", type: "Transporte espacial (tratado como caça Gargantuesco)", size: "colossal", ab: [50, 12, 14], armor: 16,
    def: [17, 30], hp: 200, dr: 15, sr: 50, dt: 80, speed: [12, 3], maxv: "850 km/h", bab: 7, crew: "expert", sk: SK(4, 16, 9, 2, 11),
    crewText: "3 (únicos: Cade, Deliah e Jariah)", passengers: "6", cargo: "70 toneladas", cons: "3 meses", hyper: "×0,5 (reserva ×8), navicomputador",
    avail: "Única", cost: "não está à venda", space: "12×12 ou 1 quadrado (escala de nave)", cover: "Total",
    w: [
      { n: "Medium Laser Cannons", t: "laser", st: "pilot", atk: 9, dmg: "5d10+5", x: 2, auto: true, special: "fire-link" },
      { n: "Heavy Laser Cannons", t: "laser", st: "gunner", atk: 8, dmg: "6d10+4", x: 2, auto: true, special: "fire-link" },
      { n: "Quad Laser Cannons", t: "laser", st: "gunner", atk: 8, dmg: "6d10+4", x: 2, auto: true }
    ],
    notes: notes({ "Tamanho efetivo": "conta como caça Gargantuesco para armas de naves capitais, dogfights e manobras", Descrição: "Helot reconstruído mil vezes por Bantha Rawk e Deliah Blue, nave de Cade Skywalker" })
  })
];
