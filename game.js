(() => {
  "use strict";

  // ===== ROSTER DATA =====
  const ROSTER = {
    jotaro: {
      id: "jotaro",
      name: "JOTARO",
      standName: "STAR PLATINUM",
      cry: "ORA!",
      barrageCry: "ORA ORA ORA!",
      ultName: "STAR PLATINUM: THE WORLD!",
      winQuote: "Yare yare daze... Star Platinum was too fast.",
      icon: "⭐",
      bodyColor: "#1e1b4b",
      accentColor: "#facc15",
      skinColor: "#f3c6a5",
      hairColor: "#111827",
      standPrimary: "#a855f7",
      standSecondary: "#22d3ee",
      speed: 315,
      power: 1.05,
      skill1Label: "STAR FINGER",
      skill2Label: "ORA BARGE",
      heavyDesc: "Star Finger / Barge",
      specialDesc: "ORA Barrage",
      ultDesc: "Time Stop (3.2s)",
      traitName: "TIME FOCUS",
      traitDesc: "Stand fills 25% faster",
      specialType: "barrage",
      ultType: "timestop",
    },
    dio: {
      id: "dio",
      name: "DIO",
      standName: "THE WORLD",
      cry: "MUDA!",
      barrageCry: "MUDA MUDA MUDA!",
      ultName: "ZA WARUDO! ROAD ROLLER!",
      winQuote: "WRYYYYY!! None can defy THE WORLD!",
      icon: "⏱️",
      bodyColor: "#eab308",
      accentColor: "#16a34a",
      skinColor: "#fde2c4",
      hairColor: "#fde047",
      standPrimary: "#facc15",
      standSecondary: "#38bdf8",
      speed: 310,
      power: 1.1,
      skill1Label: "EYE LASER",
      skill2Label: "TELEPORT",
      heavyDesc: "Teleport / Drain / Laser",
      specialDesc: "Knife Volley",
      ultDesc: "Time Stop + Road Roller",
      traitName: "VAMPIRIC DRAIN",
      traitDesc: "Unblocked hits heal 15% of damage dealt",
      specialType: "knives",
      ultType: "roadroller",
    },
    josuke: {
      id: "josuke",
      name: "JOSUKE",
      standName: "CRAZY DIAMOND",
      cry: "DORA!",
      barrageCry: "DORA RA RA RA!",
      ultName: "CRAZY RESTORATION!",
      winQuote: "Gureto daze! Don't ever insult my hair.",
      icon: "💎",
      bodyColor: "#1e3a8a",
      accentColor: "#f472b6",
      skinColor: "#f5cba7",
      hairColor: "#1e1b4b",
      standPrimary: "#f472b6",
      standSecondary: "#38bdf8",
      speed: 330,
      power: 1.0,
      skill1Label: "BEARING",
      skill2Label: "ROCK WALL",
      heavyDesc: "Bearing / Rock Pillar",
      specialDesc: "DORA Dash Rush",
      ultDesc: "Heal + Diamond Blast",
      specialType: "dashbarrage",
      ultType: "healblast",
    },
    giorno: {
      id: "giorno",
      name: "GIORNO",
      standName: "GOLD EXPERIENCE",
      cry: "MUDA!",
      barrageCry: "MUDA MUDA!",
      ultName: "GOLD EXPERIENCE REQUIEM: RETURN TO ZERO!",
      winQuote: "I, Giorno Giovanna, have a dream.",
      icon: "🐞",
      bodyColor: "#be185d",
      accentColor: "#facc15",
      skinColor: "#f6d2b5",
      hairColor: "#fde047",
      standPrimary: "#facc15",
      standSecondary: "#fb7185",
      speed: 345,
      power: 0.98,
      skill1Label: "REFLECTOR",
      skill2Label: "VINE PULL",
      heavyDesc: "Reflect Counter / Vine Pull",
      specialDesc: "Golden Life Surge",
      ultDesc: "Awaken GER: Infinite Rewind Echoes + Pebble Beam + 1-Hit Zero Nullify",
      traitName: "GOLDEN LIFE",
      traitDesc: "Life Surge hit restores HP",
      specialType: "lifesurge",
      ultType: "requiem",
    },
    kira: {
      id: "kira",
      name: "KIRA",
      standName: "KILLER QUEEN",
      cry: "CLICK!",
      barrageCry: "SHIBOBO!!",
      ultName: "KILLER QUEEN: BITES THE DUST!",
      winQuote: "I just want to live a quiet life...",
      icon: "💣",
      bodyColor: "#581c87",
      accentColor: "#4ade80",
      skinColor: "#f5d0b5",
      hairColor: "#fde047",
      standPrimary: "#f472b6",
      standSecondary: "#facc15",
      speed: 315,
      power: 1.06,
      skill1Label: "BOMB COIN",
      skill2Label: "AIR BUBBLE",
      heavyDesc: "Remote Bomb / Air Bubble",
      specialDesc: "Sheer Heart Attack",
      ultDesc: "Bites The Dust Bomb",
      traitName: "BITES THE DUST",
      traitDesc: "Bomb projectiles +20% damage",
      specialType: "sha",
      ultType: "bites",
    },
    polnareff: {
      id: "polnareff",
      name: "POLNAREFF",
      standName: "SILVER CHARIOT",
      cry: "HORA!",
      barrageCry: "HORA HORA HORA!",
      ultName: "CHARIOT REQUIEM: SHADOW OF THE SOUL!",
      winQuote: "Bravo! Oh, bravo! None can steal the Arrow from Chariot Requiem!",
      icon: "⚔️",
      bodyColor: "#1f2937",
      accentColor: "#e2e8f0",
      skinColor: "#f4c9a8",
      hairColor: "#e2e8f0",
      standPrimary: "#cbd5e1",
      standSecondary: "#38bdf8",
      speed: 368,
      power: 0.95,
      skill1Label: "SWORD SHOT",
      skill2Label: "FLASH DASH",
      heavyDesc: "Sword Shot / Flash Pierce",
      specialDesc: "Rapier Flurry (Long)",
      ultDesc: "Chariot Requiem (Soul Trap)",
      traitName: "RAPIER TEMPO",
      traitDesc: "Skill cooldowns 30% faster",
      specialType: "rapier",
      ultType: "chariot_requiem",
    },
    diavolo: {
      id: "diavolo",
      name: "DIAVOLO",
      standName: "KING CRIMSON",
      cry: "ERASED!",
      barrageCry: "KING CRIMSON!!",
      ultName: "KING CRIMSON: ERASED REALITY!",
      winQuote: "Only the result remains in this world!",
      icon: "👑",
      bodyColor: "#450a0a",
      accentColor: "#ec4899",
      skinColor: "#f3c7a8",
      hairColor: "#f472b6",
      standPrimary: "#dc2626",
      standSecondary: "#f8fafc",
      speed: 335,
      power: 1.12,
      skill1Label: "EPITAPH",
      skill2Label: "CHOP LUNGE",
      heavyDesc: "Epitaph Counter / Chop",
      specialDesc: "Time Erase Phase",
      ultDesc: "Crimson Reality Donut",
      traitName: "EPITAPH SLIP",
      traitDesc: "Foes in hitstun take +20% damage",
      specialType: "timeerase",
      ultType: "crimson_donut",
    },
    joseph: {
      id: "joseph",
      name: "JOSEPH",
      standName: "HERMIT PURPLE",
      cry: "OVERDRIVE!",
      barrageCry: "SUNLIGHT OVERDRIVE!",
      ultName: "HERMIT HAMON OVERDRIVE!",
      winQuote: "Your next line is: 'How did he beat me?!'",
      icon: "🤠",
      bodyColor: "#78350f",
      accentColor: "#a855f7",
      skinColor: "#f0c29e",
      hairColor: "#d6d3d1",
      standPrimary: "#9333ea",
      standSecondary: "#facc15",
      speed: 328,
      power: 1.0,
      skill1Label: "CLACKERS",
      skill2Label: "HERMIT VINE",
      heavyDesc: "Boomerang Clacker / Vine",
      specialDesc: "Hamon Overdrive Rush",
      ultDesc: "Hermit Lightning Web",
      specialType: "hamonrush",
      ultType: "hermit_overdrive",
    },
    avdol: {
      id: "avdol",
      name: "AVDOL",
      standName: "MAGICIAN'S RED",
      cry: "BURN!",
      barrageCry: "CROSSFIRE HURRICANE!",
      ultName: "MAGICIAN'S RED: HELLFIRE ANKH!",
      winQuote: "Tsk, tsk... YES, I AM!",
      icon: "🔥",
      bodyColor: "#991b1b",
      accentColor: "#facc15",
      skinColor: "#8d5524",
      hairColor: "#1c1917",
      standPrimary: "#f97316",
      standSecondary: "#facc15",
      speed: 315,
      power: 1.1,
      skill1Label: "CROSSFIRE",
      skill2Label: "RED BIND",
      heavyDesc: "Crossfire Fireball / Red Bind",
      specialDesc: "Crossfire Hurricane Special",
      ultDesc: "Hellfire Ankh Inferno",
      traitName: "HELLFIRE GUARD",
      traitDesc: "Blocked chip damage halved",
      specialType: "crossfire_special",
      ultType: "hellfire_ult",
    },
    kakyoin: {
      id: "kakyoin",
      name: "KAKYOIN",
      standName: "HIEROPHANT GREEN",
      cry: "SPLASH!",
      barrageCry: "EMERALD SPLASH!!",
      ultName: "20-METER EMERALD SPLASH!!",
      winQuote: "No one can just deflect the Emerald Splash!",
      icon: "💚",
      bodyColor: "#14532d",
      accentColor: "#4ade80",
      skinColor: "#f5d0b5",
      hairColor: "#dc2626",
      standPrimary: "#22c55e",
      standSecondary: "#86efac",
      speed: 335,
      power: 1.0,
      skill1Label: "EMERALD",
      skill2Label: "20M WEB",
      heavyDesc: "Emerald Splash / 20m Web",
      specialDesc: "Emerald Machine Gun",
      ultDesc: "20-Meter Radius Splash",
      traitName: "20M CONTROL",
      traitDesc: "Stand recharges faster at range",
      specialType: "emerald_special",
      ultType: "emerald_20m",
    },
    pucci: {
      id: "pucci",
      name: "PUCCI",
      standName: "WHITESNAKE",
      cry: "DISC!",
      barrageCry: "C-MOON!!",
      ultName: "MADE IN HEAVEN: UNIVERSE RESET!",
      winQuote: "Do you believe in gravity? Heaven has arrived.",
      icon: "✝️",
      bodyColor: "#111827",
      accentColor: "#facc15",
      skinColor: "#7c4a2d",
      hairColor: "#f8fafc",
      standPrimary: "#e2e8f0",
      standSecondary: "#a855f7",
      speed: 350,
      power: 1.04,
      skill1Label: "DISC STEAL",
      skill2Label: "ACID MIST",
      heavyDesc: "Stand Disc Steal / Acid Mist",
      specialDesc: "C-MOON Gravity Inversion",
      ultDesc: "Made in Heaven (Time Accel)",
      specialType: "cmoon_special",
      ultType: "made_in_heaven",
    },
    jolyne: {
      id: "jolyne",
      name: "JOLYNE",
      standName: "STONE FREE",
      cry: "ORA!",
      barrageCry: "ORA ORA ORAAA!",
      ultName: "STONE FREE: MÖBIUS BARRAGE!",
      winQuote: "Yare yare dawa... Stone Free breaks every cage!",
      icon: "🦋",
      bodyColor: "#1e293b",
      accentColor: "#22d3ee",
      skinColor: "#f3c7a8",
      hairColor: "#84cc16",
      standPrimary: "#22d3ee",
      standSecondary: "#4ade80",
      speed: 350,
      power: 1.02,
      skill1Label: "STRING WHIP",
      skill2Label: "STRING SLING",
      heavyDesc: "String Whip Pull / Sling Dive",
      specialDesc: "Stone Free ORA Barrage",
      ultDesc: "Möbius Heal + 1000-Throw ORA",
      specialType: "barrage",
      ultType: "mobius_ult",
    },
    petshop: {
      id: "petshop",
      name: "PET SHOP",
      standName: "HORUS",
      cry: "SCREECH!",
      barrageCry: "HORUS GLACIER!!",
      ultName: "HORUS: ABSOLUTE ZERO GLACIER!",
      winQuote: "The winged guardian of DIO's mansion leaves nothing unfrozen.",
      icon: "🦅",
      bodyColor: "#1e3a5f",
      accentColor: "#38bdf8",
      skinColor: "#e2e8f0",
      hairColor: "#0f172a",
      standPrimary: "#38bdf8",
      standSecondary: "#e0f2fe",
      speed: 372,
      power: 1.0,
      skill1Label: "ICICLE",
      skill2Label: "ICE DIVE",
      heavyDesc: "Freezing Icicle / Talon Dive",
      specialDesc: "5-Icicle Glacier Fan",
      ultDesc: "Absolute Zero Glacier",
      specialType: "ice_fan",
      ultType: "glacier_ult",
    },
    mariah: {
      id: "mariah",
      name: "MARIAH",
      standName: "BASTET",
      cry: "ZAP!",
      barrageCry: "MAGNETIC STORM!!",
      ultName: "BASTET: STEEL AVALANCHE!",
      winQuote: "Too attractive to resist—literally! Bastet crushes you!",
      icon: "🧲",
      bodyColor: "#9f1239",
      accentColor: "#f8fafc",
      skinColor: "#f3c7a8",
      hairColor: "#e2e8f0",
      standPrimary: "#ec4899",
      standSecondary: "#38bdf8",
      speed: 325,
      power: 1.02,
      skill1Label: "OUTLET TRAP",
      skill2Label: "SCRAP STORM",
      heavyDesc: "Bastet Outlet / Metal Bolts",
      specialDesc: "Magnetic Vortex Pull",
      ultDesc: "Crushing Steel Avalanche",
      specialType: "magnet_pull",
      ultType: "steel_avalanche",
    },
    anubis: {
      id: "anubis",
      name: "ANUBIS",
      standName: "ANUBIS",
      cry: "SLASH!",
      barrageCry: "I REMEMBERED IT!!",
      ultName: "ANUBIS: GOD OF DEATH SEVERANCE!",
      winQuote: "Once I see your move, you can never beat the cursed blade Anubis!",
      icon: "🗡️",
      bodyColor: "#3b0764",
      accentColor: "#facc15",
      skinColor: "#8d5524",
      hairColor: "#111827",
      standPrimary: "#a855f7",
      standSecondary: "#ef4444",
      speed: 362,
      power: 1.04,
      skill1Label: "PHASE SLASH",
      skill2Label: "IAI COUNTER",
      heavyDesc: "Guard-Break Phase / Counter",
      specialDesc: "7-Hit Cursed Katana Rush",
      ultDesc: "God of Death Severance",
      specialType: "rapier",
      ultType: "anubis_ult",
    },
    steelydan: {
      id: "steelydan",
      name: "STEELY DAN",
      standName: "LOVERS",
      cry: "PAIN!",
      barrageCry: "FEEL MY PAIN!!",
      ultName: "LOVERS: TENFOLD PAIN LINK!",
      winQuote: "Heh! Hit me all you want—Lovers makes you suffer ten times worse!",
      icon: "🧠",
      bodyColor: "#a16207",
      accentColor: "#ec4899",
      skinColor: "#f3c7a8",
      hairColor: "#4c1d95",
      standPrimary: "#ec4899",
      standSecondary: "#facc15",
      speed: 322,
      power: 0.96,
      skill1Label: "LOVERS LINK",
      skill2Label: "CHEAP SHOT",
      heavyDesc: "Pain-Link Parasite / Steal",
      specialDesc: "Unblockable Flesh Spike",
      ultDesc: "Tenfold Pain Multiplier",
      specialType: "flesh_spike",
      ultType: "lovers_ult",
    },
    arabiafats: {
      id: "arabiafats",
      name: "ARABIA FATS",
      standName: "THE SUN",
      cry: "SCORCH!",
      barrageCry: "SOLAR FLARE!!",
      ultName: "THE SUN: DESERT SUPERNOVA!",
      winQuote: "Hahaha! Nobody survives 70 degrees under the blazing Sun!",
      icon: "☀️",
      bodyColor: "#9a3412",
      accentColor: "#fef08a",
      skinColor: "#b47b56",
      hairColor: "#f8fafc",
      standPrimary: "#f97316",
      standSecondary: "#fef08a",
      speed: 295,
      power: 1.14,
      skill1Label: "SOLAR RAY",
      skill2Label: "HEAT WAVE",
      heavyDesc: "Solar Laser / Thermal Pillar",
      specialDesc: "5-Ray Solar Volley",
      ultDesc: "Desert Supernova Blast",
      specialType: "solar_volley",
      ultType: "sun_supernova",
    },
    iggy: {
      id: "iggy",
      name: "IGGY",
      standName: "THE FOOL",
      cry: "GRRR!",
      barrageCry: "THE FOOL: SANDSTORM!!",
      ultName: "THE FOOL: DESERT CYCLONE!",
      winQuote: "Give me coffee-flavored gum and leave me alone!",
      icon: "🐾",
      bodyColor: "#1f2937",
      accentColor: "#eab308",
      skinColor: "#f8fafc",
      hairColor: "#111827",
      standPrimary: "#eab308",
      standSecondary: "#f8fafc",
      speed: 375,
      power: 0.98,
      skill1Label: "SAND CLAW",
      skill2Label: "SAND DOME",
      heavyDesc: "Sand Guard-Break / Dome Counter",
      specialDesc: "Sandstorm Cyclone Dash",
      ultDesc: "Desert Cyclone Blast",
      specialType: "dashbarrage",
      ultType: "sand_ult",
    },
    holhorse: {
      id: "holhorse",
      name: "HOL HORSE",
      standName: "EMPEROR",
      cry: "BANG!",
      barrageCry: "EMPEROR CURVE!!",
      ultName: "EMPEROR: HANGED MAN CROSSFIRE!",
      winQuote: "Better to be number two than number one—and still standing!",
      icon: "🤠",
      bodyColor: "#78350f",
      accentColor: "#facc15",
      skinColor: "#f3c7a8",
      hairColor: "#fde047",
      standPrimary: "#facc15",
      standSecondary: "#38bdf8",
      speed: 332,
      power: 1.0,
      skill1Label: "CURVE SHOT",
      skill2Label: "QUICK DRAW",
      heavyDesc: "Homing Bullet / 3-Shot Fan",
      specialDesc: "4-Bullet Homing Loop",
      ultDesc: "Hanged Man Crossfire",
      specialType: "emperor_loop",
      ultType: "emperor_ult",
    },
    grayfly: {
      id: "grayfly",
      name: "GRAY FLY",
      standName: "TOWER OF GRAY",
      cry: "STING!",
      barrageCry: "MASSACRE SWARM!!",
      ultName: "TOWER OF GRAY: MASSACRE FLIGHT!",
      winQuote: "Hehehe! Nobody can catch Tower of Gray!",
      icon: "🪲",
      bodyColor: "#3f2e21",
      accentColor: "#22c55e",
      skinColor: "#e2c4a8",
      hairColor: "#cbd5e1",
      standPrimary: "#22c55e",
      standSecondary: "#84cc16",
      speed: 385,
      power: 0.96,
      skill1Label: "STING DART",
      skill2Label: "TONGUE LASH",
      heavyDesc: "Guard-Break Sting / Drain Lash",
      specialDesc: "7-Hit Supersonic Swarm",
      ultDesc: "Massacre Flight Slash",
      specialType: "rapier",
      ultType: "anubis_ult",
    },
    rohan: {
      id: "rohan",
      name: "ROHAN",
      standName: "HEAVEN'S DOOR",
      cry: "WRITTEN!",
      barrageCry: "HEAVEN'S DOOR!!",
      ultName: "HEAVEN'S DOOR: SAFETY LOCK!",
      winQuote: "Daga kotowaru! I refuse to lose to anyone!",
      icon: "📖",
      bodyColor: "#14532d",
      accentColor: "#f8fafc",
      skinColor: "#f5d0b5",
      hairColor: "#22c55e",
      standPrimary: "#4ade80",
      standSecondary: "#fef08a",
      speed: 335,
      power: 1.0,
      skill1Label: "OPEN PAGE",
      skill2Label: "I REFUSE!",
      heavyDesc: "Book Page Drain / Refuse Counter",
      specialDesc: "Command: Fly Back 70km/h!",
      ultDesc: "Safety Lock Ink Nova",
      specialType: "rohan_command",
      ultType: "rohan_ult",
    },
    okuyasu: {
      id: "okuyasu",
      name: "OKUYASU",
      standName: "THE HAND",
      cry: "ZA HANDO!",
      barrageCry: "OI JOSUKE!!",
      ultName: "THE HAND: TOTAL SPACE ERASURE!",
      winQuote: "Ain't that wacky?! The Hand scraped you right away!",
      icon: "✋",
      bodyColor: "#1e3a8a",
      accentColor: "#38bdf8",
      skinColor: "#f3c7a8",
      hairColor: "#111827",
      standPrimary: "#38bdf8",
      standSecondary: "#facc15",
      speed: 318,
      power: 1.16,
      skill1Label: "SCRAPE PULL",
      skill2Label: "SPACE SWIPE",
      heavyDesc: "Space Teleport Pull / Heavy Swipe",
      specialDesc: "Blink-In Spatial Rush",
      ultDesc: "Total Space Erasure",
      specialType: "hand_blink",
      ultType: "hand_ult",
    },
    keicho: {
      id: "keicho",
      name: "KEICHO",
      standName: "BAD COMPANY",
      cry: "FIRE!",
      barrageCry: "ALL-OUT FIRE!!",
      ultName: "BAD COMPANY: FULL BATTALION!",
      winQuote: "Discipline and firepower win every battle—Bad Company, dismiss!",
      icon: "🪖",
      bodyColor: "#1e293b",
      accentColor: "#22c55e",
      skinColor: "#f3c7a8",
      hairColor: "#fde047",
      standPrimary: "#22c55e",
      standSecondary: "#f97316",
      speed: 312,
      power: 1.02,
      skill1Label: "TINY SQUAD",
      skill2Label: "LANDMINES",
      heavyDesc: "4-Shot Squad / Army Landmines",
      specialDesc: "Apache Missile Strike",
      ultDesc: "Full Battalion Artillery",
      specialType: "apache_strike",
      ultType: "keicho_ult",
    },
    trish: {
      id: "trish",
      name: "TRISH",
      standName: "SPICE GIRL",
      cry: "WANNABEE!",
      barrageCry: "WANNABEEEEE!!",
      ultName: "SPICE GIRL: ELASTIC OVERDRIVE!",
      winQuote: "Wannabeee! Nothing can crush what bends like rubber!",
      icon: "🌸",
      bodyColor: "#9d174d",
      accentColor: "#22d3ee",
      skinColor: "#f5d0b5",
      hairColor: "#f472b6",
      standPrimary: "#f472b6",
      standSecondary: "#22d3ee",
      speed: 358,
      power: 1.0,
      skill1Label: "BOUNCE SLAM",
      skill2Label: "SOFTEN",
      heavyDesc: "Elastic Bounce / Rubber Counter",
      specialDesc: "Wannabeee Punch Rush",
      ultDesc: "Elastic Overdrive Nova",
      specialType: "barrage",
      ultType: "trish_ult",
    },
    bucciarati: {
      id: "bucciarati",
      name: "BUCCIARATI",
      standName: "STICKY FINGERS",
      cry: "ARI!",
      barrageCry: "ARI ARI ARI!!",
      ultName: "STICKY FINGERS: ARRIVEDERCI!",
      winQuote: "Arrivederci. A leader's resolve never wavers!",
      icon: "🤐",
      bodyColor: "#f8fafc",
      accentColor: "#38bdf8",
      skinColor: "#f5d0b5",
      hairColor: "#0f172a",
      standPrimary: "#38bdf8",
      standSecondary: "#facc15",
      speed: 352,
      power: 1.04,
      skill1Label: "ZIPPER STEP",
      skill2Label: "ZIPPER ARM",
      heavyDesc: "Zipper Teleport / Arm Pull",
      specialDesc: "ARI ARI ARI Barrage",
      ultDesc: "Arrivederci Zipper Blast",
      specialType: "rapier",
      ultType: "zipper_ult",
    },
    mista: {
      id: "mista",
      name: "MISTA",
      standName: "SEX PISTOLS",
      cry: "PASS IT!",
      barrageCry: "SEX PISTOLS!!",
      ultName: "SEX PISTOLS: ALL SIX RICOCHET!",
      winQuote: "As long as it's not number four, Mista never misses!",
      icon: "🔫",
      bodyColor: "#1d4ed8",
      accentColor: "#f97316",
      skinColor: "#f3c7a8",
      hairColor: "#b91c1c",
      standPrimary: "#facc15",
      standSecondary: "#ef4444",
      speed: 342,
      power: 1.0,
      skill1Label: "PISTOL SHOT",
      skill2Label: "SIX-SHOOTER",
      heavyDesc: "Ricochet Bullet / 3-Shot Fan",
      specialDesc: "4-Bullet Ricochet Loop",
      ultDesc: "All Six Crossfire Beam",
      specialType: "emperor_loop",
      ultType: "emperor_ult",
    },
    narancia: {
      id: "narancia",
      name: "NARANCIA",
      standName: "AEROSMITH",
      cry: "VOLA!",
      barrageCry: "VOLA VOLA VOLA!!",
      ultName: "AEROSMITH: VOLARE VIA!",
      winQuote: "Vola vola vola... VOLARE VIA!",
      icon: "✈️",
      bodyColor: "#312e81",
      accentColor: "#f97316",
      skinColor: "#f3c7a8",
      hairColor: "#111827",
      standPrimary: "#f97316",
      standSecondary: "#22d3ee",
      speed: 355,
      power: 0.98,
      skill1Label: "VOLA GUN",
      skill2Label: "CO2 BOMB",
      heavyDesc: "Machine Gun / CO2 Bomb",
      specialDesc: "4-Missile Carpet Strike",
      ultDesc: "Volare Via Firestorm",
      specialType: "apache_strike",
      ultType: "keicho_ult",
    },
    abbacchio: {
      id: "abbacchio",
      name: "ABBACCHIO",
      standName: "MOODY BLUES",
      cry: "REPLAY!",
      barrageCry: "MOODY BLUES!!",
      ultName: "MOODY BLUES: INSTANT REPLAY!",
      winQuote: "I replayed your every move — Moody Blues saw it all.",
      icon: "🎵",
      bodyColor: "#4c1d95",
      accentColor: "#e9d5ff",
      skinColor: "#f3c7a8",
      hairColor: "#e5e5e5",
      standPrimary: "#c084fc",
      standSecondary: "#38bdf8",
      speed: 322,
      power: 1.02,
      skill1Label: "REPLAY PUNCH",
      skill2Label: "PAST MIRROR",
      heavyDesc: "Replay Rush / Past Echo",
      specialDesc: "Moody Blues Punch Barrage",
      ultDesc: "Instant Replay Blast",
      specialType: "barrage",
      ultType: "zipper_ult",
    },
    fugo: {
      id: "fugo",
      name: "FUGO",
      standName: "PURPLE HAZE",
      cry: "UBASHAA!",
      barrageCry: "PURPLE HAZE!!",
      ultName: "PURPLE HAZE: VIRUS OUTBREAK!",
      winQuote: "My virus is already inside you — Purple Haze wins again!",
      icon: "🧪",
      bodyColor: "#3b0764",
      accentColor: "#22c55e",
      skinColor: "#c68b59",
      hairColor: "#111827",
      standPrimary: "#a855f7",
      standSecondary: "#22c55e",
      speed: 338,
      power: 1.06,
      skill1Label: "VIRUS CAPSULE",
      skill2Label: "CAGE BREAK",
      heavyDesc: "Virus Capsule / Cage Smash",
      specialDesc: "3-Virus Capsule Volley",
      ultDesc: "Virus Drain Beam",
      specialType: "crossfire_special",
      ultType: "rohan_ult",
    },
    risotto: {
      id: "risotto",
      name: "RISOTTO",
      standName: "METALLICA",
      cry: "METALLICA!",
      barrageCry: "IRON NEEDLES!!",
      ultName: "METALLICA: BLOOD IRON STORM!",
      winQuote: "Your blood's iron is mine now. Metallica extracted your defeat!",
      icon: "🩸",
      bodyColor: "#111827",
      accentColor: "#ef4444",
      skinColor: "#e8c39e",
      hairColor: "#7f1d1d",
      standPrimary: "#94a3b8",
      standSecondary: "#ef4444",
      speed: 315,
      power: 1.1,
      skill1Label: "IRON NEEDLE",
      skill2Label: "SCALPEL FLASH",
      heavyDesc: "Iron Needle Stab / Scalpel Slash",
      specialDesc: "4-Iron Needle Volley",
      ultDesc: "Steel Avalanche Blast",
      specialType: "knives",
      ultType: "steel_avalanche",
    },
    prosciutto: {
      id: "prosciutto",
      name: "PROSCIUTTO",
      standName: "THE GRATEFUL DEAD",
      cry: "AGE INTO DUST!",
      barrageCry: "GRATEFUL DEAD!!",
      ultName: "THE GRATEFUL DEAD: AGING CURSE!",
      winQuote: "Feel it? Your body is aging by the second — dust to dust!",
      icon: "⏳",
      bodyColor: "#713f12",
      accentColor: "#ec4899",
      skinColor: "#f3c7a8",
      hairColor: "#451a03",
      standPrimary: "#eab308",
      standSecondary: "#ec4899",
      speed: 305,
      power: 1.08,
      skill1Label: "AGING DUST",
      skill2Label: "WRINKLE GRIP",
      heavyDesc: "Aging Touch / Wrinkle Slam",
      specialDesc: "Flesh Aging Spike",
      ultDesc: "Aging Sand Blast",
      specialType: "flesh_spike",
      ultType: "sand_ult",
    },
    ghiaccio: {
      id: "ghiaccio",
      name: "GHIACCIO",
      standName: "WHITE ALBUM",
      cry: "GENTLY WEEPS!",
      barrageCry: "WHITE ALBUM!!",
      ultName: "WHITE ALBUM: ABSOLUTE ZERO!",
      winQuote: "Gently weeps... nothing moves in absolute zero!",
      icon: "🧊",
      bodyColor: "#164e63",
      accentColor: "#ffffff",
      skinColor: "#f5d0b5",
      hairColor: "#0f172a",
      standPrimary: "#38bdf8",
      standSecondary: "#ffffff",
      speed: 348,
      power: 1.0,
      skill1Label: "ICE SKATE",
      skill2Label: "GLACIER FAN",
      heavyDesc: "Ice Skate Rush / Glacier Slice",
      specialDesc: "5-Icicle Glacier Fan",
      ultDesc: "Absolute Zero Glacier",
      specialType: "ice_fan",
      ultType: "glacier_ult",
    },
    cioccolata: {
      id: "cioccolata",
      name: "CIOCCOLATA",
      standName: "GREEN DAY",
      cry: "YOSHI YOSHI!",
      barrageCry: "GREEN DAY!!",
      ultName: "GREEN DAY: MOLD BLOOM!",
      winQuote: "Yoshi yoshi! My mold is blooming through your whole body!",
      icon: "🍄",
      bodyColor: "#14532d",
      accentColor: "#facc15",
      skinColor: "#d9a066",
      hairColor: "#111827",
      standPrimary: "#22c55e",
      standSecondary: "#facc15",
      speed: 318,
      power: 1.12,
      skill1Label: "MOLD SPORES",
      skill2Label: "ROT BLOOM",
      heavyDesc: "Mold Spore Burst / Rot Slam",
      specialDesc: "Creeping Mold Wave",
      ultDesc: "20-Meter Mold Splash",
      specialType: "sha",
      ultType: "emerald_20m",
    },
    koichi: {
      id: "koichi",
      name: "KOICHI",
      standName: "ECHOES ACT 3",
      cry: "3-FREEZE!",
      barrageCry: "ACT 3 FREEZE!!",
      ultName: "ECHOES ACT 3: MAXIMUM 3-FREEZE!",
      winQuote: "OK Master, let's kill da ho—BEEEETCH! 3-Freeze!",
      icon: "🔊",
      bodyColor: "#14532d",
      accentColor: "#4ade80",
      skinColor: "#f5d0b5",
      hairColor: "#e2e8f0",
      standPrimary: "#22c55e",
      standSecondary: "#facc15",
      speed: 332,
      power: 0.98,
      skill1Label: "3-FREEZE!",
      skill2Label: "SOUND WAVE",
      heavyDesc: "Heavy 3-Freeze / Boing Wave",
      specialDesc: "Act 3 Gravity Crush",
      ultDesc: "Maximum 3-Freeze Nova",
      specialType: "cmoon_special",
      ultType: "rohan_ult",
    },
    weather: {
      id: "weather",
      name: "WEATHER",
      standName: "WEATHER REPORT",
      cry: "STORM!",
      barrageCry: "HEAVY WEATHER!!",
      ultName: "HEAVY WEATHER: RAINBOW STORM!",
      winQuote: "The weather obeys my will alone.",
      icon: "⛈️",
      bodyColor: "#1e293b",
      accentColor: "#38bdf8",
      skinColor: "#f3c7a8",
      hairColor: "#f8fafc",
      standPrimary: "#38bdf8",
      standSecondary: "#facc15",
      speed: 326,
      power: 1.08,
      skill1Label: "LIGHTNING",
      skill2Label: "WIND GUST",
      heavyDesc: "Sky Lightning / Gale Blast",
      specialDesc: "5-Shard Storm Volley",
      ultDesc: "Heavy Weather Rainbow Nova",
      specialType: "ice_fan",
      ultType: "glacier_ult",
    },
    kars: {
      id: "kars",
      name: "KARS",
      standName: "LIGHT MODE",
      cry: "LIGHT MODE!",
      barrageCry: "BRILLIANT BLADE!!",
      ultName: "ULTIMATE LIFEFORM AWAKENS!",
      winQuote: "I have conquered the sun itself! Bow to the Ultimate Lifeform!",
      icon: "🦅",
      bodyColor: "#311042",
      accentColor: "#fef08a",
      skinColor: "#e2b898",
      hairColor: "#2e1065",
      standPrimary: "#fef08a",
      standSecondary: "#a855f7",
      speed: 350,
      power: 1.08,
      skill1Label: "LIGHT BLADE",
      skill2Label: "BLADE SPIN",
      heavyDesc: "Light Mode Blade / Blade Parry",
      specialDesc: "7-Hit Brilliant Blade Rush",
      ultDesc: "Ultimate Lifeform Transform!",
      specialType: "rapier",
      ultType: "kars_ult",
    },
    caesar: {
      id: "caesar",
      name: "CAESAR",
      standName: "BUBBLE HAMON",
      cry: "CUTTER!",
      barrageCry: "BUBBLE LAUNCHER!!",
      ultName: "CRIMSON BUBBLE: ZEPPELI'S PRIDE!",
      winQuote: "This is the last of my Hamon... feel the Zeppeli spirit!",
      icon: "🫧",
      bodyColor: "#14532d",
      accentColor: "#facc15",
      skinColor: "#f5d0b5",
      hairColor: "#fde047",
      standPrimary: "#facc15",
      standSecondary: "#38bdf8",
      speed: 344,
      power: 1.04,
      skill1Label: "BUBBLE CUT",
      skill2Label: "BUBBLE LENS",
      heavyDesc: "3 Bubble Cutters / Solar Beam",
      specialDesc: "5-Bubble Hamon Barrage",
      ultDesc: "Heal +12 HP + Crimson Beam",
      specialType: "emerald_special",
      ultType: "caesar_ult",
    },
    vanillaice: {
      id: "vanillaice",
      name: "VANILLA ICE",
      standName: "CREAM",
      cry: "ERASED!",
      barrageCry: "VOID BALL: CREAM!!",
      ultName: "CREAM: TOTAL VOID ERASURE!",
      winQuote: "All who oppose Lord DIO vanish into Cream's dark dimension!",
      icon: "🕳️",
      bodyColor: "#581c87",
      accentColor: "#ec4899",
      skinColor: "#e2c8d8",
      hairColor: "#d8b4fe",
      standPrimary: "#a855f7",
      standSecondary: "#ec4899",
      speed: 348,
      power: 1.14,
      skill1Label: "VOID BALL",
      skill2Label: "DARK DEVOUR",
      heavyDesc: "Invincible Void Dash / Devour",
      specialDesc: "Invisible Void Teleport",
      ultDesc: "Total Void Singularity",
      specialType: "timeerase",
      ultType: "void_ult",
    },
    ermes: {
      id: "ermes",
      name: "ERMES",
      standName: "KISS",
      cry: "SMACK!",
      barrageCry: "KISS: DOUBLE IMPACT!!",
      ultName: "KISS: MAXIMUM MERGE BLAST!",
      winQuote: "Revenge isn't pretty—Kiss doubles the pain when the sticker rips off!",
      icon: "💋",
      bodyColor: "#365314",
      accentColor: "#ec4899",
      skinColor: "#c68b59",
      hairColor: "#111827",
      standPrimary: "#ec4899",
      standSecondary: "#facc15",
      speed: 340,
      power: 1.08,
      skill1Label: "STICKER SLAM",
      skill2Label: "DOUBLE FIST",
      heavyDesc: "Double-Impact Smash / Rush",
      specialDesc: "6-Hit Sticker Duplication",
      ultDesc: "Maximum Merge Explosion",
      specialType: "barrage",
      ultType: "ermes_ult",
    },
    ff: {
      id: "ff",
      name: "FOO FIGHTERS",
      standName: "FOO FIGHTERS",
      cry: "PLANKTON SHOT!",
      barrageCry: "PLANKTON BARRAGE!!",
      ultName: "FOO FIGHTERS: PLANKTON REGENERATION!",
      winQuote: "I am made of plankton — I regenerate and I strike back!",
      icon: "🦠",
      bodyColor: "#064e3b",
      accentColor: "#6ee7b7",
      skinColor: "#a7f3d0",
      hairColor: "#065f46",
      standPrimary: "#10b981",
      standSecondary: "#6ee7b7",
      speed: 352,
      power: 0.97,
      skill1Label: "PLANKTON SHOT",
      skill2Label: "REGEN GEL",
      heavyDesc: "Plankton Shot / Gel Rush",
      specialDesc: "6-Plankton Volley",
      ultDesc: "Heal +22 HP + Plankton Blast",
      specialType: "emerald_special",
      ultType: "healblast",
    },
    anasui: {
      id: "anasui",
      name: "ANASUI",
      standName: "DIVER DOWN",
      cry: "DIVER DOWN!",
      barrageCry: "DIVER DOWN!!",
      ultName: "DIVER DOWN: STRUCTURE DIVE!",
      winQuote: "I dove inside your guard — Diver Down was already behind you!",
      icon: "🤿",
      bodyColor: "#831843",
      accentColor: "#f472b6",
      skinColor: "#f5d0b5",
      hairColor: "#f9a8d4",
      standPrimary: "#ec4899",
      standSecondary: "#f472b6",
      speed: 362,
      power: 1.04,
      skill1Label: "PHASE DIVE",
      skill2Label: "WALL PUNCH",
      heavyDesc: "Phase Strike / Structure Punch",
      specialDesc: "Diver Phase Blink",
      ultDesc: "Void Phase Blast",
      specialType: "hand_blink",
      ultType: "void_ult",
    },
    langrangler: {
      id: "langrangler",
      name: "LANG RANGLER",
      standName: "JUMPING JACK FLASH",
      cry: "ZERO GRAVITY!",
      barrageCry: "JUMPING JACK FLASH!!",
      ultName: "JUMPING JACK FLASH: ZERO-G VACUUM!",
      winQuote: "No gravity, no ground, no escape — JJF vacuum wins!",
      icon: "🌀",
      bodyColor: "#1e3a8a",
      accentColor: "#cbd5e1",
      skinColor: "#c68b59",
      hairColor: "#111827",
      standPrimary: "#38bdf8",
      standSecondary: "#cbd5e1",
      speed: 332,
      power: 1.09,
      skill1Label: "VACUUM PULL",
      skill2Label: "ZERO-G THROW",
      heavyDesc: "Vacuum Pull / Zero-G Slam",
      specialDesc: "Vacuum Magnet Pull",
      ultDesc: "Zero-G Void Blast",
      specialType: "magnet_pull",
      ultType: "void_ult",
    },
    rikiel: {
      id: "rikiel",
      name: "RIKIEL",
      standName: "SKY HIGH",
      cry: "SKY HIGH!",
      barrageCry: "SKY HIGH!!",
      ultName: "SKY HIGH: HEAT SUPERNOVA!",
      winQuote: "Your heat is mine — Sky High drains you to ash!",
      icon: "🔥",
      bodyColor: "#854d0e",
      accentColor: "#fef08a",
      skinColor: "#fde2c4",
      hairColor: "#fde047",
      standPrimary: "#facc15",
      standSecondary: "#fef08a",
      speed: 326,
      power: 1.14,
      skill1Label: "HEAT DRAIN",
      skill2Label: "SOLAR RAY",
      heavyDesc: "Heat Drain Grip / Solar Ray",
      specialDesc: "5-Ray Solar Volley",
      ultDesc: "Desert Heat Supernova",
      specialType: "solar_volley",
      ultType: "sun_supernova",
    },
    jonathan: {
      id: "jonathan",
      name: "JONATHAN",
      standName: "SUNLIGHT HAMON",
      cry: "OVERDRIVE!",
      barrageCry: "SUNLIGHT YELLOW!!",
      ultName: "SCARLET OVERDRIVE: LUCK & PLUCK!",
      winQuote: "A true gentleman fights with courage and honor!",
      icon: "☀️",
      bodyColor: "#1d4ed8",
      accentColor: "#facc15",
      skinColor: "#f3c7a8",
      hairColor: "#1e3a8a",
      standPrimary: "#facc15",
      standSecondary: "#38bdf8",
      speed: 318,
      power: 1.16,
      skill1Label: "ZOOM PUNCH",
      skill2Label: "LUCK & PLUCK",
      heavyDesc: "Hamon Zoom / Armored Sword",
      specialDesc: "Sunlight Yellow Overdrive",
      ultDesc: "Hamon Heal + Pluck Finale",
      specialType: "hamonrush",
      ultType: "jonathan_ult",
    },
    ndoul: {
      id: "ndoul",
      name: "N'DOUL",
      standName: "GEB",
      cry: "GEB!",
      barrageCry: "GEB WATER SLASH!!",
      ultName: "GEB: DESERT FLOOD SLASH!",
      winQuote: "Even in darkness, Geb hears every step across the desert.",
      icon: "💧",
      bodyColor: "#d6d3d1",
      accentColor: "#38bdf8",
      skinColor: "#8d5524",
      hairColor: "#111827",
      standPrimary: "#38bdf8",
      standSecondary: "#0284c7",
      speed: 325,
      power: 1.08,
      skill1Label: "WATER CLAW",
      skill2Label: "SAND GEB",
      heavyDesc: "Water Hand Pull / Sand Erupt",
      specialDesc: "5-Blade Water Wave",
      ultDesc: "Desert Flood Severance",
      specialType: "ice_fan",
      ultType: "zipper_ult",
    },
    jgeil: {
      id: "jgeil",
      name: "J. GEIL",
      standName: "HANGED MAN",
      cry: "FLASH!",
      barrageCry: "MIRROR LIGHT STAB!!",
      ultName: "HANGED MAN: LIGHT-SPEED AMBUSH!",
      winQuote: "You can't strike a reflection! Hanged Man strikes at light speed!",
      icon: "🪞",
      bodyColor: "#4c1d95",
      accentColor: "#facc15",
      skinColor: "#d4a373",
      hairColor: "#111827",
      standPrimary: "#facc15",
      standSecondary: "#a855f7",
      speed: 375,
      power: 1.04,
      skill1Label: "MIRROR HOP",
      skill2Label: "LIGHT BLADE",
      heavyDesc: "Teleport Behind / Guard-Break",
      specialDesc: "7-Hit Light Flash Rush",
      ultDesc: "Light-Speed Ambush Slash",
      specialType: "rapier",
      ultType: "anubis_ult",
    },
    enya: {
      id: "enya",
      name: "ENYA",
      standName: "JUSTICE",
      cry: "JUSTICE!",
      barrageCry: "CORPSE PUPPET FOG!!",
      ultName: "JUSTICE: TOWN OF THE DEAD!",
      winQuote: "Heh-heh-heh! Breathe in Justice's fog and become my puppet!",
      icon: "🌫️",
      bodyColor: "#3b0764",
      accentColor: "#94a3b8",
      skinColor: "#d6c4b0",
      hairColor: "#f8fafc",
      standPrimary: "#94a3b8",
      standSecondary: "#a855f7",
      speed: 300,
      power: 1.0,
      skill1Label: "FOG MIST",
      skill2Label: "SCISSOR STAB",
      heavyDesc: "Slowing Fog / Guard-Break Cut",
      specialDesc: "Puppet Fog Pull",
      ultDesc: "Town of the Dead Nova",
      specialType: "magnet_pull",
      ultType: "void_ult",
    },
    devo: {
      id: "devo",
      name: "DEVO",
      standName: "EBONY DEVIL",
      cry: "GRUDGE!",
      barrageCry: "EBONY DEVIL RAMPAGE!!",
      ultName: "EBONY DEVIL: CURSED VENGEANCE!",
      winQuote: "My hatred makes Ebony Devil unstoppable!",
      icon: "🎎",
      bodyColor: "#78350f",
      accentColor: "#dc2626",
      skinColor: "#a06640",
      hairColor: "#111827",
      standPrimary: "#dc2626",
      standSecondary: "#7c3aed",
      speed: 348,
      power: 1.08,
      skill1Label: "DOLL LUNGE",
      skill2Label: "VOODOO COUNTER",
      heavyDesc: "Cursed Pierce / Grudge Counter",
      specialDesc: "7-Hit Doll Blade Flurry",
      ultDesc: "Cursed Vengeance Slash",
      specialType: "rapier",
      ultType: "anubis_ult",
    },
    rubbersoul: {
      id: "rubbersoul",
      name: "RUBBER SOUL",
      standName: "YELLOW TEMPERANCE",
      cry: "SLIME!",
      barrageCry: "DO YOU UNDERSTAND?!",
      ultName: "YELLOW TEMPERANCE: DEVOUR!",
      winQuote: "Do you understand?! Yellow Temperance absorbs everything!",
      icon: "🟡",
      bodyColor: "#1e1b4b",
      accentColor: "#facc15",
      skinColor: "#f0c29e",
      hairColor: "#291810",
      standPrimary: "#facc15",
      standSecondary: "#eab308",
      speed: 322,
      power: 1.1,
      skill1Label: "SLIME ARMOR",
      skill2Label: "ACID SLAM",
      heavyDesc: "Absorb Counter / Armored Barge",
      specialDesc: "Yellow Temperance Rush",
      ultDesc: "Corrosive Devour Blast",
      specialType: "dashbarrage",
      ultType: "sand_ult",
    },
    alessi: {
      id: "alessi",
      name: "ALESSI",
      standName: "SETHAN",
      cry: "HEH-HEH!",
      barrageCry: "SETHAN SHADOW AXE!!",
      ultName: "SETHAN: SHADOW REGRESSION!",
      winQuote: "Heh-heh-heh! Step in Sethan's shadow and shrink away!",
      icon: "🪓",
      bodyColor: "#4c1d95",
      accentColor: "#facc15",
      skinColor: "#e6be9a",
      hairColor: "#111827",
      standPrimary: "#a855f7",
      standSecondary: "#1e1b4b",
      speed: 335,
      power: 1.0,
      skill1Label: "SHADOW TRAP",
      skill2Label: "AXE CHOP",
      heavyDesc: "Shadow Slow / Guard-Break Axe",
      specialDesc: "Shadow Claw Rush",
      ultDesc: "Shadow Regression Nova",
      specialType: "flesh_spike",
      ultType: "void_ult",
    },
    midler: {
      id: "midler",
      name: "MIDLER",
      standName: "HIGH PRIESTESS",
      cry: "CRUNCH!",
      barrageCry: "HIGH PRIESTESS JAWS!!",
      ultName: "HIGH PRIESTESS: DIAMOND CRUSH!",
      winQuote: "Harder than diamonds! Nothing escapes High Priestess!",
      icon: "💎",
      bodyColor: "#0f766e",
      accentColor: "#facc15",
      skinColor: "#c68b59",
      hairColor: "#111827",
      standPrimary: "#22d3ee",
      standSecondary: "#facc15",
      speed: 325,
      power: 1.1,
      skill1Label: "MINERAL JAW",
      skill2Label: "SHARD SHOT",
      heavyDesc: "Rock Eruption / 3-Shard Volley",
      specialDesc: "Mineral Crush Rush",
      ultDesc: "Diamond Jaws Collapse",
      specialType: "dashbarrage",
      ultType: "zipper_ult",
    },
    darby: {
      id: "darby",
      name: "D'ARBY",
      standName: "OSIRIS",
      cry: "CALL!",
      barrageCry: "GO AHEAD, MR. JOESTAR!",
      ultName: "OSIRIS: SOUL CHIP CLAIM!",
      winQuote: "Good! Your soul now belongs to Daniel J. D'Arby!",
      icon: "🃏",
      bodyColor: "#581c87",
      accentColor: "#facc15",
      skinColor: "#f0c29e",
      hairColor: "#451a03",
      standPrimary: "#a855f7",
      standSecondary: "#facc15",
      speed: 320,
      power: 1.0,
      skill1Label: "SOUL CHIP",
      skill2Label: "BLUFF COUNTER",
      heavyDesc: "Steal Stand Chip / Counter",
      specialDesc: "Card Fan Volley",
      ultDesc: "Osiris Soul Claim Beam",
      specialType: "knives",
      ultType: "rohan_ult",
    },
    terence: {
      id: "terence",
      name: "TERENCE",
      standName: "ATUM",
      cry: "YES! YES!",
      barrageCry: "SOUL READ: GAME OVER!",
      ultName: "ATUM: YES! YES! YES! FINISH!",
      winQuote: "Atum read your heart before you pressed a button. Game over!",
      icon: "🎮",
      bodyColor: "#111827",
      accentColor: "#22d3ee",
      skinColor: "#f5d0b5",
      hairColor: "#16a34a",
      standPrimary: "#22d3ee",
      standSecondary: "#ec4899",
      speed: 332,
      power: 1.02,
      skill1Label: "SOUL READ",
      skill2Label: "PUPPET GRAB",
      heavyDesc: "Read Counter / Soul Pull",
      specialDesc: "Atum Combo Barrage",
      ultDesc: "Atum Soul Lock Beam",
      specialType: "barrage",
      ultType: "rohan_ult",
    },
    tennille: {
      id: "tennille",
      name: "TENNILLE",
      standName: "DARK BLUE MOON",
      cry: "SHARK!",
      barrageCry: "DARK BLUE WHIRLPOOL!!",
      ultName: "DARK BLUE MOON: ABYSS VORTEX!",
      winQuote: "In the ocean, nobody beats Dark Blue Moon!",
      icon: "🦈",
      bodyColor: "#1d4ed8",
      accentColor: "#f8fafc",
      skinColor: "#d4a373",
      hairColor: "#78350f",
      standPrimary: "#2563eb",
      standSecondary: "#38bdf8",
      speed: 335,
      power: 1.06,
      skill1Label: "RAZOR SCALES",
      skill2Label: "WHIRLPOOL",
      heavyDesc: "3 Shark Scales / Vortex Pull",
      specialDesc: "5-Scale Ocean Barrage",
      ultDesc: "Abyss Vortex Glacier",
      specialType: "ice_fan",
      ultType: "glacier_ult",
    },
    death13: {
      id: "death13",
      name: "DEATH 13",
      standName: "DEATH 13",
      cry: "LALI-HO!",
      barrageCry: "NIGHTMARE SCYTHE!!",
      ultName: "LALI-HO!! NIGHTMARE CARNIVAL!",
      winQuote: "Lali-ho! Nobody survives inside Death 13's nightmare!",
      icon: "🤡",
      bodyColor: "#581c87",
      accentColor: "#facc15",
      skinColor: "#f8fafc",
      hairColor: "#4c1d95",
      standPrimary: "#a855f7",
      standSecondary: "#facc15",
      speed: 356,
      power: 1.08,
      skill1Label: "DREAM SCYTHE",
      skill2Label: "NIGHTMARE HOP",
      heavyDesc: "Guard-Break Scythe / Teleport",
      specialDesc: "7-Hit Dream Reaper Rush",
      ultDesc: "Pull foe into Death 13's Dream World (Seals Stand + All 4 Moves Transform!)",
      specialType: "rapier",
      ultType: "death13_domain",
    },
    cameo: {
      id: "cameo",
      name: "CAMEO",
      standName: "JUDGEMENT",
      cry: "HAIL 2 U!",
      barrageCry: "JUDGEMENT WISH!!",
      ultName: "JUDGEMENT: CLAY RESURRECTION!",
      winQuote: "Hail 2 U! Your three wishes end in dust and clay!",
      icon: "🧞",
      bodyColor: "#92400e",
      accentColor: "#facc15",
      skinColor: "#d97706",
      hairColor: "#facc15",
      standPrimary: "#eab308",
      standSecondary: "#b45309",
      speed: 310,
      power: 1.12,
      skill1Label: "CLAY PILLAR",
      skill2Label: "WISH SMASH",
      heavyDesc: "Clay Rock Pillar / Armored Barge",
      specialDesc: "Judgement Golem Rush",
      ultDesc: "Clay Wish Cataclysm",
      specialType: "dashbarrage",
      ultType: "sand_ult",
    },
    zz: {
      id: "zz",
      name: "ZZ",
      standName: "WHEEL OF FORTUNE",
      cry: "DUEL 1971!",
      barrageCry: "OVERDRIVE ENGINE!!",
      ultName: "WHEEL OF FORTUNE: ROAD INFERNO!",
      winQuote: "Duel 1971!! Wheel of Fortune owns every highway!",
      icon: "🚗",
      bodyColor: "#991b1b",
      accentColor: "#f97316",
      skinColor: "#d4a373",
      hairColor: "#451a03",
      standPrimary: "#ef4444",
      standSecondary: "#f97316",
      speed: 365,
      power: 1.1,
      skill1Label: "GASOLINE SHOT",
      skill2Label: "TURBO RAM",
      heavyDesc: "Blazing Fireball / Armored Ram",
      specialDesc: "3-Fireball Exhaust Volley",
      ultDesc: "Road Inferno Explosion",
      specialType: "crossfire_special",
      ultType: "hellfire_ult",
    },
    forever: {
      id: "forever",
      name: "FOREVER",
      standName: "STRENGTH",
      cry: "STRENGTH!",
      barrageCry: "STEEL ANCHOR!!",
      ultName: "STRENGTH: FREIGHTER CRUSH!",
      winQuote: "This entire steel ship is Strength's weapon!",
      icon: "🦧",
      bodyColor: "#9a3412",
      accentColor: "#94a3b8",
      skinColor: "#c2410c",
      hairColor: "#f8fafc",
      standPrimary: "#94a3b8",
      standSecondary: "#f97316",
      speed: 298,
      power: 1.18,
      skill1Label: "ANCHOR SWIPE",
      skill2Label: "CHAIN PULL",
      heavyDesc: "Heavy Guard-Break / Chain Pull",
      specialDesc: "Freighter Steel Slam",
      ultDesc: "Steel Hull Avalanche",
      specialType: "magnet_pull",
      ultType: "steel_avalanche",
    },
    nena: {
      id: "nena",
      name: "NENA",
      standName: "EMPRESS",
      cry: "EMPRESS!",
      barrageCry: "EMPRESS CLAWS!!",
      ultName: "EMPRESS: CRIMSON OVERGROWTH!",
      winQuote: "Empress grows faster than you can react!",
      icon: "🩸",
      bodyColor: "#9f1239",
      accentColor: "#facc15",
      skinColor: "#c68b59",
      hairColor: "#1c1917",
      standPrimary: "#ec4899",
      standSecondary: "#dc2626",
      speed: 345,
      power: 1.04,
      skill1Label: "EMPRESS LINK",
      skill2Label: "CRIMSON CLAW",
      heavyDesc: "Drain Parasite / Guard-Break Claw",
      specialDesc: "6-Hit Empress Flurry",
      ultDesc: "Crimson Overgrowth Blast",
      specialType: "barrage",
      ultType: "ermes_ult",
    },
    oingoboingo: {
      id: "oingoboingo",
      name: "OINGO & BOINGO",
      standName: "KHNUM & TOHTH",
      cry: "PROPHECY!",
      barrageCry: "100% PREDICTION!!",
      ultName: "TOHTH: ORANGE BOMB PROPHECY!",
      winQuote: "Tohth's comic predictions are ALWAYS 100% accurate!",
      icon: "💣",
      bodyColor: "#365314",
      accentColor: "#f97316",
      skinColor: "#d4a373",
      hairColor: "#111827",
      standPrimary: "#f97316",
      standSecondary: "#4ade80",
      speed: 330,
      power: 1.04,
      skill1Label: "ORANGE BOMB",
      skill2Label: "COMIC COUNTER",
      heavyDesc: "Explosive Orange / Tohth Counter",
      specialDesc: "3-Bomb Prophecy Volley",
      ultDesc: "100% Prophecy Explosion",
      specialType: "crossfire_special",
      ultType: "keicho_ult",
    },
    kennyg: {
      id: "kennyg",
      name: "KENNY G.",
      standName: "TENORE SAX",
      cry: "ILLUSION!",
      barrageCry: "ENDLESS LABYRINTH!!",
      ultName: "TENORE SAX: PHANTOM MAZE!",
      winQuote: "Lost forever inside DIO's endless mansion illusions!",
      icon: "🎷",
      bodyColor: "#1e1b4b",
      accentColor: "#a855f7",
      skinColor: "#cbd5e1",
      hairColor: "#111827",
      standPrimary: "#a855f7",
      standSecondary: "#ec4899",
      speed: 348,
      power: 1.0,
      skill1Label: "MAZE WAVE",
      skill2Label: "SHADOW BLINK",
      heavyDesc: "Confusing Wave / Illusion Hop",
      specialDesc: "Phantom Maze Clones",
      ultDesc: "Illusion Labyrinth Nova",
      specialType: "d4c_clones",
      ultType: "void_ult",
    },
    akira: {
      id: "akira",
      name: "AKIRA",
      standName: "RED HOT CHILI PEPPER",
      cry: "ROCK ON!",
      barrageCry: "LIGHTNING SOLO!!",
      ultName: "RED HOT CHILI PEPPER: FULL GRID!",
      winQuote: "Yeah!! Morioh's whole power grid fuels my solo!",
      icon: "🎸",
      bodyColor: "#3b0764",
      accentColor: "#facc15",
      skinColor: "#f0c29e",
      hairColor: "#1e1b4b",
      standPrimary: "#facc15",
      standSecondary: "#a855f7",
      speed: 378,
      power: 1.08,
      skill1Label: "VOLT TELEPORT",
      skill2Label: "LIGHTNING BOLT",
      heavyDesc: "Electric Teleport / Sky Bolt",
      specialDesc: "7-Hit Electric Rush",
      ultDesc: "Full Grid Supernova",
      specialType: "rapier",
      ultType: "sun_supernova",
    },
    yukako: {
      id: "yukako",
      name: "YUKAKO",
      standName: "LOVE DELUXE",
      cry: "LOVE!",
      barrageCry: "LOVE DELUXE BIND!!",
      ultName: "LOVE DELUXE: HAIR TEMPEST!",
      winQuote: "Nobody gets between me and my love!",
      icon: "💇",
      bodyColor: "#1e3a8a",
      accentColor: "#a855f7",
      skinColor: "#f5d0b5",
      hairColor: "#0f172a",
      standPrimary: "#a855f7",
      standSecondary: "#ec4899",
      speed: 336,
      power: 1.04,
      skill1Label: "HAIR WHIP",
      skill2Label: "HAIR BIND",
      heavyDesc: "Long Hair Pull / Guard-Break",
      specialDesc: "6-Hit Hair Whip Barrage",
      ultDesc: "Love Deluxe Tempest",
      specialType: "barrage",
      ultType: "trish_ult",
    },
    shigechi: {
      id: "shigechi",
      name: "SHIGECHI",
      standName: "HARVEST",
      cry: "SHISHI!",
      barrageCry: "HARVEST SWARM!!",
      ultName: "HARVEST: 500-UNIT STAMPEDE!",
      winQuote: "Shishi! Harvest found ALL the treasure in Morioh!",
      icon: "🐝",
      bodyColor: "#1d4ed8",
      accentColor: "#facc15",
      skinColor: "#f3c7a8",
      hairColor: "#f5d0b5",
      standPrimary: "#facc15",
      standSecondary: "#38bdf8",
      speed: 325,
      power: 0.98,
      skill1Label: "COIN STEAL",
      skill2Label: "SWARM VOLLEY",
      heavyDesc: "Steal Stand / 4-Unit Swarm",
      specialDesc: "4-Unit Homing Harvest",
      ultDesc: "500-Unit Stampede Beam",
      specialType: "emperor_loop",
      ultType: "emperor_ult",
    },
    yuya: {
      id: "yuya",
      name: "YUYA",
      standName: "HIGHWAY STAR",
      cry: "60KM/H!",
      barrageCry: "HIGHWAY DRAIN!!",
      ultName: "HIGHWAY STAR: FULL PURSUIT!",
      winQuote: "Smell that? Highway Star tracks you down at 60 kilometers an hour!",
      icon: "👣",
      bodyColor: "#1f2937",
      accentColor: "#a855f7",
      skinColor: "#f5d0b5",
      hairColor: "#111827",
      standPrimary: "#a855f7",
      standSecondary: "#f8fafc",
      speed: 372,
      power: 1.04,
      skill1Label: "LIFE DRAIN",
      skill2Label: "60KM/H DASH",
      heavyDesc: "Drain +8 HP / Pierce Dash",
      specialDesc: "Relentless Footstep Rush",
      ultDesc: "Full Pursuit Life Nova",
      specialType: "dashbarrage",
      ultType: "void_ult",
    },
    angelo: {
      id: "angelo",
      name: "ANGELO",
      standName: "AQUA NECKLACE",
      cry: "AQUA!",
      barrageCry: "AQUA AMBUSH!!",
      ultName: "AQUA NECKLACE: DROWN MORIOH!",
      winQuote: "You can't punch water, Morioh!",
      icon: "💧",
      bodyColor: "#14532d",
      accentColor: "#38bdf8",
      skinColor: "#d6b89c",
      hairColor: "#334155",
      standPrimary: "#38bdf8",
      standSecondary: "#16a34a",
      speed: 318,
      power: 1.04,
      skill1Label: "AQUA SHOT",
      skill2Label: "RAIN MIST",
      heavyDesc: "3 Water Jets / Slowing Mist",
      specialDesc: "5-Jet Aqua Volley",
      ultDesc: "Drowning Flood Glacier",
      specialType: "ice_fan",
      ultType: "glacier_ult",
    },
    hazamada: {
      id: "hazamada",
      name: "HAZAMADA",
      standName: "SURFACE",
      cry: "COPY!",
      barrageCry: "SURFACE MIMIC!!",
      ultName: "SURFACE: MIRROR CONTROL!",
      winQuote: "Surface makes you copy every move I command!",
      icon: "🪆",
      bodyColor: "#3b0764",
      accentColor: "#d97706",
      skinColor: "#f0c29e",
      hairColor: "#111827",
      standPrimary: "#d97706",
      standSecondary: "#a855f7",
      speed: 325,
      power: 1.02,
      skill1Label: "MIRROR COUNTER",
      skill2Label: "WOOD SLAM",
      heavyDesc: "Copy Counter / Guard-Break",
      specialDesc: "Wooden Double Clones",
      ultDesc: "Mirror Puppet Lock",
      specialType: "d4c_clones",
      ultType: "rohan_ult",
    },
    terunosuke: {
      id: "terunosuke",
      name: "TERUNOSUKE",
      standName: "ENIGMA",
      cry: "FEAR!",
      barrageCry: "ENIGMA PAPER TRAP!!",
      ultName: "ENIGMA: SEALED IN PAPER!",
      winQuote: "Show your sign of fear—and Enigma folds you flat!",
      icon: "📄",
      bodyColor: "#ca8a04",
      accentColor: "#a855f7",
      skinColor: "#f3c7a8",
      hairColor: "#0f766e",
      standPrimary: "#facc15",
      standSecondary: "#a855f7",
      speed: 332,
      power: 1.02,
      skill1Label: "PAPER FOLD",
      skill2Label: "FEAR TRAP",
      heavyDesc: "Page Drain / Floor Paper Trap",
      specialDesc: "Unfolded Taxi Barrage",
      ultDesc: "Sealed in Paper Beam",
      specialType: "apache_strike",
      ultType: "rohan_ult",
    },
    mikitaka: {
      id: "mikitaka",
      name: "MIKITAKA",
      standName: "EARTH WIND & FIRE",
      cry: "ALIEN!",
      barrageCry: "SHAPESHIFT MORPH!!",
      ultName: "EARTH WIND & FIRE: UFO CRASH!",
      winQuote: "I am Nu Mikitakazo Nshi from the Magellanic Clouds!",
      icon: "👽",
      bodyColor: "#e2e8f0",
      accentColor: "#22d3ee",
      skinColor: "#f8e2d4",
      hairColor: "#fef08a",
      standPrimary: "#22d3ee",
      standSecondary: "#4ade80",
      speed: 365,
      power: 1.0,
      skill1Label: "MORPH BOUNCE",
      skill2Label: "SPRING HOP",
      heavyDesc: "Elastic Bounce / Morph Dash",
      specialDesc: "6-Hit Shapeshift Rush",
      ultDesc: "UFO Morph Supernova",
      specialType: "barrage",
      ultType: "zipper_ult",
    },
    toyohiro: {
      id: "toyohiro",
      name: "TOYOHIRO",
      standName: "SUPER FLY",
      cry: "REFLECT!",
      barrageCry: "PYLON COUNTER!!",
      ultName: "SUPER FLY: STEEL TOWER TRAP!",
      winQuote: "Every hit on Super Fly bounces straight back at you!",
      icon: "🗼",
      bodyColor: "#3f6212",
      accentColor: "#facc15",
      skinColor: "#e2c4a8",
      hairColor: "#fef3c7",
      standPrimary: "#94a3b8",
      standSecondary: "#facc15",
      speed: 342,
      power: 1.04,
      skill1Label: "PYLON REFLECT",
      skill2Label: "BOLT VOLLEY",
      heavyDesc: "Full Reflect / 3 Steel Bolts",
      specialDesc: "Magnetic Steel Pull",
      ultDesc: "Steel Tower Collapse",
      specialType: "magnet_pull",
      ultType: "steel_avalanche",
    },
    tamami: {
      id: "tamami",
      name: "TAMAMI",
      standName: "THE LOCK",
      cry: "GUILT!",
      barrageCry: "CRUSHING LOCK!!",
      ultName: "THE LOCK: MAXIMUM GUILT!",
      winQuote: "Feel that weight on your chest? That's THE LOCK!",
      icon: "🔒",
      bodyColor: "#4d7c0f",
      accentColor: "#facc15",
      skinColor: "#f0c29e",
      hairColor: "#1e3a8a",
      standPrimary: "#facc15",
      standSecondary: "#22c55e",
      speed: 315,
      power: 1.0,
      skill1Label: "GUILT WEIGHT",
      skill2Label: "SCAM STEAL",
      heavyDesc: "Heavy Slow Slam / Stand Steal",
      specialDesc: "Heavy Lock Gravity Crush",
      ultDesc: "Maximum Guilt Pin",
      specialType: "cmoon_special",
      ultType: "rohan_ult",
    },
    tonio: {
      id: "tonio",
      name: "TONIO",
      standName: "PEARL JAM",
      cry: "DELIZIOSO!",
      barrageCry: "PEARL JAM FEAST!!",
      ultName: "PEARL JAM: GRAND COURSE!",
      winQuote: "Buon appetito! Good food cures every ailment!",
      icon: "👨‍🍳",
      bodyColor: "#f8fafc",
      accentColor: "#ef4444",
      skinColor: "#f5d0b5",
      hairColor: "#78350f",
      standPrimary: "#facc15",
      standSecondary: "#ef4444",
      speed: 330,
      power: 1.0,
      skill1Label: "HEAL DISH",
      skill2Label: "PLATTER SLAM",
      heavyDesc: "Heal Counter / Guard-Break Dish",
      specialDesc: "Sizzling Flame Serve",
      ultDesc: "Grand Course Heal + Blast",
      specialType: "crossfire_special",
      ultType: "healblast",
    },
    aya: {
      id: "aya",
      name: "AYA",
      standName: "CINDERELLA",
      cry: "FABULOUS!",
      barrageCry: "CINDERELLA MAGIC!!",
      ultName: "CINDERELLA: FATE MAKEOVER!",
      winQuote: "Beauty and fortune belong to those with courage!",
      icon: "💄",
      bodyColor: "#db2777",
      accentColor: "#fef08a",
      skinColor: "#f8d8c0",
      hairColor: "#fde047",
      standPrimary: "#f472b6",
      standSecondary: "#fef08a",
      speed: 344,
      power: 1.0,
      skill1Label: "GLAM COUNTER",
      skill2Label: "SPARKLE DASH",
      heavyDesc: "Beauty Counter / Charm Pierce",
      specialDesc: "6-Hit Cinderella Flurry",
      ultDesc: "Fate Makeover Nova",
      specialType: "barrage",
      ultType: "trish_ult",
    },
    ken: {
      id: "ken",
      name: "KEN",
      standName: "BOY II MAN",
      cry: "JAN-KEN!",
      barrageCry: "ROCK PAPER SCISSORS!!",
      ultName: "BOY II MAN: STAND STEAL!",
      winQuote: "Three wins in a row! Your Stand belongs to me now!",
      icon: "✊",
      bodyColor: "#eab308",
      accentColor: "#22c55e",
      skinColor: "#f3c7a8",
      hairColor: "#111827",
      standPrimary: "#4ade80",
      standSecondary: "#facc15",
      speed: 350,
      power: 1.02,
      skill1Label: "RPS STEAL",
      skill2Label: "SCISSOR DASH",
      heavyDesc: "Steal Stand Energy / Pierce",
      specialDesc: "Boy II Man Combo Rush",
      ultDesc: "3-Win Stand Theft Beam",
      specialType: "dashbarrage",
      ultType: "rohan_ult",
    },
    cheaptrick: {
      id: "cheaptrick",
      name: "CHEAP TRICK",
      standName: "CHEAP TRICK",
      cry: "HEY HEY!",
      barrageCry: "LOOK AT MY BACK!!",
      ultName: "CHEAP TRICK: BACK STALKER!",
      winQuote: "Hehehe... Let someone look at your back, okay?",
      icon: "👹",
      bodyColor: "#15803d",
      accentColor: "#a855f7",
      skinColor: "#86efac",
      hairColor: "#4c1d95",
      standPrimary: "#22c55e",
      standSecondary: "#a855f7",
      speed: 376,
      power: 0.98,
      skill1Label: "BACK HOP",
      skill2Label: "WHISPER MIST",
      heavyDesc: "Teleport Behind / Slow Whisper",
      specialDesc: "Unblockable Back Spike",
      ultDesc: "Back Stalker Void Nova",
      specialType: "flesh_spike",
      ultType: "void_ult",
    },
    ratt: {
      id: "ratt",
      name: "BUG-EATEN",
      standName: "RATT",
      cry: "SNIPE!",
      barrageCry: "MELTING DART BARRAGE!!",
      ultName: "RATT: CORROSIVE SNIPER!",
      winQuote: "*SQUEAK!* Not even Star Platinum dodges Ratt's ambush!",
      icon: "🐀",
      bodyColor: "#365314",
      accentColor: "#84cc16",
      skinColor: "#a8a29e",
      hairColor: "#57534e",
      standPrimary: "#4ade80",
      standSecondary: "#84cc16",
      speed: 342,
      power: 1.08,
      skill1Label: "MELT DART",
      skill2Label: "SNIPER MINE",
      heavyDesc: "3 Corrosive Darts / Ambush Trap",
      specialDesc: "6-Dart Sniper Machine Gun",
      ultDesc: "Corrosive Sniper Beam",
      specialType: "emerald_special",
      ultType: "emerald_20m",
    },
    straycat: {
      id: "straycat",
      name: "STRAY CAT",
      standName: "STRAY CAT",
      cry: "MEOW!",
      barrageCry: "COMPRESSED AIR BUBBLES!!",
      ultName: "STRAY CAT: AIR CANNON!",
      winQuote: "*PURR!* Invisible compressed air bubbles tear through anything!",
      icon: "🐱",
      bodyColor: "#15803d",
      accentColor: "#f472b6",
      skinColor: "#86efac",
      hairColor: "#f472b6",
      standPrimary: "#f472b6",
      standSecondary: "#e0f2fe",
      speed: 315,
      power: 1.08,
      skill1Label: "AIR BUBBLE",
      skill2Label: "AIR SHIELD",
      heavyDesc: "Drifting Air Bomb / Reflector",
      specialDesc: "5-Bubble Air Volley",
      ultDesc: "Compressed Air Supernova",
      specialType: "ice_fan",
      ultType: "trish_ult",
    },
    yoshihiro: {
      id: "yoshihiro",
      name: "YOSHIHIRO",
      standName: "ATOM HEART FATHER",
      cry: "YOSHIKAGE!",
      barrageCry: "POLAROID CURSE!!",
      ultName: "ATOM HEART FATHER: PHOTO TRAP!",
      winQuote: "I will protect my son Yoshikage from beyond the grave!",
      icon: "📷",
      bodyColor: "#1e1b4b",
      accentColor: "#facc15",
      skinColor: "#e2e8f0",
      hairColor: "#f8fafc",
      standPrimary: "#facc15",
      standSecondary: "#a855f7",
      speed: 345,
      power: 1.04,
      skill1Label: "PHOTO BLADE",
      skill2Label: "PHOTO BLINK",
      heavyDesc: "3 Floating Blades / Teleport",
      specialDesc: "4-Knife Ghost Volley",
      ultDesc: "Polaroid Seal Explosion",
      specialType: "knives",
      ultType: "void_ult",
    },
  };

  // ===== UNIQUE SPECIALS + PASSIVES for ALL fighters (balanced, flexible 0-2 passives) =====
  const FIGHTER_PASSIVES = {
    jotaro: [
      { name: "TIME FOCUS", desc: "Stand fills 25% faster", kind: "legacy", value: 0 },
      { name: "PRECISION", desc: "Hits charge Stand +12% faster", kind: "standGain", value: 1.12 },
    ],
    dio: [
      { name: "VAMPIRIC DRAIN", desc: "Unblocked hits heal 15% of damage dealt", kind: "legacy", value: 0 },
      { name: "FRENZY", desc: "Below 35 HP: +12% damage", kind: "lowHpDmg", value: 0.12 },
    ],
    josuke: [
      { name: "HAIR RAGE", desc: "Below 40 HP: +25% damage", kind: "legacy", value: 0 },
      { name: "MEND", desc: "Below 40 HP, slowly repairs up to 40 HP", kind: "mend", value: 1.6 },
    ],
    giorno: [
      { name: "GOLDEN LIFE", desc: "Life Surge hit restores HP", kind: "legacy", value: 0 },
      { name: "REJUVENATE", desc: "Stand fills +15% faster while OFF", kind: "recharge", value: 1.15 },
    ],
    kira: [
      { name: "BITES THE DUST", desc: "Bomb projectiles +20% damage", kind: "legacy", value: 0 },
      { name: "QUIET HANDS", desc: "Skills recharge 10% faster", kind: "cdRate", value: 1.1 },
    ],
    polnareff: [
      { name: "RAPIER TEMPO", desc: "Skill cooldowns 30% faster", kind: "legacy", value: 0 },
      { name: "FOLLOW-UP", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    diavolo: [
      { name: "EPITAPH SLIP", desc: "Foes in hitstun take +20% damage", kind: "legacy", value: 0 },
      { name: "KING'S TEMPO", desc: "Skills recharge 10% faster", kind: "cdRate", value: 1.1 },
    ],
    joseph: [
      { name: "OLD FOX", desc: "Skills recharge 12% faster", kind: "cdRate", value: 1.12 },
    ],
    avdol: [
      { name: "HELLFIRE GUARD", desc: "Blocked chip damage halved", kind: "legacy", value: 0 },
      { name: "PYRE CHARGE", desc: "Hits charge Stand +15% faster", kind: "standGain", value: 1.15 },
    ],
    kakyoin: [
      { name: "20M CONTROL", desc: "Stand recharges faster at range", kind: "legacy", value: 0 },
      { name: "LONG NEEDLE", desc: "Projectiles +10% damage", kind: "projDmg", value: 0.1 },
    ],
    pucci: [
      { name: "ACCELERATION", desc: "Gains +4% damage every 15s (max +12%)", kind: "adaptDmg", value: 0.04 },
      { name: "GRAVITY WELL", desc: "Hits charge Stand +12% faster", kind: "standGain", value: 1.12 },
    ],
    jolyne: [
      { name: "STRING GUARD", desc: "Takes much less chip damage while blocking", kind: "legacy", value: 0 },
      { name: "WEBBED", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    petshop: [
      { name: "FROST WINGS", desc: "Stand fills +20% faster while OFF", kind: "recharge", value: 1.2 },
      { name: "CHILL FAN", desc: "Projectiles +10% damage", kind: "projDmg", value: 0.1 },
    ],
    mariah: [
      { name: "MAGNETIC SKIN", desc: "Blocked chip -30%", kind: "chipDown", value: 0.7 },
      { name: "POLE CHARGE", desc: "Hits charge Stand +12% faster", kind: "standGain", value: 1.12 },
    ],
    anubis: [
      { name: "REMEMBERED MOVES", desc: "Taking hits stacks +8% damage (max +40%)", kind: "legacy", value: 0 },
    ],
    steelydan: [
      { name: "LOVERS PAIN LINK", desc: "Damage bounces back to a linked attacker", kind: "legacy", value: 0 },
    ],
    arabiafats: [
      { name: "NOON RAYS", desc: "Projectiles +12% damage", kind: "projDmg", value: 0.12 },
    ],
    iggy: [
      { name: "SAND VEIL", desc: "Blocked chip -25%", kind: "chipDown", value: 0.75 },
      { name: "QUICK PAWS", desc: "Skills recharge 12% faster", kind: "cdRate", value: 1.12 },
    ],
    holhorse: [
      { name: "CURVE SHOT", desc: "Projectiles +12% damage", kind: "projDmg", value: 0.12 },
    ],
    grayfly: [
      { name: "SWARM TEMPO", desc: "Skills recharge 12% faster", kind: "cdRate", value: 1.12 },
    ],
    rohan: [
      { name: "WRITTEN ORDERS", desc: "Hitstun foes take +12% damage", kind: "hitstunDmg", value: 0.12 },
    ],
    okuyasu: [
      { name: "DESPERATE ERASE", desc: "Below 35 HP: +12% damage", kind: "lowHpDmg", value: 0.12 },
    ],
    keicho: [
      { name: "HOT SALVAGE", desc: "Using his special stuns him for 1 sec", kind: "special", value: 0 },
    ],
    trish: [
      { name: "SOFT GUARD", desc: "Takes much less chip damage while blocking", kind: "legacy", value: 0 },
      { name: "SOFT REBOUND", desc: "Hits heal a little HP (max 4 per hit)", kind: "healOnHit", value: 0.06 },
    ],
    bucciarati: [
      { name: "ZIP STEPS", desc: "Skills recharge 10% faster", kind: "cdRate", value: 1.1 },
    ],
    mista: [
      { name: "PISTOL TEMPO", desc: "Projectiles +10% damage; skills 10% faster", kind: "projDmg", value: 0.1 },
      { name: "REBOUND", desc: "Skills recharge 10% faster", kind: "cdRate", value: 1.1 },
    ],
    narancia: [
      { name: "AEROSMITH OVERHEAT", desc: "Spamming his special overheats it: slower and weaker", kind: "special", value: 0 },
      { name: "CORNERED", desc: "Below 35 HP: +15% damage", kind: "lowHpDmg", value: 0.15 },
    ],
    abbacchio: [
      { name: "REPLAY OPENING", desc: "Hitstun foes take +12% damage", kind: "hitstunDmg", value: 0.12 },
    ],
    fugo: [
      { name: "VIRUS LIMIT", desc: "Spamming his special overheats it: slower and weaker", kind: "special", value: 0 },
      { name: "CAPSULE VOLLEY", desc: "Projectiles +10% damage", kind: "projDmg", value: 0.1 },
    ],
    risotto: [
      { name: "IRON VEIN", desc: "Blocked chip -30%", kind: "chipDown", value: 0.7 },
    ],
    prosciutto: [
      { name: "GRATEFUL AGING", desc: "Hitstun foes take +12% damage", kind: "hitstunDmg", value: 0.12 },
    ],
    ghiaccio: [
      { name: "WHITE ALBUM ARMOR", desc: "Blocked chip -35%", kind: "chipDown", value: 0.65 },
    ],
    cioccolata: [
      { name: "MOLD BLOOM", desc: "Hits heal a little HP (max 4 per hit)", kind: "healOnHit", value: 0.08 },
    ],
    koichi: [
      { name: "ACT 3 WEIGHT", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    weather: [
      { name: "STORM CHARGE", desc: "Hits charge Stand +18% faster", kind: "standGain", value: 1.18 },
    ],
    kars: [
      { name: "ADAPTING", desc: "Gains +4% damage every 15s (max +12%)", kind: "adaptDmg", value: 0.04 },
      { name: "PILLAR STAMINA", desc: "Stand fills +15% faster while OFF", kind: "recharge", value: 1.15 },
    ],
    caesar: [
      { name: "HAMON BUBBLES", desc: "Projectiles +12% damage", kind: "projDmg", value: 0.12 },
    ],
    vanillaice: [
      { name: "VOID VEIL", desc: "Blocked chip -25%", kind: "chipDown", value: 0.75 },
    ],
    ermes: [
      { name: "STICKER COPY", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    ff: [
      { name: "PLANKTON REPAIR", desc: "Below 40 HP, slowly repairs up to 40 HP", kind: "mend", value: 1.4 },
    ],
    anasui: [
      { name: "DIVER PHASE", desc: "Skills recharge 12% faster", kind: "cdRate", value: 1.12 },
    ],
    langrangler: [
      { name: "VACUUM GRIP", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    rikiel: [
      { name: "RAY DRAIN", desc: "Hits charge Stand +15% faster", kind: "standGain", value: 1.15 },
    ],
    jonathan: [
      { name: "SUNLIGHT HAMON", desc: "Stand fills +18% faster while OFF", kind: "recharge", value: 1.18 },
    ],
    ndoul: [
      { name: "WATER SENSE", desc: "Projectiles +12% damage", kind: "projDmg", value: 0.12 },
    ],
    jgeil: [
      { name: "MIRROR FLASH", desc: "Skills recharge 12% faster", kind: "cdRate", value: 1.12 },
    ],
    enya: [
      { name: "FOG PUPPET", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    devo: [
      { name: "GRUDGE DOLL", desc: "Below 35 HP: +15% damage", kind: "lowHpDmg", value: 0.15 },
    ],
    rubbersoul: [
      { name: "STICKY SKIN", desc: "Blocked chip -20%", kind: "chipDown", value: 0.8 },
    ],
    alessi: [
      { name: "SHADOW STEPS", desc: "Skills recharge 10% faster", kind: "cdRate", value: 1.1 },
    ],
    midler: [
      { name: "MINERAL GRIP", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    darby: [
      { name: "GAMBLER'S CALM", desc: "Stand fills +15% faster while OFF", kind: "recharge", value: 1.15 },
    ],
    terence: [
      { name: "ATUM READ", desc: "Far foes take +12% damage", kind: "rangeDmg", value: 0.12 },
    ],
    tennille: [
      { name: "ABYSS PRESSURE", desc: "Projectiles +10% damage", kind: "projDmg", value: 0.1 },
    ],
    death13: [
      { name: "DREAM FOG", desc: "Blocked chip -25%", kind: "chipDown", value: 0.75 },
    ],
    cameo: [
      { name: "JUDGEMENT", desc: "Hits charge Stand +15% faster", kind: "standGain", value: 1.15 },
    ],
    zz: [
      { name: "MAGNET ENGINE", desc: "Hits charge Stand +15% faster", kind: "standGain", value: 1.15 },
    ],
    forever: [
      { name: "ORANGUTAN GRIP", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    nena: [
      { name: "EMPRESS BLOOM", desc: "Hits heal a little HP (max 4 per hit)", kind: "healOnHit", value: 0.06 },
    ],
    oingoboingo: [],
    kennyg: [
      { name: "MAZE ECHO", desc: "Skills recharge 10% faster", kind: "cdRate", value: 1.1 },
    ],
    akira: [
      { name: "VOLTAGE", desc: "Below 35 HP: +12% damage", kind: "lowHpDmg", value: 0.12 },
    ],
    yukako: [
      { name: "HAIR TEMPEST", desc: "Hitstun foes take +12% damage", kind: "hitstunDmg", value: 0.12 },
    ],
    shigechi: [
      { name: "HARVEST UNITS", desc: "Projectiles +12% damage", kind: "projDmg", value: 0.12 },
    ],
    yuya: [
      { name: "HIGHWAY DRAIN", desc: "Hits heal a little HP (max 4 per hit)", kind: "healOnHit", value: 0.08 },
    ],
    angelo: [
      { name: "AQUA JET", desc: "Projectiles +10% damage", kind: "projDmg", value: 0.1 },
    ],
    hazamada: [
      { name: "SURFACE COPY", desc: "Skills recharge 10% faster", kind: "cdRate", value: 1.1 },
    ],
    terunosuke: [
      { name: "UNFOLD", desc: "Skills recharge 12% faster", kind: "cdRate", value: 1.12 },
    ],
    mikitaka: [
      { name: "SHAPESHIFT", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    toyohiro: [
      { name: "STEEL PULL", desc: "Hits charge Stand +12% faster", kind: "standGain", value: 1.12 },
    ],
    tamami: [
      { name: "LOCK ON", desc: "Hitstun foes take +12% damage", kind: "hitstunDmg", value: 0.12 },
    ],
    tonio: [
      { name: "CHEF'S CARE", desc: "Below 40 HP, slowly heals up to 40 HP", kind: "mend", value: 1.4 },
    ],
    aya: [
      { name: "CINDERELLA", desc: "Skills recharge 10% faster", kind: "cdRate", value: 1.1 },
    ],
    ken: [],
    cheaptrick: [
      { name: "BACK RIDE", desc: "Hitstun foes take +10% damage", kind: "hitstunDmg", value: 0.1 },
    ],
    ratt: [
      { name: "MELT ROUNDS", desc: "Projectiles +12% damage", kind: "projDmg", value: 0.12 },
      { name: "HOT BARREL", desc: "Spamming his special overheats it: slower and weaker", kind: "special", value: 0 },
    ],
    straycat: [
      { name: "AIR CUSHION", desc: "Blocked chip -30%", kind: "chipDown", value: 0.7 },
    ],
    yoshihiro: [
      { name: "PHOTO ROOTS", desc: "Stand fills +15% faster while OFF", kind: "recharge", value: 1.15 },
    ],
  };
  const FIGHTER_SPECIAL_MODS = {
    jotaro: { name: "ORA BARRAGE", cd: 5.8, dmg: 1.08, twist: null, twistDesc: "" },
    dio: { name: "KNIFE VOLLEY", cd: 5.6, dmg: 0.98, twist: null, twistDesc: "" },
    josuke: { name: "DORA DASH RUSH", cd: 5.4, dmg: 0.9, twist: "mend", twistDesc: "Crazy Diamond patches him up +3 HP" },
    giorno: { name: "LIFE SURGE", cd: 6.4, dmg: 1.0, twist: null, twistDesc: "" },
    kira: { name: "SHEER HEART ATTACK", cd: 7.2, dmg: 0.95, twist: null, twistDesc: "" },
    polnareff: { name: "RAPIER FLURRY", cd: 7.0, dmg: 0.95, twist: null, twistDesc: "" },
    diavolo: { name: "TIME ERASE", cd: 6.0, dmg: 1.08, twist: null, twistDesc: "" },
    joseph: { name: "OVERDRIVE RUSH", cd: 6.2, dmg: 1.05, twist: null, twistDesc: "" },
    avdol: { name: "CROSSFIRE HURRICANE", cd: 7.0, dmg: 0.95, twist: null, twistDesc: "" },
    kakyoin: { name: "EMERALD MACHINE GUN", cd: 5.8, dmg: 1.0, twist: null, twistDesc: "" },
    pucci: { name: "GRAVITY INVERSION", cd: 7.4, dmg: 0.95, twist: null, twistDesc: "" },
    jolyne: { name: "STONE FREE BARRAGE", cd: 5.8, dmg: 1.02, twist: "pull", twistDesc: "Strings yank the rival closer" },
    petshop: { name: "GLACIER FAN", cd: 6.0, dmg: 1.05, twist: null, twistDesc: "" },
    mariah: { name: "BASTET PULL", cd: 6.6, dmg: 1.0, twist: null, twistDesc: "" },
    anubis: { name: "CURSED KATANA RUSH", cd: 6.8, dmg: 1.1, twist: null, twistDesc: "" },
    steelydan: { name: "FLESH SPIKE", cd: 7.2, dmg: 0.95, twist: null, twistDesc: "" },
    arabiafats: { name: "SUN RAY VOLLEY", cd: 6.4, dmg: 1.08, twist: null, twistDesc: "" },
    iggy: { name: "SANDSTORM DASH", cd: 5.4, dmg: 0.9, twist: null, twistDesc: "" },
    holhorse: { name: "CURVED BULLET LOOP", cd: 6.8, dmg: 1.1, twist: null, twistDesc: "" },
    grayfly: { name: "SUPERSONIC SWARM", cd: 6.8, dmg: 0.92, twist: null, twistDesc: "" },
    rohan: { name: "70KM/H COMMAND", cd: 7.0, dmg: 1.0, twist: null, twistDesc: "" },
    okuyasu: { name: "HAND BLINK RUSH", cd: 5.6, dmg: 1.08, twist: null, twistDesc: "" },
    keicho: { name: "APACHE MISSILES", cd: 7.2, dmg: 0.92, twist: null, twistDesc: "Every use stuns him 1 sec" },
    trish: { name: "WANNABEEE RUSH", cd: 5.8, dmg: 1.05, twist: null, twistDesc: "" },
    bucciarati: { name: "ZIPPER BARRAGE", cd: 6.8, dmg: 0.95, twist: "zip", twistDesc: "Zips behind the rival mid-rush" },
    mista: { name: "RICOCHET LOOP", cd: 6.8, dmg: 1.1, twist: null, twistDesc: "" },
    narancia: { name: "MISSILE CARPET", cd: 7.2, dmg: 0.92, twist: "overheat", twistDesc: "Spam overheats Aerosmith: slower + weaker" },
    abbacchio: { name: "MOODY BLUES BARRAGE", cd: 5.8, dmg: 1.05, twist: null, twistDesc: "" },
    fugo: { name: "VIRUS CAPSULES", cd: 7.0, dmg: 0.95, twist: "overheat", twistDesc: "Spam overheats the volley: slower + weaker" },
    risotto: { name: "IRON NEEDLE VOLLEY", cd: 5.6, dmg: 0.98, twist: null, twistDesc: "" },
    prosciutto: { name: "AGING SPIKE", cd: 7.2, dmg: 0.95, twist: null, twistDesc: "" },
    ghiaccio: { name: "WHITE ALBUM FAN", cd: 6.0, dmg: 1.05, twist: null, twistDesc: "" },
    cioccolata: { name: "MOLD WAVE", cd: 7.4, dmg: 0.9, twist: null, twistDesc: "" },
    koichi: { name: "ACT 3 CRUSH", cd: 7.4, dmg: 0.95, twist: null, twistDesc: "" },
    weather: { name: "STORM SHARD FAN", cd: 6.0, dmg: 1.05, twist: null, twistDesc: "" },
    kars: { name: "BRILLIANT BLADE RUSH", cd: 6.8, dmg: 1.1, twist: null, twistDesc: "" },
    caesar: { name: "BUBBLE BARRAGE", cd: 5.8, dmg: 1.0, twist: null, twistDesc: "" },
    vanillaice: { name: "VOID TELEPORT", cd: 6.0, dmg: 1.08, twist: null, twistDesc: "" },
    ermes: { name: "STICKER BARRAGE", cd: 5.8, dmg: 1.05, twist: null, twistDesc: "" },
    ff: { name: "PLANKTON VOLLEY", cd: 5.8, dmg: 1.0, twist: null, twistDesc: "" },
    anasui: { name: "DIVER BLINK", cd: 5.6, dmg: 1.08, twist: null, twistDesc: "" },
    langrangler: { name: "VACUUM PULL", cd: 6.6, dmg: 1.0, twist: null, twistDesc: "" },
    rikiel: { name: "SOLAR RAY VOLLEY", cd: 6.4, dmg: 1.08, twist: null, twistDesc: "" },
    jonathan: { name: "SUNLIGHT OVERDRIVE", cd: 6.2, dmg: 1.05, twist: null, twistDesc: "" },
    ndoul: { name: "GEB WATER BLADES", cd: 6.0, dmg: 1.05, twist: null, twistDesc: "" },
    jgeil: { name: "LIGHT FLASH RUSH", cd: 6.8, dmg: 0.92, twist: null, twistDesc: "" },
    enya: { name: "FOG PUPPET PULL", cd: 6.6, dmg: 1.0, twist: null, twistDesc: "" },
    devo: { name: "DOLL BLADE FLURRY", cd: 6.8, dmg: 0.92, twist: null, twistDesc: "" },
    rubbersoul: { name: "STICKY DASH RUSH", cd: 5.4, dmg: 0.9, twist: null, twistDesc: "" },
    alessi: { name: "SHADOW CLAW SPIKE", cd: 7.2, dmg: 0.95, twist: null, twistDesc: "" },
    midler: { name: "MINERAL RUSH", cd: 5.4, dmg: 0.9, twist: null, twistDesc: "" },
    darby: { name: "CARD FAN VOLLEY", cd: 5.6, dmg: 0.98, twist: null, twistDesc: "" },
    terence: { name: "ATUM BARRAGE", cd: 5.8, dmg: 1.05, twist: null, twistDesc: "" },
    tennille: { name: "OCEAN SCALE FAN", cd: 6.0, dmg: 1.05, twist: null, twistDesc: "" },
    death13: { name: "DREAM REAPER RUSH", cd: 6.8, dmg: 0.92, twist: null, twistDesc: "" },
    cameo: { name: "JUDGEMENT RUSH", cd: 5.4, dmg: 0.9, twist: null, twistDesc: "" },
    zz: { name: "EXHAUST FIREBALLS", cd: 7.0, dmg: 0.95, twist: null, twistDesc: "" },
    forever: { name: "STEEL SLAM PULL", cd: 6.6, dmg: 1.0, twist: null, twistDesc: "" },
    nena: { name: "EMPRESS FLURRY", cd: 5.8, dmg: 1.05, twist: null, twistDesc: "" },
    oingoboingo: { name: "PROPHECY BOMBS", cd: 7.0, dmg: 0.95, twist: null, twistDesc: "" },
    kennyg: { name: "MAZE CLONES", cd: 7.0, dmg: 0.95, twist: null, twistDesc: "" },
    akira: { name: "ELECTRIC RUSH", cd: 6.8, dmg: 0.92, twist: null, twistDesc: "" },
    yukako: { name: "HAIR WHIP BARRAGE", cd: 5.8, dmg: 1.05, twist: null, twistDesc: "" },
    shigechi: { name: "HARVEST HOMING", cd: 6.8, dmg: 1.1, twist: null, twistDesc: "" },
    yuya: { name: "HIGHWAY RUSH", cd: 5.4, dmg: 0.9, twist: null, twistDesc: "" },
    angelo: { name: "AQUA JET FAN", cd: 6.0, dmg: 1.05, twist: null, twistDesc: "" },
    hazamada: { name: "WOODEN CLONES", cd: 7.0, dmg: 0.95, twist: null, twistDesc: "" },
    terunosuke: { name: "TAXI BARRAGE", cd: 7.2, dmg: 0.92, twist: null, twistDesc: "" },
    mikitaka: { name: "SHAPESHIFT FLURRY", cd: 5.8, dmg: 1.05, twist: null, twistDesc: "" },
    toyohiro: { name: "STEEL MAGNET PULL", cd: 6.6, dmg: 1.0, twist: null, twistDesc: "" },
    tamami: { name: "HEAVY LOCK CRUSH", cd: 7.4, dmg: 0.95, twist: null, twistDesc: "" },
    tonio: { name: "FLAME SERVE VOLLEY", cd: 7.0, dmg: 0.95, twist: null, twistDesc: "" },
    aya: { name: "CINDERELLA FLURRY", cd: 5.8, dmg: 1.05, twist: null, twistDesc: "" },
    ken: { name: "BOY II MAN RUSH", cd: 5.4, dmg: 0.9, twist: null, twistDesc: "" },
    cheaptrick: { name: "BACK SPIKE", cd: 7.2, dmg: 0.95, twist: null, twistDesc: "" },
    ratt: { name: "SNIPER DARTS", cd: 5.8, dmg: 1.0, twist: "overheat", twistDesc: "Spam overheats the barrel: slower + weaker" },
    straycat: { name: "AIR BUBBLE VOLLEY", cd: 6.0, dmg: 1.05, twist: null, twistDesc: "" },
    yoshihiro: { name: "GHOST KNIFE VOLLEY", cd: 5.6, dmg: 0.98, twist: null, twistDesc: "" },
  };
  function getPassives(cfg) {
    if (!cfg) return [];
    if (FIGHTER_PASSIVES[cfg.id]) return FIGHTER_PASSIVES[cfg.id];
    return cfg.traitName ? [{ name: cfg.traitName, desc: cfg.traitDesc || "", kind: "legacy", value: 0 }] : [];
  }
  function getSpecialMod(cfg) {
    if (!cfg) return null;
    return FIGHTER_SPECIAL_MODS[cfg.id] || null;
  }

  const ROSTER_ORDER = [
    "jotaro",
    "dio",
    "josuke",
    "giorno",
    "kira",
    "polnareff",
    "diavolo",
    "joseph",
    "avdol",
    "kakyoin",
    "pucci",
    "jolyne",
    "petshop",
    "mariah",
    "anubis",
    "steelydan",
    "arabiafats",
    "iggy",
    "holhorse",
    "grayfly",
    "rohan",
    "okuyasu",
    "keicho",
    "trish",
    "bucciarati",
    "mista",
    "narancia",
    "abbacchio",
    "fugo",
    "risotto",
    "prosciutto",
    "ghiaccio",
    "cioccolata",
    "koichi",
    "weather",
    "kars",
    "caesar",
    "vanillaice",
    "ermes",
    "ff",
    "anasui",
    "langrangler",
    "rikiel",
    "jonathan",
    "ndoul",
    "jgeil",
    "enya",
    "devo",
    "rubbersoul",
    "alessi",
    "midler",
    "darby",
    "terence",
    "tennille",
    "death13",
    "cameo",
    "zz",
    "forever",
    "nena",
    "oingoboingo",
    "kennyg",
    "akira",
    "yukako",
    "shigechi",
    "yuya",
    "angelo",
    "hazamada",
    "terunosuke",
    "mikitaka",
    "toyohiro",
    "tamami",
    "tonio",
    "aya",
    "ken",
    "cheaptrick",
    "ratt",
    "straycat",
    "yoshihiro",
  ];

  // ===== WEB AUDIO SFX =====
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    ensure() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freqStart, freqEnd, duration, type = "sawtooth", gainVal = 0.14) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + duration);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    noise(duration, filterFreq = 900, gainVal = 0.14) {
      const ctx = this.ensure();
      if (!ctx) return;
      const sampleRate = ctx.sampleRate;
      const length = Math.max(1, Math.floor(sampleRate * duration));
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.45));
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = filterFreq;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    }

    punch(heavy = false) {
      this.tone(heavy ? 140 : 210, heavy ? 34 : 58, heavy ? 0.2 : 0.11, "triangle", heavy ? 0.28 : 0.18);
      this.noise(heavy ? 0.16 : 0.08, heavy ? 620 : 1200, heavy ? 0.22 : 0.13);
    }

    block() {
      this.tone(720, 320, 0.09, "triangle", 0.12);
      this.noise(0.07, 2200, 0.12);
    }

    whoosh() {
      this.noise(0.11, 800, 0.07);
      this.tone(320, 110, 0.09, "sine", 0.06);
    }

    land() {
      this.tone(95, 35, 0.09, "sine", 0.11);
      this.noise(0.08, 320, 0.08);
    }

    knife() {
      this.tone(1800, 620, 0.11, "sawtooth", 0.07);
      this.noise(0.08, 3400, 0.09);
    }

    timeStop() {
      const ctx = this.ensure();
      if (!ctx) return;
      this.tone(420, 32, 0.72, "sawtooth", 0.22);
      this.tone(145, 28, 0.85, "sine", 0.3);
      this.noise(0.45, 260, 0.16);
    }

    ultBurst() {
      this.tone(210, 740, 0.28, "sawtooth", 0.14);
      this.tone(95, 380, 0.38, "triangle", 0.18);
      this.noise(0.2, 950, 0.12);
    }

    ko() {
      this.tone(160, 28, 0.65, "sawtooth", 0.26);
      this.noise(0.38, 420, 0.24);
    }
  }

  const sfx = new SoundFX();

  // Procedural JoJo-Inspired Funky Battle Synth BGM (Toggleable with 🎵!)
  class BattleBGM {
    constructor() {
      this.enabled = true;
      this.timer = null;
      this.step = 0;
    }

    start() {
      if (!this.enabled || this.timer) return;
      const bassLine = [110, 110, 130.8, 146.8, 110, 164.8, 146.8, 130.8, 98, 98, 116.5, 130.8, 146.8, 130.8, 116.5, 98];
      const leadLine = [440, 0, 523.25, 587.3, 659.25, 0, 587.3, 523.25, 392, 0, 466.16, 523.25, 587.3, 523.25, 440, 0];
      this.timer = setInterval(() => {
        if (!this.enabled || sfx.muted || battleScreen.classList.contains("hidden")) return;
        const ctx = sfx.ensure();
        if (!ctx) return;
        const idx = this.step % bassLine.length;
        const bFreq = bassLine[idx];
        const lFreq = leadLine[idx];
        const now = ctx.currentTime;

        const bOsc = ctx.createOscillator();
        const bGain = ctx.createGain();
        bOsc.type = "sawtooth";
        bOsc.frequency.setValueAtTime(bFreq, now);
        bGain.gain.setValueAtTime(0.042, now);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        bOsc.connect(bGain);
        bGain.connect(ctx.destination);
        bOsc.start(now);
        bOsc.stop(now + 0.16);

        if (lFreq > 0) {
          const lOsc = ctx.createOscillator();
          const lGain = ctx.createGain();
          lOsc.type = "triangle";
          lOsc.frequency.setValueAtTime(lFreq, now);
          lGain.gain.setValueAtTime(0.028, now);
          lGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          lOsc.connect(lGain);
          lGain.connect(ctx.destination);
          lOsc.start(now);
          lOsc.stop(now + 0.14);
        }
        this.step += 1;
      }, 175);
    }

    stop() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }
  }

  const bgm = new BattleBGM();

  // JoJo Arcade Voice Announcer (All voices ON except Dramatic Finish!)
  // Voice-off is stored separately from SFX mute and BGM: turning voice off
  // silences only these spoken lines (and cancels any line still talking).
  const VOICE_KEY = "bf-voice-enabled";
  let voiceStored = null;
  try { voiceStored = localStorage.getItem(VOICE_KEY); } catch {}
  const voice = {
    enabled: voiceStored !== "0",
    speak(text, pitch = 0.85, rate = 1.18) {
      if (!this.enabled || sfx.muted || typeof window.speechSynthesis === "undefined") return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US";
        u.pitch = pitch;
        u.rate = rate;
        u.volume = 0.78;
        window.speechSynthesis.speak(u);
      } catch {
        // Ignore browser speech restriction
      }
    },
  };

  let impactFlashTimeout = null;
  function triggerImpactFlash(ms = 90) {
    const wrap = canvas.parentElement;
    if (!wrap) return;
    wrap.classList.add("impact-flash");
    if (impactFlashTimeout) clearTimeout(impactFlashTimeout);
    impactFlashTimeout = setTimeout(() => wrap.classList.remove("impact-flash"), ms);
  }

  // Lazy On-Demand Loader for All 6 Optimized Power-of-Two JoJo Stage Backdrops (~90KB each!)
  const STAGE_ORDER = ["cairo", "morioh", "colosseum", "mansion", "prison", "canaveral"];
  const stageImages = {};
  function getStageImage(stId) {
    const key = stId === "dreamworld" || STAGE_ORDER.includes(stId) ? stId : "cairo";
    if (!stageImages[key]) {
      const img = new Image();
      img.decoding = "async";
      img.src = `assets/stages_opt/stage-${key}.jpg`;
      stageImages[key] = img;
    }
    return stageImages[key];
  }

  // ===== DOM REFERENCES =====
  const appEl = document.getElementById("app");
  const homeHubScreen = document.getElementById("homeHubScreen");
  const hubPlayBtn = document.getElementById("hubPlayBtn");
  const hubStoryBtn = document.getElementById("hubStoryBtn");
  const hubRoomBtn = document.getElementById("hubRoomBtn");
  const hubQuickFightBtn = document.getElementById("hubQuickFightBtn");
  const statWinsEl = document.getElementById("statWins");
  const hubRankBadge = document.getElementById("hubRankBadge");
  const statStreakEl = document.getElementById("statStreak");
  const statP3El = document.getElementById("statP3");
  const statP4El = document.getElementById("statP4");
  const statP5El = document.getElementById("statP5");
  const statP6El = document.getElementById("statP6");
  const statFinEl = document.getElementById("statFin");
  const practiceBar = document.getElementById("practiceBar");
  const pracComboDmgEl = document.getElementById("pracComboDmg");
  const pracMaxComboEl = document.getElementById("pracMaxCombo");
  const pracMaxMeterBtn = document.getElementById("pracMaxMeterBtn");
  const pracLowHpBtn = document.getElementById("pracLowHpBtn");
  const pracResetBtn = document.getElementById("pracResetBtn");
  const introBanterBar = document.getElementById("introBanterBar");
  const banterP1El = document.getElementById("banterP1");
  const banterP2El = document.getElementById("banterP2");
  const rosterSearchEl = document.getElementById("rosterSearch");
  const fullscreenHubBtn = document.getElementById("fullscreenHubBtn");
  const backToHubBtn = document.getElementById("backToHubBtn");
  const menuScreen = document.getElementById("menuScreen");
  const menuStageBg = document.getElementById("menuStageBg");
  const standardMenuLayout = document.getElementById("standardMenuLayout");
  const storyPanel = document.getElementById("storyPanel");
  const storyPartSelect = document.getElementById("storyPartSelect");
  const storyProgressText = document.getElementById("storyProgressText");
  const storyChapterList = document.getElementById("storyChapterList");
  const storyChapterMeta = document.getElementById("storyChapterMeta");
  const storyChapterTitle = document.getElementById("storyChapterTitle");
  const storyHeroImg = document.getElementById("storyHeroImg");
  const storyHeroName = document.getElementById("storyHeroName");
  const storyEnemyImg = document.getElementById("storyEnemyImg");
  const storyEnemyName = document.getElementById("storyEnemyName");
  const storySummaryBox = document.getElementById("storySummaryBox");
  const storyHeroQuote = document.getElementById("storyHeroQuote");
  const storyEnemyQuote = document.getElementById("storyEnemyQuote");
  const startStoryChapterBtn = document.getElementById("startStoryChapterBtn");
  const vnCutsceneOverlay = document.getElementById("vnCutsceneOverlay");
  const vnStageCamera = document.getElementById("vnStageCamera");
  const vnFxCanvas = document.getElementById("vnFxCanvas");
  const vnFxCtx = vnFxCanvas ? vnFxCanvas.getContext("2d") : null;
  const vnTbcStamp = document.getElementById("vnTbcStamp");
  const vnBg = document.getElementById("vnBg");
  const vnCgImg = document.getElementById("vnCgImg");
  const vnChMeta = document.getElementById("vnChMeta");
  const vnChTitle = document.getElementById("vnChTitle");
  const vnLineCounter = document.getElementById("vnLineCounter");
  const vnPrevBtn = document.getElementById("vnPrevBtn");
  const vnAutoBtn = document.getElementById("vnAutoBtn");
  const vnSkipBtn = document.getElementById("vnSkipBtn");
  const vnActors = document.getElementById("vnActors");
  const vnHeroWrap = document.getElementById("vnHeroWrap");
  const vnHeroImg = document.getElementById("vnHeroImg");
  const vnHeroStand = document.getElementById("vnHeroStand");
  const vnEnemyWrap = document.getElementById("vnEnemyWrap");
  const vnEnemyImg = document.getElementById("vnEnemyImg");
  const vnEnemyStand = document.getElementById("vnEnemyStand");
  const vnDialogueBox = document.getElementById("vnDialogueBox");
  const vnSpeakerTag = document.getElementById("vnSpeakerTag");
  const vnDialogueText = document.getElementById("vnDialogueText");
  const vnNextHint = document.getElementById("vnNextHint");
  const battleScreen = document.getElementById("battleScreen");
  const rosterGrid = document.getElementById("rosterGrid");
  const partFilterEl = document.getElementById("partFilter");
  const pickIndicator = document.getElementById("pickIndicator");
  const pickP1Box = document.getElementById("pickP1Box");
  const pickP2Box = document.getElementById("pickP2Box");
  const previewP1Img = document.getElementById("previewP1Img");
  const previewP1Stand = document.getElementById("previewP1Stand");
  const previewP1Rand = document.getElementById("previewP1Rand");
  const previewP1Name = document.getElementById("previewP1Name");
  const previewP1StandName = document.getElementById("previewP1StandName");
  const previewP2Img = document.getElementById("previewP2Img");
  const previewP2Stand = document.getElementById("previewP2Stand");
  const previewP2Rand = document.getElementById("previewP2Rand");
  const previewP2Name = document.getElementById("previewP2Name");
  const previewP2StandName = document.getElementById("previewP2StandName");
  const homeMovesStrip = document.getElementById("homeMovesStrip");
  const opponentPills = document.getElementById("opponentPills");
  const opponentRow = document.getElementById("opponentRow");
  const oppLabel = document.getElementById("oppLabel");
  const controlsLegend = document.getElementById("controlsLegend");
  const modeSelect = document.getElementById("modeSelect");
  const diffSelect = document.getElementById("diffSelect");
  const stageSelect = document.getElementById("stageSelect");
  const hazardToggleBtn = document.getElementById("hazardToggleBtn");
  const startFightBtn = document.getElementById("startFightBtn");
  const localMenuActions = document.getElementById("localMenuActions");
  const roomPanel = document.getElementById("roomPanel");
  const createRoomBtn = document.getElementById("createRoomBtn");
  const roomCodeInput = document.getElementById("roomCodeInput");
  const joinRoomBtn = document.getElementById("joinRoomBtn");
  const roomStatusBox = document.getElementById("roomStatusBox");
  const roomStatusText = document.getElementById("roomStatusText");
  const roomCodeDisplay = document.getElementById("roomCodeDisplay");
  const shareLinkBtn = document.getElementById("shareLinkBtn");
  const copyCodeBtn = document.getElementById("copyCodeBtn");
  const cancelRoomBtn = document.getElementById("cancelRoomBtn");
  const refreshRoomsBtn = document.getElementById("refreshRoomsBtn");
  const openRoomsList = document.getElementById("openRoomsList");

  const threeCanvas = document.getElementById("threeCanvas");
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const renderer3d = window.JoJo3DRenderer ? new window.JoJo3DRenderer(threeCanvas) : null;
  const PERF_DPR_INITIAL = window.matchMedia && window.matchMedia("(pointer: coarse)").matches ? 1.5 : 2;
  // Performance Mode (toggle on home menu + HUD, stored on this phone):
  // DPR cap 1, fewer particles/effects, no glow blur. Visual only - damage,
  // timing and online sync are unchanged, and it is never sent to the peer.
  const PERF_KEY = "bf-perf-mode";
  let perfMode = false;
  try { perfMode = localStorage.getItem(PERF_KEY) === "1"; } catch {}
  let perfDprCap = perfMode ? 1 : PERF_DPR_INITIAL;
  let perfFrameWindowStart = 0;
  let perfFrameCount = 0;
  let perfFrameAccumMs = 0;
  let hudCacheKey = "";
  let use3D = Boolean(renderer3d && renderer3d.enabled);
  // Phones can lose the WebGL context under GPU/memory pressure. Without this,
  // Three.js leaves a permanently black 3D canvas. Fall back to the 2D renderer
  // (same fight, same HUD) instead of a black screen.
  if (threeCanvas) {
    threeCanvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      console.warn("3D WebGL context lost - falling back to 2D");
      if (renderer3d) renderer3d.enabled = false;
      use3D = false;
      if (toggle3dBtn) toggle3dBtn.textContent = "2D";
    });
  }

  const p1AvatarEl = document.getElementById("p1Avatar");
  const p2AvatarEl = document.getElementById("p2Avatar");
  const p1HpWrap = document.getElementById("p1HpWrap");
  const p2HpWrap = document.getElementById("p2HpWrap");
  const p1NameEl = document.getElementById("p1Name");
  const p2NameEl = document.getElementById("p2Name");
  const p1RoundsEl = document.getElementById("p1Rounds");
  const p2RoundsEl = document.getElementById("p2Rounds");
  const p1HpEl = document.getElementById("p1Hp");
  const p2HpEl = document.getElementById("p2Hp");
  const p1HpLagEl = document.getElementById("p1HpLag");
  const p2HpLagEl = document.getElementById("p2HpLag");
  const p1StandEl = document.getElementById("p1Stand");
  const p2StandEl = document.getElementById("p2Stand");
  const p1StandLabel = document.getElementById("p1StandLabel");
  const p2StandLabel = document.getElementById("p2StandLabel");
  const timerDisplay = document.getElementById("timerDisplay");
  const stageBadge = document.getElementById("stageBadge");
  const movesBtn = document.getElementById("movesBtn");
  const bgmBtn = document.getElementById("bgmBtn");
  const toggle3dBtn = document.getElementById("toggle3dBtn");
  const fullscreenMenuBtn = document.getElementById("fullscreenMenuBtn");
  const fullscreenHudBtn = document.getElementById("fullscreenHudBtn");
  const muteBtn = document.getElementById("muteBtn");
  const perfToggleBtn = document.getElementById("perfToggleBtn");
  const voiceToggleBtn = document.getElementById("voiceToggleBtn");
  const perfHudBtn = document.getElementById("perfHudBtn");
  const voiceHudBtn = document.getElementById("voiceHudBtn");

  function applyPerfMode(save = true) {
    perfDprCap = perfMode ? 1 : PERF_DPR_INITIAL;
    if (perfToggleBtn) {
      perfToggleBtn.textContent = perfMode ? "\u26a1 PERF MODE: ON" : "\u26a1 PERF MODE: OFF";
      perfToggleBtn.classList.toggle("active", perfMode);
      perfToggleBtn.setAttribute("aria-pressed", String(perfMode));
    }
    if (perfHudBtn) {
      perfHudBtn.classList.toggle("toggle-on", perfMode);
      perfHudBtn.title = perfMode ? "Performance Mode ON (tap to turn off)" : "Toggle Performance Mode";
      perfHudBtn.setAttribute("aria-pressed", String(perfMode));
    }
    if (save) { try { localStorage.setItem(PERF_KEY, perfMode ? "1" : "0"); } catch {} }
    resizeCanvas();
  }

  function setVoiceEnabled(on, save = true) {
    voice.enabled = Boolean(on);
    if (!voice.enabled) {
      try { if (typeof window.speechSynthesis !== "undefined") window.speechSynthesis.cancel(); } catch {}
    }
    if (voiceToggleBtn) {
      voiceToggleBtn.textContent = voice.enabled ? "\ud83c\udf99\ufe0f VOICE: ON" : "\ud83c\udf99\ufe0f VOICE: OFF";
      voiceToggleBtn.classList.toggle("active", voice.enabled);
      voiceToggleBtn.setAttribute("aria-pressed", String(voice.enabled));
    }
    if (voiceHudBtn) {
      voiceHudBtn.textContent = voice.enabled ? "\ud83c\udf99\ufe0f" : "\ud83d\udd07";
      voiceHudBtn.classList.toggle("toggled-off", !voice.enabled);
      voiceHudBtn.title = voice.enabled ? "Voice Announcer ON (tap to turn off)" : "Voice Announcer OFF (tap to turn on)";
      voiceHudBtn.setAttribute("aria-pressed", String(voice.enabled));
    }
    if (save) { try { localStorage.setItem(VOICE_KEY, voice.enabled ? "1" : "0"); } catch {} }
  }
  applyPerfMode(false);
  setVoiceEnabled(voice.enabled, false);
  const backMenuBtn = document.getElementById("backMenuBtn");
  const movesModal = document.getElementById("movesModal");
  const movesPortrait = document.getElementById("movesPortrait");
  const movesCharTitle = document.getElementById("movesCharTitle");
  const movesBody = document.getElementById("movesBody");
  const closeMovesBtn = document.getElementById("closeMovesBtn");

  const cutinBanner = document.getElementById("cutinBanner");
  const cutinImg = document.getElementById("cutinImg");
  const cutinStandImg = document.getElementById("cutinStandImg");
  const cutinStand = document.getElementById("cutinStand");
  const cutinTitle = document.getElementById("cutinTitle");
  let cutinTimer = null;

  function showCutIn(cfg, title, durationMs = 1150, standOverride = null) {
    if (!cutinBanner || !cfg) return;
    // Hide center banner so Cut-In NEVER overlaps with duplicate text!
    bannerOverlay.classList.add("hidden");
    const isKarsUltimateCut = cfg.id === "kars" && standOverride === "kars_ult";
    const fEntry = window.JoJoSprites ? window.JoJoSprites.get(cfg.id, isKarsUltimateCut) : null;
    if (fEntry && window.JoJoSprites) {
      window.JoJoSprites.bindImg(cutinImg, fEntry);
    } else {
      cutinImg.src = `assets/fighters_opt/${cfg.id}.webp`;
    }
    const standForm =
      standOverride === true || standOverride === "chariot_requiem"
        ? "requiem"
        : standOverride === "ger"
        ? "ger"
        : standOverride === "cmoon"
        ? "cmoon"
        : standOverride === "mih"
        ? "mih"
        : false;
    const sEntry = window.JoJoSprites ? window.JoJoSprites.getStand(cfg.id, standForm) : null;
    if (cutinStandImg) {
      if (sEntry) {
        cutinStandImg.classList.remove("hidden");
        window.JoJoSprites.bindImg(cutinStandImg, sEntry);
      } else {
        cutinStandImg.classList.add("hidden");
      }
    }
    let standTitle = isKarsUltimateCut ? "ULTIMATE LIFEFORM" : cfg.standName;
    if (cfg.id === "polnareff" && (standOverride === true || standOverride === "chariot_requiem")) {
      standTitle = "CHARIOT REQUIEM";
    } else if (cfg.id === "giorno" && standOverride === "ger") {
      standTitle = "GOLD EXPERIENCE REQUIEM";
    } else if (cfg.id === "pucci") {
      standTitle = standOverride === "cmoon" ? "C-MOON" : standOverride === "mih" ? "MADE IN HEAVEN" : "WHITESNAKE";
    }
    cutinStand.textContent = `ゴゴゴ ${standTitle} ゴゴゴ`;
    cutinTitle.textContent = title;
    cutinBanner.classList.remove("hidden");
    if (cutinTimer) clearTimeout(cutinTimer);
    cutinTimer = setTimeout(() => {
      cutinBanner.classList.add("hidden");
    }, durationMs);
  }

  const bannerOverlay = document.getElementById("bannerOverlay");
  const bannerSub = document.getElementById("bannerSub");
  const bannerMain = document.getElementById("bannerMain");

  const resultModal = document.getElementById("resultModal");
  const finisherBadge = document.getElementById("finisherBadge");
  const resultTitle = document.getElementById("resultTitle");
  const resultSub = document.getElementById("resultSub");
  const resultStats = document.getElementById("resultStats");
  const rematchBtn = document.getElementById("rematchBtn");
  const nextStageBtn = document.getElementById("nextStageBtn");
  const resultMenuBtn = document.getElementById("resultMenuBtn");

  const btnMove1 = document.getElementById("btnMove1");
  const btnMove2 = document.getElementById("btnMove2");
  const btnMove3 = document.getElementById("btnMove3");
  const btnMove4 = document.getElementById("btnMove4");
  const nameMove1 = document.getElementById("nameMove1");
  const nameMove2 = document.getElementById("nameMove2");
  const nameMove3 = document.getElementById("nameMove3");
  const nameMove4 = document.getElementById("nameMove4");
  const cdMove1 = document.getElementById("cdMove1");
  const cdMove2 = document.getElementById("cdMove2");
  const cdMove3 = document.getElementById("cdMove3");
  const cdMove4 = document.getElementById("cdMove4");
  const btnBlockEvade = document.getElementById("btnBlockEvade");
  const btnStandToggle = document.getElementById("btnStandToggle");
  const btnUlt = document.getElementById("btnUlt");
  const touchControls = document.getElementById("touchControls");
  const p2TouchControls = document.getElementById("p2TouchControls");
  const btnP1M1 = document.getElementById("btnP1M1");
  const btnP1M2 = document.getElementById("btnP1M2");
  const btnP1M3 = document.getElementById("btnP1M3");
  const btnP1M4 = document.getElementById("btnP1M4");
  const btnP1Stand2P = document.getElementById("btnP1Stand2P");
  const btnP1Ult2P = document.getElementById("btnP1Ult2P");
  const btnP2M1 = document.getElementById("btnP2M1");
  const btnP2M2 = document.getElementById("btnP2M2");
  const btnP2M3 = document.getElementById("btnP2M3");
  const btnP2M4 = document.getElementById("btnP2M4");
  const btnP2Stand2P = document.getElementById("btnP2Stand2P");
  const btnP2Ult = document.getElementById("btnP2Ult");

  // ===== GAME STATE =====
  const ARENA_W = 960;
  const ARENA_H = 480;
  const GROUND_Y = 415;
  const GRAVITY = 1550;

  let selectedPlayer = "jotaro";
  let selectedOpponent = "dio";
  let activeP1Char = "jotaro";
  let activeP2Char = "dio";
  let selectedStage = "cairo"; // "cairo" | "morioh" | "colosseum" | "mansion" | "prison" | "canaveral"
  let hazardsEnabled = true;
  let activePartFilter = "all"; // "all" | "12" | "3" | "4" | "5" | "6"
  let rosterSearchQuery = "";
  let pickingSide = 1; // 1 = picking P1, 2 = picking Rival/P2

  // Persistent Crusader Profile Stats (Wins, Streak, Finishers Discovered!)
  const PROFILE_KEY = "jojo_crusader_profile_v1";
  // Static hosts (e.g. GitHub Pages) have no /api server: progress stays in
  // localStorage and online rooms need server.js running on a Node host.
  const IS_STATIC_HOST = /(^|\.)github\.io$/i.test(location.hostname);
  // GitHub Pages is static, so room requests go to the deployed server.js.
  // Progress stays local-only on the static host (guarded by IS_STATIC_HOST).
  const API_BASE = IS_STATIC_HOST ? "https://jojo-stand-fighter.onrender.com" : "";
  function apiUrl(path) { return API_BASE + path; }
  const SERVER_OFFLINE_MSG =
    "Online server is asleep or offline — wait a bit and tap CREATE again. Local Play and Story work here!";
  let profile = { wins: 0, streak: 0, bestStreak: 0, finishersSeen: [] };
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) profile = { ...profile, ...JSON.parse(raw) };
  } catch {}

  function pushProgressToServer() {
    if (IS_STATIC_HOST) return;
    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        progress: {
          storyClearedMap,
          profile,
          savedAt: Date.now(),
        },
      }),
      keepalive: true,
    }).catch(() => {});
  }

  function saveProfile() {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch {}
    pushProgressToServer();
  }

  function updateHubStats() {
    if (statWinsEl) statWinsEl.textContent = profile.wins || 0;
    if (hubRankBadge) {
      const score = (profile.wins || 0) + (storyClearedMap["3"] || 0) * 2 + (storyClearedMap["4"] || 0) * 2;
      const rank =
        score >= 90
          ? "✨ OVER HEAVEN"
          : score >= 60
          ? "👑 REQUIEM MASTER"
          : score >= 35
          ? "🐞 PASSIONE CAPO"
          : score >= 18
          ? "💎 MORIOH GUARD"
          : score >= 6
          ? "⚔️ CRUSADER"
          : "🥉 STAND ROOKIE";
      hubRankBadge.textContent = rank;
    }
    if (statStreakEl) statStreakEl.textContent = `${profile.streak || 0} (Best ${profile.bestStreak || 0})`;
    if (statP3El) statP3El.textContent = `${Math.min(storyClearedMap["3"] || 0, (window.JOJO_PART3_STORY || []).length)}/${(window.JOJO_PART3_STORY || []).length}`;
    if (statP4El) statP4El.textContent = `${Math.min(storyClearedMap["4"] || 0, (window.JOJO_PART4_STORY || []).length)}/${(window.JOJO_PART4_STORY || []).length}`;
    if (statP5El) statP5El.textContent = `${Math.min(storyClearedMap["5"] || 0, (window.JOJO_PART5_STORY || []).length)}/${(window.JOJO_PART5_STORY || []).length}`;
    if (statP6El) statP6El.textContent = `${Math.min(storyClearedMap["6"] || 0, (window.JOJO_PART6_STORY || []).length)}/${(window.JOJO_PART6_STORY || []).length}`;
    if (statFinEl) statFinEl.textContent = (profile.finishersSeen || []).length;
  }

  const RIVAL_INTROS = {
    "jotaro:dio": "Ho? You're approaching me, Jotaro?!",
    "dio:jotaro": "I can't beat the crap out of you without getting closer.",
    "josuke:kira": "You won't hide in Morioh anymore, Kira!",
    "kira:josuke": "I only want a quiet life, Josuke Higashikata...",
    "giorno:diavolo": "I, Giorno Giovanna, have a dream!",
    "diavolo:giorno": "Only the result remains, Giorno Giovanna!",
    "jolyne:pucci": "I'm breaking free of the Stone Ocean, Pucci!",
    "pucci:jolyne": "Do you believe in gravity, Jolyne Cujoh?",
    "polnareff:vanillaice": "This thrust is for Avdol and Iggy!!",
    "jonathan:dio": "My heart resonates! Sunlight Yellow Overdrive!",
    "joseph:kars": "Your next line is: 'Impossible, JoJo!'",
    "kakyoin:dio": "No one can just deflect the Emerald Splash!",
    "iggy:petshop": "The Fool's sand won't freeze today!",
    "rohan:josuke": "Daga kotowaru — I REFUSE!",
    "bucciarati:diavolo": "My resolve will never break—Arrivederci!",
    "weather:pucci": "Brother... Heavy Weather ends your Heaven!",
  };

  const VERSIONED_ROSTER_THUMBS = new Set([
    "abbacchio", "fugo", "risotto", "prosciutto", "ghiaccio", "cioccolata",
    "ff", "anasui", "langrangler", "rikiel",
  ]);

  const CHAR_PARTS = {
    jonathan: "12", kars: "12", caesar: "12",
    jotaro: "3", dio: "3", joseph: "3", avdol: "3", kakyoin: "3", polnareff: "3",
    iggy: "3", holhorse: "3", grayfly: "3", petshop: "3", mariah: "3", anubis: "3",
    steelydan: "3", arabiafats: "3", vanillaice: "3",
    ndoul: "3", jgeil: "3", enya: "3", devo: "3", rubbersoul: "3",
    alessi: "3", midler: "3", darby: "3", terence: "3", tennille: "3",
    death13: "3", cameo: "3", zz: "3", forever: "3", nena: "3", oingoboingo: "3", kennyg: "3",
    josuke: "4", kira: "4", rohan: "4", okuyasu: "4", keicho: "4", koichi: "4",
    akira: "4", yukako: "4", shigechi: "4", yuya: "4", angelo: "4",
    hazamada: "4", terunosuke: "4", mikitaka: "4", toyohiro: "4", tamami: "4",
    tonio: "4", aya: "4", ken: "4", cheaptrick: "4", ratt: "4", straycat: "4", yoshihiro: "4",
    giorno: "5", diavolo: "5", bucciarati: "5", mista: "5", narancia: "5", trish: "5",
    abbacchio: "5", fugo: "5", risotto: "5", prosciutto: "5", ghiaccio: "5", cioccolata: "5",
    jolyne: "6", pucci: "6", weather: "6", ermes: "6",
    ff: "6", anasui: "6", langrangler: "6", rikiel: "6",
  };

  // Part 3 & Part 4 Story Progress (saved separately in localStorage!)
  const STORY_KEYS = { "3": "jojo_p3_story_cleared_v1", "4": "jojo_p4_story_cleared_v1", "5": "jojo_p5_story_cleared_v1", "6": "jojo_p6_story_cleared_v1" };
  let activeStoryPart = "3"; // "3" | "4"
  const storyClearedMap = { "3": 0, "4": 0, "5": 0, "6": 0 };
  try {
    storyClearedMap["3"] = Math.max(0, Number(localStorage.getItem(STORY_KEYS["3"]) || 0));
    storyClearedMap["4"] = Math.max(0, Number(localStorage.getItem(STORY_KEYS["4"]) || 0));
    storyClearedMap["5"] = Math.max(0, Number(localStorage.getItem(STORY_KEYS["5"]) || 0));
    storyClearedMap["6"] = Math.max(0, Number(localStorage.getItem(STORY_KEYS["6"]) || 0));
  } catch {}
  let selectedStoryIdx = 0;
  let activeStoryChapter = null;

  function getActiveStoryChapters() {
    return { "3": window.JOJO_PART3_STORY || [], "4": window.JOJO_PART4_STORY || [], "5": window.JOJO_PART5_STORY || [], "6": window.JOJO_PART6_STORY || [] }[activeStoryPart] || window.JOJO_PART3_STORY || [];
  }

  function saveStoryProgress() {
    try {
      for (const k of Object.keys(STORY_KEYS)) {
        localStorage.setItem(STORY_KEYS[k], String(storyClearedMap[k] || 0));
      }
    } catch {}
    pushProgressToServer();
    updateHubStats();
  }

  async function loadProgressFromServer() {
    if (IS_STATIC_HOST) return;
    try {
      const res = await fetch("/api/progress", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const prog = data && data.progress;
      if (!prog) return;
      if (prog.storyClearedMap) {
        storyClearedMap["3"] = Math.max(storyClearedMap["3"] || 0, Number(prog.storyClearedMap["3"] || 0));
        storyClearedMap["4"] = Math.max(storyClearedMap["4"] || 0, Number(prog.storyClearedMap["4"] || 0));
        storyClearedMap["5"] = Math.max(storyClearedMap["5"] || 0, Number(prog.storyClearedMap["5"] || 0));
        storyClearedMap["6"] = Math.max(storyClearedMap["6"] || 0, Number(prog.storyClearedMap["6"] || 0));
      }
      if (prog.profile) {
        profile.wins = Math.max(profile.wins || 0, Number(prog.profile.wins || 0));
        profile.bestStreak = Math.max(profile.bestStreak || 0, Number(prog.profile.bestStreak || 0));
        profile.streak = Number(prog.profile.streak ?? profile.streak ?? 0);
        const mergedFin = new Set([...(profile.finishersSeen || []), ...(prog.profile.finishersSeen || [])]);
        profile.finishersSeen = [...mergedFin];
      }
      updateHubStats();
      if (gameMode === "story") renderStoryMenu();
    } catch {}
  }

  function renderStoryMenu() {
    const chapters = getActiveStoryChapters();
    if (!chapters.length) return;
    const cleared = storyClearedMap[activeStoryPart] || 0;
    if (selectedStoryIdx >= chapters.length || selectedStoryIdx > cleared) {
      selectedStoryIdx = Math.min(cleared, chapters.length - 1);
    }
    if (storyPartSelect) {
      for (const b of storyPartSelect.querySelectorAll(".pill")) {
        b.classList.toggle("active", b.dataset.spart === activeStoryPart);
      }
    }
    storyProgressText.textContent = `${Math.min(cleared, chapters.length)}/${chapters.length} CLEARED`;
    storyChapterList.innerHTML = "";

    chapters.forEach((c, idx) => {
      const unlocked = idx <= cleared;
      const done = idx < cleared;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "story-ch-item" + (idx === selectedStoryIdx ? " selected" : "") + (!unlocked ? " locked" : "");
      btn.innerHTML = `
        <span>Ch.${c.ch} · ${c.title}</span>
        <span class="story-ch-tag ${done ? "done" : ""}">${done ? "✓ CLEAR" : unlocked ? "PLAY" : "🔒"}</span>
      `;
      btn.addEventListener("click", () => {
        if (!unlocked) return;
        selectedStoryIdx = idx;
        renderStoryMenu();
      });
      storyChapterList.appendChild(btn);
    });

    const cur = chapters[selectedStoryIdx] || chapters[0];
    const hCfg = ROSTER[cur.hero] || ROSTER.jotaro;
    const eCfg = ROSTER[cur.enemy] || ROSTER.dio;
    if (menuStageBg) menuStageBg.style.backgroundImage = `url("assets/stages_opt/stage-${cur.stage}.jpg")`;
    storyChapterMeta.textContent = `PART ${activeStoryPart} · CHAPTER ${cur.ch} / ${chapters.length} · ${cur.location.toUpperCase()}`;
    storyChapterTitle.textContent = cur.title;
    storyHeroImg.src = `assets/fighters_opt/${hCfg.id}.webp`;
    storyHeroName.textContent = `${hCfg.name} (${hCfg.standName})`;
    storyEnemyImg.src = `assets/fighters_opt/${eCfg.id}.webp`;
    storyEnemyName.textContent = `${eCfg.name} (${eCfg.standName})${cur.bossHp ? " · BOSS" : ""}`;
    if (storySummaryBox) {
      const firstNarr = (cur.intro || []).find((x) => x.s === "narrator")?.t || `${hCfg.name} faces ${eCfg.name}'s ${eCfg.standName} in ${cur.location}.`;
      storySummaryBox.textContent = `📖 ${firstNarr} (Enemy Stand: ${eCfg.standName} — ${eCfg.heavyDesc})`;
    }
    storyHeroQuote.textContent = `${hCfg.name}: "${cur.heroLine}"`;
    storyEnemyQuote.textContent = `${eCfg.name}: "${cur.enemyLine}"`;
    startStoryChapterBtn.textContent = `⚔️ PLAY CHAPTER ${cur.ch}: ${cur.title.toUpperCase()}`;
  }

  const HAS_STAND_ART = new Set([
    "jotaro", "dio", "josuke", "giorno", "kira", "polnareff", "diavolo", "avdol", "kakyoin",
    "pucci", "jolyne", "petshop", "mariah", "anubis", "steelydan", "arabiafats", "iggy",
    "holhorse", "grayfly", "rohan", "okuyasu", "keicho", "trish", "bucciarati", "mista",
    "narancia", "koichi", "weather", "vanillaice", "ermes",
    "abbacchio", "fugo", "risotto", "prosciutto", "ghiaccio", "cioccolata", "ff", "anasui", "langrangler", "rikiel",
  ]);

  function resolveFighterId(choice, avoidId = null) {
    if (choice && choice !== "random" && ROSTER[choice]) return choice;
    const pool = avoidId ? ROSTER_ORDER.filter((x) => x !== avoidId) : ROSTER_ORDER;
    return pool[Math.floor(Math.random() * pool.length)] || "jotaro";
  }
  let gameMode = "vs"; // "vs" | "2p" | "online" | "arcade" | "practice" | "survival"
  let difficulty = "normal"; // "easy" | "normal" | "bizarre"
  let isPaused = false;
  let arcadeQueue = [];
  let arcadeStageIdx = 0;

  // ===== SURVIVAL MODE (local CPU endless waves) =====
  const SURVIVAL_BEST_KEY = "bf_survival_best_wave";
  const survival = { wave: 1, beaten: 0, time: 0, lastOpponent: null, carryHp: null, pendingNext: false, baseDifficulty: "normal", best: 0 };
  let survivalDiff = null;
  try { survival.best = Number(localStorage.getItem(SURVIVAL_BEST_KEY)) || 0; } catch (e) {}
  function survivalSaveBest() {
    if (survival.beaten > survival.best) {
      survival.best = survival.beaten;
      try { localStorage.setItem(SURVIVAL_BEST_KEY, String(survival.best)); } catch (e) {}
    }
  }
  function survivalFmtTime(t) {
    const sec = Math.floor(t || 0);
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }
  function survivalDiffForWave(wave) {
    const levels = ["easy", "normal", "bizarre"];
    const baseIdx = Math.max(0, levels.indexOf(survival.baseDifficulty));
    const idx = Math.min(2, baseIdx + Math.floor(Math.max(0, wave - 1) / 3));
    return levels[idx];
  }
  function pickSurvivalOpponent() {
    const pool = ROSTER_ORDER.filter((x) => x !== activeP1Char && x !== survival.lastOpponent);
    const pick = pool[Math.floor(Math.random() * pool.length)] || resolveFighterId("random", activeP1Char);
    survival.lastOpponent = pick;
    return pick;
  }
  function resetSurvivalRun() {
    survival.wave = 1;
    survival.beaten = 0;
    survival.time = 0;
    survival.lastOpponent = null;
    survival.carryHp = null;
    survival.pendingNext = false;
    survival.baseDifficulty = difficulty;
    survivalDiff = survivalDiffForWave(1);
  }

  // ===== HUB NAVIGATION (bound early on purpose) =====
  // The home hub is static HTML, so it renders even if a later init step in
  // this ~11k-line script throws on a phone (GPU/audio/WebView quirks).
  // Binding these handlers here - right after every declaration they need
  // (DOM refs, sfx, selected fighters/stage, gameMode) and long before the
  // heavy battle/input/net setup - means a later init failure can no longer
  // leave the visible home screen with dead buttons. openSubMenu,
  // renderMenu and startNewMatch are function declarations (hoisted), and
  // click handlers only fire after this script task finishes, so every
  // const/let they touch is initialized by tap time.
  hubPlayBtn.addEventListener("click", () => openSubMenu("vs"));
  hubStoryBtn.addEventListener("click", () => openSubMenu("story"));
  hubRoomBtn.addEventListener("click", () => openSubMenu("online"));
  if (hubQuickFightBtn) {
    hubQuickFightBtn.addEventListener("click", () => {
      try { sfx.ensure(); } catch (e) { console.warn("audio init skipped", e); }
      gameMode = "vs";
      selectedPlayer = "random";
      selectedOpponent = "random";
      selectedStage = STAGE_ORDER[Math.floor(Math.random() * STAGE_ORDER.length)];
      homeHubScreen.classList.add("hidden");
      startNewMatch();
    });
  }

  let match = null;
  let animFrameId = null;
  let lastTime = 0;

  // Online Room Multiplayer State
  const net = {
    active: false,
    role: 0, // 1 = Host, 2 = Guest
    code: "",
    es: null,
    syncTimer: 0,
    lastP2Payload: "",
    pendingFx: [],
    startKey: "", // code|p1Char|p2Char of the match already started (duplicate-start guard)
    lastPeerMsgAt: 0,
    peerLeftAt: 0,
    pollInterval: null,
    _connSeq: 0,
  };

  function queueNetFx(ev) {
    if (net.active && net.role === 1) {
      net.pendingFx.push(ev);
    }
  }

  const makeBlankInput = () => ({
    left: false,
    right: false,
    jump: false,
    block: false,
    standToggle: false,
    light: false,
    heavy: false,
    skill2: false,
    special: false,
    skill4: false,
    ult: false,
  });

  const makeBlankPressed = () => ({
    jump: false,
    standToggle: false,
    light: false,
    heavy: false,
    skill2: false,
    special: false,
    skill4: false,
    ult: false,
  });

  const inputs = { 1: makeBlankInput(), 2: makeBlankInput() };
  const pressed = { 1: makeBlankPressed(), 2: makeBlankPressed() };

  function renderVSShowcaseSlot(choice, imgEl, standEl, randEl, nameEl, standNameEl) {
    if (choice === "random" || !ROSTER[choice]) {
      imgEl.classList.add("hidden");
      standEl.classList.add("hidden");
      randEl.classList.remove("hidden");
      nameEl.textContent = "RANDOM";
      standNameEl.textContent = "MYSTERY STAND";
      return;
    }
    const c = ROSTER[choice];
    randEl.classList.add("hidden");
    imgEl.classList.remove("hidden");
    imgEl.src = `assets/fighters_opt/${c.id}.webp`;
    nameEl.textContent = c.name;
    standNameEl.textContent = c.standName;

    if (HAS_STAND_ART.has(c.id)) {
      const standFile = c.id === "pucci" ? "whitesnake" : c.id;
      standEl.src = `assets/stands_opt/${standFile}.webp`;
      standEl.classList.remove("hidden");
    } else {
      standEl.classList.add("hidden");
    }
  }

  // ===== CONSOLE SUB-MENU UI =====
  function renderMenu() {
    const isStory = gameMode === "story";
    const isOnline = gameMode === "online";
    if (modeSelect) modeSelect.classList.toggle("hidden", isStory || isOnline);
    if (storyPanel) storyPanel.classList.toggle("hidden", !isStory);
    if (standardMenuLayout) standardMenuLayout.classList.toggle("hidden", isStory);
    if (isStory) {
      renderStoryMenu();
      return;
    }
    const p2Disabled = gameMode === "arcade" || gameMode === "survival" || isOnline;
    if (p2Disabled) pickingSide = 1;

    // Live Stage Backdrop behind the Home Screen!
    if (menuStageBg) {
      menuStageBg.style.backgroundImage = `url("assets/stages_opt/stage-${selectedStage}.jpg")`;
    }

    // Update Live P1 vs P2 Showcase Cards
    renderVSShowcaseSlot(selectedPlayer, previewP1Img, previewP1Stand, previewP1Rand, previewP1Name, previewP1StandName);
    if (gameMode === "arcade") {
      previewP2Img.classList.add("hidden");
      previewP2Stand.classList.add("hidden");
      previewP2Rand.classList.remove("hidden");
      previewP2Rand.textContent = "🏆";
      previewP2Name.textContent = "8-STAGE TOWER";
      previewP2StandName.textContent = "RANDOM RIVALS";
    } else if (gameMode === "survival") {
      previewP2Img.classList.add("hidden");
      previewP2Stand.classList.add("hidden");
      previewP2Rand.classList.remove("hidden");
      previewP2Rand.textContent = "🌊";
      previewP2Name.textContent = "ENDLESS WAVES";
      previewP2StandName.textContent = "+15 HP PER WIN";
    } else if (isOnline) {
      previewP2Img.classList.add("hidden");
      previewP2Stand.classList.add("hidden");
      previewP2Rand.classList.remove("hidden");
      previewP2Rand.textContent = "🌐";
      previewP2Name.textContent = "ONLINE RIVAL";
      previewP2StandName.textContent = "JOIN BY CODE";
    } else {
      previewP2Rand.textContent = "🎲";
      renderVSShowcaseSlot(selectedOpponent, previewP2Img, previewP2Stand, previewP2Rand, previewP2Name, previewP2StandName);
    }

    pickP1Box.classList.toggle("active-pick", pickingSide === 1);
    pickP2Box.classList.toggle("active-pick", !p2Disabled && pickingSide === 2);
    pickP2Box.classList.toggle("disabled-slot", p2Disabled);

    const p2Label = gameMode === "2p" ? "PLAYER 2" : gameMode === "practice" ? "DUMMY" : "RIVAL";
    oppLabel.textContent = p2Label;
    if (pickIndicator) {
      pickIndicator.classList.toggle("p2-mode", pickingSide === 2);
      pickIndicator.innerHTML = pickingSide === 2 ? `PICKING: <b>${p2Label}</b>` : `PICKING: <b>PLAYER 1</b>`;
    }

    // Show 4-Move JJS Preview Strip for whichever fighter is currently focused!
    const focusId = pickingSide === 2 ? selectedOpponent : selectedPlayer;
    if (homeMovesStrip) {
      if (focusId === "random" || !ROSTER[focusId]) {
        homeMovesStrip.innerHTML = `
          <div class="home-move-chip"><b>[1]</b> Mystery Skill</div>
          <div class="home-move-chip"><b>[2]</b> Mystery Skill</div>
          <div class="home-move-chip"><b>[3]</b> Mystery Special</div>
          <div class="home-move-chip"><b>[4]</b> Mystery Smash</div>
        `;
      } else {
        const fc = ROSTER[focusId];
        homeMovesStrip.innerHTML = `
          <div class="home-move-chip"><b>[1]</b> ${fc.skill1Label}</div>
          <div class="home-move-chip"><b>[2]</b> ${fc.skill2Label}</div>
          <div class="home-move-chip"><b>[3]</b> ${getMove3ShortName(fc)}</div>
          <div class="home-move-chip"><b>[4]</b> ${MOVE4_NAMES[fc.id] || "SLAM"}</div>
          ${getPassives(fc).map((p) => `<div class="home-move-chip trait-chip"><b>★ PASSIVE</b> ${p.name}</div>`).join("")}
        `;
      }
    }

    diffSelect.classList.toggle("hidden", gameMode === "2p" || isOnline || gameMode === "practice");
    roomPanel.classList.toggle("hidden", !isOnline);
    localMenuActions.classList.toggle("hidden", isOnline);

    // Filtered 68-Fighter Anime Roster Grid (Part Tabs + Instant Search!)
    rosterGrid.innerHTML = "";
    const q = rosterSearchQuery.trim().toLowerCase();
    const filteredIds = ROSTER_ORDER.filter((id) => {
      if (activePartFilter !== "all" && CHAR_PARTS[id] !== activePartFilter) return false;
      if (!q) return true;
      const c = ROSTER[id];
      return c.name.toLowerCase().includes(q) || c.standName.toLowerCase().includes(q);
    });

    // Random Character Card (first slot!)
    const isRandP1 = selectedPlayer === "random";
    const isRandP2 = !p2Disabled && selectedOpponent === "random";
    const randCard = document.createElement("button");
    randCard.type = "button";
    randCard.className = "char-card" + (isRandP1 ? " selected" : "") + (isRandP2 ? " selected-p2" : "");
    randCard.innerHTML = `
      ${isRandP1 ? '<span class="card-pick-badge p1">P1</span>' : ""}
      ${isRandP2 ? '<span class="card-pick-badge p2">P2</span>' : ""}
      <div class="char-portrait random-portrait">🎲</div>
      <div class="char-name">RANDOM</div>
      <div class="char-stand">${filteredIds.length} STANDS</div>
    `;
    randCard.addEventListener("click", () => {
      if (pickingSide === 2 && !p2Disabled) selectedOpponent = "random";
      else selectedPlayer = "random";
      renderMenu();
    });
    rosterGrid.appendChild(randCard);

    for (const id of filteredIds) {
      const c = ROSTER[id];
      const thumbCacheBuster = VERSIONED_ROSTER_THUMBS.has(id) ? "?v=ed278cf" : "";
      const isP1 = selectedPlayer === id;
      const isP2 = !p2Disabled && selectedOpponent === id;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "char-card" + (isP1 ? " selected" : "") + (isP2 ? " selected-p2" : "");
      card.innerHTML = `
        ${isP1 ? '<span class="card-pick-badge p1">P1</span>' : ""}
        ${isP2 ? '<span class="card-pick-badge p2">P2</span>' : ""}
        <div class="char-portrait" style="border-color: ${c.standPrimary}">
          <img src="assets/thumbs/${c.id}.webp${thumbCacheBuster}" alt="${c.name}" loading="lazy" decoding="async" />
        </div>
        <div class="char-name">${c.name}</div>
        <div class="char-stand">${c.standName}</div>
      `;
      card.addEventListener("click", () => {
        if (pickingSide === 2 && !p2Disabled) {
          selectedOpponent = id;
        } else {
          selectedPlayer = id;
          if (gameMode !== "2p" && selectedOpponent === id) {
            selectedOpponent = ROSTER_ORDER.find((x) => x !== id) || "dio";
          }
        }
        renderMenu();
      });
      rosterGrid.appendChild(card);
    }
  }

  pickP1Box.addEventListener("click", () => {
    pickingSide = 1;
    renderMenu();
  });

  pickP2Box.addEventListener("click", () => {
    if (gameMode === "arcade" || gameMode === "survival" || gameMode === "online") return;
    pickingSide = 2;
    renderMenu();
  });

  partFilterEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn || !btn.dataset.part) return;
    activePartFilter = btn.dataset.part;
    for (const b of partFilterEl.querySelectorAll(".pill")) {
      b.classList.toggle("active", b === btn);
    }
    renderMenu();
  });

  modeSelect.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    gameMode = btn.dataset.mode;
    for (const b of modeSelect.querySelectorAll(".pill")) {
      b.classList.toggle("active", b === btn);
    }
    renderMenu();
  });

  diffSelect.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    difficulty = btn.dataset.diff;
    for (const b of diffSelect.querySelectorAll(".pill")) {
      b.classList.toggle("active", b === btn);
    }
  });

  stageSelect.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    if (btn.dataset.hazard === "toggle") {
      hazardsEnabled = !hazardsEnabled;
      btn.classList.toggle("active", hazardsEnabled);
      btn.textContent = hazardsEnabled ? "⚠️ HAZARDS ON" : "⚠️ HAZARDS OFF";
      return;
    }
    if (!btn.dataset.stage) return;
    selectedStage = btn.dataset.stage;
    for (const b of stageSelect.querySelectorAll(".pill[data-stage]")) {
      b.classList.toggle("active", b === btn);
    }
    if (menuStageBg) {
      menuStageBg.style.backgroundImage = `url("assets/stages_opt/stage-${selectedStage}.jpg")`;
    }
  });

  // ===== FIGHTER CLASS =====
  function createFighter(charId, side) {
    const cfg = ROSTER[charId];
    return {
      side, // 1 or 2
      cfg,
      x: side === 1 ? 250 : ARENA_W - 250,
      y: GROUND_Y,
      vx: 0,
      vy: 0,
      facing: side === 1 ? 1 : -1,
      hp: 100,
      maxHp: 100,
      stand: 30, // start with 30% Stand energy for quick summon/action
      standOn: false,
      standCrashTimer: 0,
      blocking: false,
      parryWindow: 0,
      counterTimer: 0,
      epitaphTimer: 0,
      phaseTimer: 0,
      requiemTimer: 0,
      gerTimer: 0,
      gerNullify: false,
      requiemBurstDone: false,
      cmoonTimer: 0,
      accelTimer: 0,
      accelBurstDone: false,
      karsUltTimer: 0, // Ultimate Lifeform Transformation!
      karsBurstDone: false,
      drowsyTimer: 0,
      dodgeTimer: 0,
      dodgeCooldown: 0,
      evasiveCd: 0, // JJS Ragdoll Cancel / Evasive cooldown!
      cds: [0, 0, 0, 0], // JJS 4-Attack Hotbar Cooldowns [Move1, Move2, Move3, Move4]!
      armorTimer: 0,
      attackCooldown: 0,
      heavyCooldown: 0,
      airJumpsLeft:
        charId === "petshop"
          ? 2
          : charId === "polnareff" || charId === "iggy" || charId === "grayfly"
          ? 1
          : 0,
      anubisStacks: 0, // Anubis passive: grows stronger every hit taken!
      loversLinkTimer: 0, // Steely Dan pain-link reflection on opponent!
      heat: 0,
      heatTimer: 0,
      adaptStacks: 0,
      adaptTimer: 0,
      pendingZip: 0,
      _spMult: 1,
      _spTimer: 0,
      hairRage: false,
      beamFx: null,
      state: "idle", // idle | walk | jump | attack | hitstun | barrage | ult | ko
      stateTimer: 0,
      attackType: null, // light | heavy | barrage | dashbarrage | knives | lifesurge | ult
      attackDuration: 0,
      attackElapsed: 0,
      hitDelivered: false,
      barrageHitsLeft: 0,
      barrageTick: 0,
      comboStep: 0,
      comboResetTimer: 0,
      comboCount: 0,
      comboDisplayTimer: 0,
      standAlpha: 0,
      frozenDamage: 0, // stacked damage during Time Stop
      flashTimer: 0,
      animTime: 0,
      aiThinkTimer: 0.2,
      aiAction: "approach",
    };
  }

  function showBanner(sub, main, duration = 1.2) {
    bannerSub.textContent = sub;
    bannerMain.textContent = main;
    bannerOverlay.classList.remove("hidden");
    if (match) {
      match.bannerTimer = duration;
    }
  }

  function startNewMatch() {
    // Show the battle screen FIRST, before any setup that could throw on a
    // phone. Hiding the menu/hub before this point could leave every screen
    // hidden at once (plain dark app background = "complete black screen").
    menuScreen.classList.add("hidden");
    battleScreen.classList.remove("hidden");
    resultModal.classList.add("hidden");
    try { sfx.ensure(); } catch (e) { console.warn("audio init skipped", e); }
    activeP1Char = resolveFighterId(selectedPlayer);
    if (gameMode === "story" && activeStoryChapter) {
      activeP1Char = activeStoryChapter.hero;
      activeP2Char = activeStoryChapter.enemy;
      difficulty = activeStoryChapter.diff || "normal";
      selectedStage = activeStoryChapter.stage || "cairo";
      if (!ROSTER[activeP1Char]) activeP1Char = resolveFighterId(selectedPlayer);
      if (!ROSTER[activeP2Char]) activeP2Char = "dio";
    } else if (gameMode === "arcade") {
      arcadeQueue = ROSTER_ORDER.filter((x) => x !== activeP1Char);
      // Shuffle arcade rivals so every Arcade Tower run is fresh!
      for (let i = arcadeQueue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arcadeQueue[i], arcadeQueue[j]] = [arcadeQueue[j], arcadeQueue[i]];
      }
      arcadeQueue = arcadeQueue.slice(0, 7);
      arcadeQueue.push(activeP1Char); // final mirror boss!
      arcadeStageIdx = 0;
      activeP2Char = arcadeQueue[0];
    } else if (gameMode === "survival") {
      resetSurvivalRun();
      activeP2Char = pickSurvivalOpponent();
    } else {
      activeP2Char = resolveFighterId(selectedOpponent, gameMode === "2p" ? null : activeP1Char);
    }

    const is2P = gameMode === "2p";
    battleScreen.classList.toggle("mode-2p", is2P);
    touchControls.classList.toggle("hidden", is2P);
    p2TouchControls.classList.toggle("hidden", !is2P);
    inputs[1] = makeBlankInput();
    inputs[2] = makeBlankInput();
    clearPressed();
    perfDprCap = perfMode ? 1 : PERF_DPR_INITIAL;
    perfFrameWindowStart = 0;
    perfFrameCount = 0;
    perfFrameAccumMs = 0;
    hudCacheKey = "";
    syncOrientationLayout();
    resizeCanvas();
    requestAnimationFrame(() => { syncOrientationLayout(); resizeCanvas(); });

    isPaused = false;
    movesModal.classList.add("hidden");
    bgm.start();

    match = {
      p1Wins: 0,
      p2Wins: 0,
      round: 1,
      stageId: gameMode === "arcade" ? STAGE_ORDER[arcadeStageIdx % STAGE_ORDER.length] : gameMode === "survival" ? STAGE_ORDER[(survival.wave - 1) % STAGE_ORDER.length] : selectedStage,
      stats: { maxCombo: 0, parries: 0, clashes: 0 },
      timer: 99,
      phase: "intro", // intro | fight | roundOver | matchOver
      phaseTimer: 1.4,
      hitStop: 0,
      shake: 0,
      mangaFlash: 0,
      comboDmgP1: 0,
      comboDmgP2: 0,
      timeStopTimer: 0,
      timeStopOwner: 0,
      timeStopRing: 0,
      timeSkipTimer: 0,
      timeSkipMax: 0.55,
      timeSkipOwner: 0,
      timeSkipX: 0,
      timeSkipY: 0,
      requiemEclipse: 0,
      heavenAccel: 0,
      sunFlare: 0,
      lowGravityTimer: 0,
      dreamDomain: null,
      dreamGuillotine: null,
      gerRewind: null,
      hazardTimer: 4.5,
      hazard: null,
      roadRoller: null,
      requiemBeam: null,
      bitesBlast: null,
      chariotPhantoms: [],
      finisher: null,
      lastFinisher: null,
      projectiles: [],
      particles: [],
      shockwaves: [],
      slashArcs: [],
      cracks: [],
      floatingTexts: [],
      camX: ARENA_W / 2,
      camZoom: 1.05,
      ambientGo: Array.from({ length: perfMode ? 4 : 10 }, () => ({
        x: Math.random() * ARENA_W,
        y: 60 + Math.random() * 290,
        size: 18 + Math.random() * 24,
        speed: 10 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        char: Math.random() > 0.35 ? "ゴ" : "ド",
      })),
      bannerTimer: 0,
      p1: null,
      p2: null,
    };

    setupRound();
    if (!animFrameId) {
      lastTime = performance.now();
      animFrameId = requestAnimationFrame(gameLoop);
    }
  }

  function setupRound() {
    match.p1 = createFighter(activeP1Char, 1);
    match.p2 = createFighter(activeP2Char, 2);
    if (gameMode === "story" && activeStoryChapter?.bossHp) {
      match.p2.maxHp = activeStoryChapter.bossHp;
      match.p2.hp = activeStoryChapter.bossHp;
    }
    if (gameMode === "survival") {
      survivalDiff = survivalDiffForWave(survival.wave);
      if (survival.carryHp != null) {
        match.p1.hp = Math.min(match.p1.maxHp, survival.carryHp);
        survival.carryHp = null;
      }
    }
    match.timer = 99;
    match.phase = "intro";
    match.phaseTimer = 1.45;
    match.hitStop = 0;
    match.shake = 0;
    match.mangaFlash = 0;
    match.comboDmgP1 = 0;
    match.comboDmgP2 = 0;
    match.timeStopTimer = 0;
    match.timeStopOwner = 0;
    match.timeSkipTimer = 0;
    match.timeSkipOwner = 0;
    match.requiemEclipse = 0;
    match.heavenAccel = 0;
    match.sunFlare = 0;
    match.lowGravityTimer = 0;
    match.dreamDomain = null;
    match.dreamGuillotine = null;
    match.gerRewind = null;
    if (activeP1Char === "death13" || activeP2Char === "death13") getStageImage("dreamworld");
    if (activeP1Char === "giorno" || activeP2Char === "giorno") {
      if (window.JoJoSprites) window.JoJoSprites.getStand("giorno", "ger");
    }
    match.hazardTimer = 4.2;
    match.hazard = null;
    match.roadRoller = null;
    match.requiemBeam = null;
    match.bitesBlast = null;
    match.chariotPhantoms = [];
    match.finisher = null;
    match.projectiles = [];
    match.particles = [];
    match.shockwaves = [];
    match.slashArcs = [];
    match.cracks = [];
    match.floatingTexts = [];
    match.camX = ARENA_W / 2;
    match.camZoom = 1.05;

    if (p1AvatarEl && window.JoJoSprites) {
      window.JoJoSprites.bindImg(p1AvatarEl, window.JoJoSprites.get(match.p1.cfg.id));
    }
    if (p2AvatarEl && window.JoJoSprites) {
      window.JoJoSprites.bindImg(p2AvatarEl, window.JoJoSprites.get(match.p2.cfg.id));
    }
    match.stageId = gameMode === "arcade" ? STAGE_ORDER[arcadeStageIdx % STAGE_ORDER.length] : gameMode === "survival" ? STAGE_ORDER[(survival.wave - 1) % STAGE_ORDER.length] : selectedStage;

    p1NameEl.textContent =
      gameMode === "online"
        ? `${net.role === 1 ? "YOU" : "P1"} · ${match.p1.cfg.name}`
        : gameMode === "2p"
        ? `P1 · ${match.p1.cfg.name}`
        : match.p1.cfg.name;
    p2NameEl.textContent =
      gameMode === "online"
        ? `${net.role === 2 ? "YOU" : "P2"} · ${match.p2.cfg.name}`
        : gameMode === "2p"
        ? `P2 · ${match.p2.cfg.name}`
        : match.p2.cfg.name;
    stageBadge.textContent =
      gameMode === "story" && activeStoryChapter
        ? `CH.${activeStoryChapter.ch} · R${match.round}`
        : gameMode === "practice"
        ? `PRACTICE · ${match.stageId.toUpperCase()}`
        : gameMode === "online"
        ? `ROOM ${net.code} · R${match.round}`
        : gameMode === "survival"
        ? `WAVE ${survival.wave} · BEATEN ${survival.beaten} · ${survivalFmtTime(survival.time)}`
        : gameMode === "arcade"
        ? `STAGE ${arcadeStageIdx + 1}/${arcadeQueue.length} · R${match.round}`
        : gameMode === "2p"
        ? `2P · ROUND ${match.round}`
        : `ROUND ${match.round}`;
    renderRoundPips();
    updateHud();

    // Practice Mode Pro Training Bar visibility & Pre-Fight Anime Intro Banter!
    if (practiceBar) {
      practiceBar.classList.toggle("hidden", gameMode !== "practice");
      if (pracComboDmgEl) pracComboDmgEl.textContent = "0";
      if (pracMaxComboEl) pracMaxComboEl.textContent = String(match.stats?.maxCombo || 0);
    }
    if (introBanterBar && banterP1El && banterP2El) {
      if (match.round === 1) {
        const pairKey = `${match.p1.cfg.id}:${match.p2.cfg.id}`;
        const revKey = `${match.p2.cfg.id}:${match.p1.cfg.id}`;
        const ICONIC_BANTER = {
          "jotaro:dio": ['"I can\'t beat you without getting closer."', '"Ho? You\'re approaching me?!"'],
          "josuke:kira": ['"Morioh\'s golden heart will stop you, Kira!"', '"I just want to live a quiet life..."'],
          "giorno:diavolo": ['"You will never reach the truth, Diavolo!"', '"King Crimson erases your fate!"'],
          "jolyne:pucci": ['"I\'ll sever your heaven with Stone Free!"', '"Gravity brought us here, Jolyne."'],
          "polnareff:vanillaice": ['"This is for Avdol and Iggy!!"', '"Cream will erase your soul!"'],
          "josuke:rohan": ['"WHAT DID YOU SAY ABOUT MY HAIR?!"', '"Hmph! Your hair looks like steak!"'],
          "jonathan:dio": ['"Your evil ends tonight, DIO!"', '"Goodbye, JoJo!!"'],
          "joseph:kars": ['"Your next line is: Impossible!"', '"A mere mortal challenges a god?"'],
          "kakyoin:death13": ['"I brought Hierophant into your dream!"', '"Lali-ho!! Welcome to my nightmare!"'],
          "jotaro:kakyoin": ['"I\'ll pull DIO\'s flesh bud right out."', '"No one deflects the Emerald Splash!"'],
        };
        let b1 = `"${match.p1.cfg.standName}, let's go!"`;
        let b2 = `"Show me your resolve, ${match.p1.cfg.name.split(" ")[0]}!"`;
        if (ICONIC_BANTER[pairKey]) {
          [b1, b2] = ICONIC_BANTER[pairKey];
        } else if (ICONIC_BANTER[revKey]) {
          [b2, b1] = ICONIC_BANTER[revKey];
        } else if (match.p1.cfg.id === "death13") {
          b1 = '"Lali-ho!! Sweet nightmares!"';
        } else if (match.p2.cfg.id === "death13") {
          b2 = '"Lali-ho!! Come play in my dream!"';
        }
        banterP1El.textContent = `${match.p1.cfg.name.split(" ")[0]}: ${b1}`;
        banterP2El.textContent = `${match.p2.cfg.name.split(" ")[0]}: ${b2}`;
        introBanterBar.classList.remove("hidden");
      } else {
        introBanterBar.classList.add("hidden");
      }
    }
    const rivalLine =
      match.round === 1 && gameMode !== "story"
        ? RIVAL_INTROS[`${match.p1.cfg.id}:${match.p2.cfg.id}`] || RIVAL_INTROS[`${match.p2.cfg.id}:${match.p1.cfg.id}`]
        : null;
    showBanner(rivalLine || "ゴゴゴゴ", gameMode === "survival" ? `WAVE ${survival.wave}` : `ROUND ${match.round}`, rivalLine ? 1.5 : 1.0);
    if (match.round === 1) {
      const showPassives = (fig) => { getPassives(fig.cfg).forEach((p, idx) => spawnText(fig.x, fig.y - 165 - idx * 24, "★ " + p.name, fig.cfg.accentColor || "#facc15", idx === 0 ? 19 : 16)); };
      showPassives(match.p1);
      showPassives(match.p2);
    }
  }

  function renderRoundPips() {
    p1RoundsEl.innerHTML = "";
    p2RoundsEl.innerHTML = "";
    for (let i = 0; i < 2; i++) {
      const a = document.createElement("span");
      a.className = "pip" + (i < match.p1Wins ? " won" : "");
      p1RoundsEl.appendChild(a);

      const b = document.createElement("span");
      b.className = "pip" + (i < match.p2Wins ? " won" : "");
      p2RoundsEl.appendChild(b);
    }
  }

  function getFinisherData(winnerId, loserId) {
    const db = window.JOJO_FINISHERS || {};
    return (
      db[winnerId]?.[loserId] || {
        title: "DRAMATIC STAND FINISH",
        quote: ROSTER[winnerId]?.winQuote || "Stand victory!",
        cry: ROSTER[winnerId]?.barrageCry || "ORA!!",
        style: "barrage_sky_launch",
        color1: ROSTER[winnerId]?.standPrimary || "#a855f7",
        color2: "#facc15",
      }
    );
  }

  function canTriggerManualFinisher(attacker, defender) {
    if (!match || match.phase !== "fight" || !attacker || !defender) return false;
    const wins = attacker.side === 1 ? match.p1Wins : match.p2Wins;
    return wins >= 1 && defender.hp > 0 && defender.hp <= 28 && attacker.stand >= 35;
  }

  // JJS 4th Move definitions for every character (unique Move [4] Slam / Breaker / Burst!)
  const MOVE4_NAMES = {
    jotaro: "ORA BEATDOWN",
    dio: "WRYYY CRUSH",
    josuke: "DORA UPPER",
    giorno: "7-PAGE SLAM",
    kira: "MINE DROP",
    polnareff: "CHARIOT DROP",
    diavolo: "CRIMSON DONUT",
    joseph: "TOMMY VOLLEY",
    avdol: "FLAME PILLAR",
    kakyoin: "EMERALD NOVA",
    pucci: "HEAVEN SLASH",
    jolyne: "MÖBIUS SLAM",
    petshop: "FROST CRASH",
    mariah: "BOLT BARRAGE",
    anubis: "CURSED DROP",
    steelydan: "LOVERS TRAP",
    arabiafats: "SOLAR CRASH",
    iggy: "SAND SLAM",
    holhorse: "TRIPLE CURVE",
    grayfly: "BEETLE DIVE",
    rohan: "INK LOCK",
    okuyasu: "SPACE CRASH",
    keicho: "TANK SHELL",
    trish: "RUBBER SLAM",
    bucciarati: "ZIPPER DROP",
    mista: "NO.1 SNIPE",
    narancia: "CARPET BOMB",
    koichi: "ACT 3 SLAM",
    weather: "TORNADO LIFT",
    abbacchio: "REPLAY REVERSE",
    fugo: "VIRAL CLAW",
    risotto: "IRON NEEDLE",
    prosciutto: "GRATEFUL AGING",
    ghiaccio: "ICE SKATE CRUSH",
    cioccolata: "MOLD ROTTING",
    ff: "PLANKTON FINGER",
    anasui: "STRUCTURE DIVER",
    langrangler: "ZERO-G VACUUM",
    rikiel: "ROD HEAT DRAIN",
    kars: "APEX SLASH",
    caesar: "BUBBLE NOVA",
    vanillaice: "VOID CRASH",
    ermes: "KISS BOOM",
    jonathan: "SCARLET SMASH",
    ndoul: "GEB TSUNAMI",
    jgeil: "MIRROR STAB",
    enya: "CORPSE MIST",
    devo: "GRUDGE SLASH",
    rubbersoul: "SLIME CRUSH",
    alessi: "SHADOW AXE",
    midler: "DIAMOND CHOMP",
    darby: "ALL-IN BET",
    terence: "GAME OVER",
    tennille: "OCEAN CRUSH",
    death13: "REAP NIGHTMARE",
    cameo: "HAIL 2 U SLAM",
    zz: "ENGINE CRUSH",
    forever: "SHIP ANCHOR",
    nena: "CRIMSON SPIKE",
    oingoboingo: "ORANGE BOOM",
    kennyg: "MAZE SHATTER",
    akira: "GUITAR THUNDER",
    yukako: "HAIR TEMPEST",
    shigechi: "COIN STAMPEDE",
    yuya: "HIGHWAY DRAIN",
    angelo: "AQUA FLOOD",
    hazamada: "SURFACE BREAK",
    terunosuke: "PAPER CRUSH",
    mikitaka: "UFO SLAM",
    toyohiro: "TOWER REBOUND",
    tamami: "LOCK CRUSH",
    tonio: "CHEF SPECIAL",
    aya: "MAKEOVER SLAM",
    ken: "JAN-KEN SMASH",
    cheaptrick: "BACK BITE",
    ratt: "SNIPER SHOT",
    straycat: "AIR BURST",
    yoshihiro: "ARROW STRIKE",
  };

  function getMove3ShortName(cfg) {
    const spm = getSpecialMod(cfg);
    if (spm && spm.name) return spm.name;
    const map = {
      barrage: "ORA BARRAGE",
      dashbarrage: "DORA RUSH",
      knives: "KNIFE VOLLEY",
      lifesurge: "LIFE SURGE",
      sha: "SHEER HEART",
      rapier: "BLADE RUSH",
      timeerase: "TIME ERASE",
      hamonrush: "OVERDRIVE",
      crossfire_special: "CROSSFIRE SP",
      emerald_special: "EMERALD SP",
      cmoon_special: "C-MOON FLIP",
      ice_fan: "GLACIER FAN",
      magnet_pull: "MAGNET PULL",
      flesh_spike: "FLESH SPIKE",
      solar_volley: "RAY VOLLEY",
      emperor_loop: "CURVE LOOP",
      rohan_command: "70KM/H FLY!",
      hand_blink: "HAND BLINK",
      apache_strike: "APACHE FIRE",
    };
    return map[cfg.specialType] || "STAND MOVE";
  }

  function updateSlotUI(btn, nameEl, cdEl, label, cdVal) {
    if (nameEl) nameEl.textContent = label;
    const onCd = cdVal > 0.05;
    if (btn) btn.classList.toggle("on-cd", onCd);
    if (cdEl) {
      cdEl.classList.toggle("hidden", !onCd);
      if (onCd) cdEl.textContent = cdVal.toFixed(1);
    }
  }

  function getStandToggleBtnText(cfg, isStandOn, karsUltActive = false) {
    if (!cfg) return isStandOn ? "👻 R: ON" : "👻 R: STAND";
    const id = cfg.id;
    if (id === "jonathan" || id === "caesar") {
      return isStandOn ? "⚡ R: ON" : "⚡ R: HAMON";
    }
    if (id === "kars") {
      if (karsUltActive) return isStandOn ? "🦅 R: ON" : "🦅 R: ULTIMATE";
      return isStandOn ? "🗿 R: ON" : "🗿 R: PILLAR POWER";
    }
    return isStandOn ? "👻 R: ON" : "👻 R: STAND";
  }

  function updateHud() {
    if (!match || !match.p1 || !match.p2) return;
    // Change-only guard: updateHudInner rewrites HP/stand bars, slot labels,
    // cooldown text, timer and button states. Writing identical DOM values
    // every animation frame forces layout/style work on phones, so skip the
    // whole write pass when every displayed value is unchanged (cooldown
    // text still refreshes at its displayed 0.1s / 1s granularity).
    const _p1Pct = Math.max(0, (match.p1.hp / match.p1.maxHp) * 100);
    const _p2Pct = Math.max(0, (match.p2.hp / match.p2.maxHp) * 100);
    const _s1 = Math.floor(match.p1.stand);
    const _s2 = Math.floor(match.p2.stand);
    const _isGuest = gameMode === "online" && net.role === 2;
    const _my = _isGuest ? match.p2 : match.p1;
    const _myCds = _my.cds || [0, 0, 0, 0];
    const _cdKey = (v) => (v > 0.05 ? (+v).toFixed(1) : "0");
    const _hasBomb = _my.cfg.id === "kira" && Array.isArray(match.projectiles) && match.projectiles.some((p) => p.owner === _my.side && (p.kind === "bombcoin" || p.kind === "bubble"));
    const _inDream = _my.cfg.id === "death13" && !!(match.dreamDomain && match.dreamDomain.owner === _my.side && match.dreamDomain.timer > 0);
    const _p1Fin = canTriggerManualFinisher(match.p1, match.p2);
    const _p2Fin = canTriggerManualFinisher(match.p2, match.p1);
    let _key = [
      match.p1.cfg.id, match.p2.cfg.id, gameMode, _isGuest ? "g" : "h",
      Math.round(_p1Pct * 10), Math.round(_p2Pct * 10), _s1, _s2, Math.ceil(match.timer),
      _p1Fin ? 1 : 0, _p2Fin ? 1 : 0,
      _my.standOn ? 1 : 0, (_my.cfg.id === "kars" && (_my.karsUltTimer || 0) > 0) ? 1 : 0, (_my.karsUltTimer || 0) > 0 ? 1 : 0,
      _hasBomb ? 1 : 0, _inDream ? 1 : 0,
      _my.state === "hitstun" && _my.evasiveCd <= 0 ? "EVADE" : "BLOCK",
      _my.cfg.skill1Label || "", _my.cfg.skill2Label || "",
      _cdKey(_myCds[0]), _cdKey(_myCds[1]), _cdKey(_myCds[2]), _cdKey(_myCds[3]),
    ].join("|");
    if (gameMode === "survival") {
      _key += "|SV" + survival.wave + "|" + survival.beaten + "|" + Math.floor(survival.time);
    }
    if (gameMode === "2p") {
      const _c1 = match.p1.cds || [0, 0, 0, 0];
      const _c2 = match.p2.cds || [0, 0, 0, 0];
      const _cd2 = (v) => (v > 0.05 ? Math.ceil(v) : 0);
      _key += "|" + [match.p1.standOn ? 1 : 0, match.p2.standOn ? 1 : 0, _cd2(_c1[0]), _cd2(_c1[1]), _cd2(_c1[2]), _cd2(_c1[3]), _cd2(_c2[0]), _cd2(_c2[1]), _cd2(_c2[2]), _cd2(_c2[3])].join(",");
    }
    if (_key === hudCacheKey) return;
    hudCacheKey = _key;
    updateHudInner();
  }

  function updateHudInner() {
    if (!match || !match.p1 || !match.p2) return;
    if (gameMode === "survival") stageBadge.textContent = `WAVE ${survival.wave} · BEATEN ${survival.beaten} · ${survivalFmtTime(survival.time)}`;
    const p1Pct = Math.max(0, (match.p1.hp / match.p1.maxHp) * 100);
    const p2Pct = Math.max(0, (match.p2.hp / match.p2.maxHp) * 100);

    p1HpEl.style.width = p1Pct + "%";
    p1HpLagEl.style.width = p1Pct + "%";
    p2HpEl.style.width = p2Pct + "%";
    p2HpLagEl.style.width = p2Pct + "%";
    if (p1HpWrap) p1HpWrap.classList.toggle("danger", p1Pct > 0 && p1Pct <= 25);
    if (p2HpWrap) p2HpWrap.classList.toggle("danger", p2Pct > 0 && p2Pct <= 25);

    const s1 = Math.floor(match.p1.stand);
    const s2 = Math.floor(match.p2.stand);
    p1StandEl.style.width = s1 + "%";
    p2StandEl.style.width = s2 + "%";
    p1StandLabel.textContent = s1 >= 100 ? "★ AWAKENING READY ★" : `AWAKEN ${s1}%`;
    p2StandLabel.textContent = s2 >= 100 ? "★ AWAKEN READY ★" : `AWAKEN ${s2}%`;

    timerDisplay.textContent = Math.max(0, Math.ceil(match.timer));

    const p1Fin = canTriggerManualFinisher(match.p1, match.p2);
    const p2Fin = canTriggerManualFinisher(match.p2, match.p1);

    const isGuest = gameMode === "online" && net.role === 2;
    const myFighter = isGuest ? match.p2 : match.p1;
    const myStandOn = myFighter.standOn;
    const karsUltActive = myFighter.cfg.id === "kars" && (myFighter.karsUltTimer || 0) > 0;
    const myMeter = isGuest ? s2 : s1;
    const myFin = isGuest ? p2Fin : p1Fin;

    const hasMyBomb =
      myFighter.cfg.id === "kira" &&
      match.projectiles.some((p) => p.owner === myFighter.side && (p.kind === "bombcoin" || p.kind === "bubble"));
    const inMyDreamDomain =
      myFighter.cfg.id === "death13" &&
      match.dreamDomain &&
      match.dreamDomain.owner === myFighter.side &&
      match.dreamDomain.timer > 0;
    const m1Label = inMyDreamDomain
      ? "🎪 BALLOONS"
      : hasMyBomb
      ? "💥 CLICK!"
      : myFighter.cfg.skill1Label || "MOVE 1";
    const m2Label = inMyDreamDomain
      ? "🧥 CLOAK STEP"
      : myFighter.cfg.id === "kars" && myFighter.karsUltTimer > 0
      ? "FEATHER RAIN"
      : myFighter.cfg.skill2Label || "MOVE 2";
    const m3Label = inMyDreamDomain ? "🎡 SCYTHE WHEEL" : getMove3ShortName(myFighter.cfg);
    const m4Label = inMyDreamDomain ? "💀 GUILLOTINE" : MOVE4_NAMES[myFighter.cfg.id] || "HEAVY SLAM";

    const cds = myFighter.cds || [0, 0, 0, 0];
    updateSlotUI(btnMove1, nameMove1, cdMove1, m1Label, cds[0]);
    updateSlotUI(btnMove2, nameMove2, cdMove2, m2Label, cds[1]);
    updateSlotUI(btnMove3, nameMove3, cdMove3, m3Label, cds[2]);
    updateSlotUI(btnMove4, nameMove4, cdMove4, m4Label, cds[3]);
    for (const b of [btnMove1, btnMove2, btnMove3, btnMove4]) {
      if (b) b.classList.toggle("dream-move", Boolean(inMyDreamDomain));
    }
    const tagMove3 = document.getElementById("tagMove3");
    if (tagMove3) tagMove3.classList.toggle("hidden", Boolean(inMyDreamDomain));

    if (btnBlockEvade) {
      btnBlockEvade.textContent =
        myFighter.state === "hitstun" && myFighter.evasiveCd <= 0 ? "💨 EVADE!" : "BLOCK";
    }

    btnStandToggle.classList.toggle("on", Boolean(myStandOn));
    btnStandToggle.textContent = getStandToggleBtnText(myFighter.cfg, myStandOn, karsUltActive);

    btnUlt.classList.toggle("finisher-ready", myFin);
    btnUlt.classList.toggle("ready", !myFin && myMeter >= 100);
    btnUlt.textContent = myFin ? "💀 FINISHER!" : myMeter >= 100 ? "★ AWAKEN!" : `★ G:${myMeter}%`;

    if (gameMode === "2p") {
      const c1 = match.p1.cds || [0, 0, 0, 0];
      const c2 = match.p2.cds || [0, 0, 0, 0];
      for (const [el, cd, num] of [
        [btnP1M1, c1[0], "1"], [btnP1M2, c1[1], "2"], [btnP1M3, c1[2], "★SP"], [btnP1M4, c1[3], "4"],
        [btnP2M1, c2[0], "1"], [btnP2M2, c2[1], "2"], [btnP2M3, c2[2], "★SP"], [btnP2M4, c2[3], "4"],
      ]) {
        if (!el) continue;
        el.classList.toggle("on-cd", cd > 0.05);
        el.textContent = cd > 0.05 ? Math.ceil(cd) : num;
      }
      btnP1Stand2P.classList.toggle("on", Boolean(match.p1.standOn));
      btnP1Stand2P.textContent = match.p1.cfg.id === "jonathan" || match.p1.cfg.id === "caesar" ? "⚡" : match.p1.cfg.id === "kars" ? "🗿" : "👻";
      btnP1Ult2P.classList.toggle("finisher-ready", p1Fin);
      btnP1Ult2P.classList.toggle("ready", !p1Fin && s1 >= 100);
      btnP1Ult2P.textContent = p1Fin ? "💀FIN" : s1 >= 100 ? "★ULT!" : `★${s1}%`;

      btnP2Stand2P.classList.toggle("on", Boolean(match.p2.standOn));
      btnP2Stand2P.textContent = match.p2.cfg.id === "jonathan" || match.p2.cfg.id === "caesar" ? "⚡" : match.p2.cfg.id === "kars" ? "🗿" : "👻";
      btnP2Ult.classList.toggle("finisher-ready", p2Fin);
      btnP2Ult.classList.toggle("ready", !p2Fin && s2 >= 100);
      btnP2Ult.textContent = p2Fin ? "💀FIN" : s2 >= 100 ? "★ULT!" : `★${s2}%`;
    }
  }

  // ===== EFFECTS HELPERS =====
  function spawnParticles(x, y, color, count = 12, speed = 260, kind = "spark") {
    if (perfMode) {
      count = Math.max(2, Math.ceil(count * 0.35));
      if (match.particles.length > 90) return;
    }
    for (let i = 0; i < count; i++) {
      const ang = kind === "dust" ? -Math.PI * (0.1 + Math.random() * 0.8) : Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.85);
      match.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (kind === "dust" ? 18 : 40),
        size: kind === "dust" ? 8 + Math.random() * 14 : 2.5 + Math.random() * 4.5,
        color,
        kind,
        life: kind === "dust" ? 0.35 + Math.random() * 0.25 : 0.25 + Math.random() * 0.32,
        maxLife: kind === "dust" ? 0.6 : 0.57,
      });
    }
  }

  function spawnShockwave(x, y, color = "#facc15", maxRadius = 90) {
    if (perfMode && match.shockwaves.length >= 3) return;
    match.shockwaves.push({
      x,
      y,
      radius: 10,
      maxRadius,
      color,
      life: 0.28,
      maxLife: 0.28,
    });
  }

  // KING CRIMSON TIME ERASE (Diavolo special / Epitaph counter / ult): marks the
  // erased interval at the spot Diavolo vanished from. Visual only - no damage,
  // timing or position change beyond the teleports that already existed.
  function triggerTimeSkip(fighter, fromX, fromY) {
    if (!match || !fighter) return;
    match.timeSkipMax = 0.55;
    match.timeSkipTimer = 0.55;
    match.timeSkipOwner = fighter.side;
    match.timeSkipX = fromX;
    match.timeSkipY = fromY;
    spawnParticles(fromX, fromY - 75, "#dc2626", 20, 340);
    spawnShockwave(fromX, fromY - 75, "#ef4444", 150);
  }

  function spawnSlashArc(x, y, color = "#fef08a", heavy = false) {
    if (!match || !match.slashArcs) return;
    if (perfMode && match.slashArcs.length >= 2) return;
    match.slashArcs.push({
      x,
      y,
      angle: (Math.random() - 0.5) * 1.4,
      radius: heavy ? 68 : 42,
      color,
      life: heavy ? 0.22 : 0.16,
      maxLife: heavy ? 0.22 : 0.16,
    });
  }

  function spawnGroundCrack(x, width = 110) {
    match.cracks.push({
      x,
      width,
      life: 6.5,
      maxLife: 6.5,
      seed: Math.random() * 100,
    });
    if (match.cracks.length > 6) match.cracks.shift();
  }

  function spawnText(x, y, text, color = "#facc15", size = 24, fromNet = false) {
    match.floatingTexts.push({
      x,
      y,
      text,
      color,
      size,
      vy: -65,
      life: 0.75,
      maxLife: 0.75,
    });
    if (!fromNet) queueNetFx({ t: "txt", x: Math.round(x), y: Math.round(y), text, color, size });
  }

  // ===== COMBAT ACTIONS (WITH PARRY, COUNTER, GUARD BREAK & ARCHETYPE FLAVOR) =====
  function applyHit(attacker, defender, rawDamage, knockX, knockY, isHeavy, cryOverride, opts = {}) {
    if (defender.state === "ko") return;

    const defenderFrozen = match.timeStopTimer > 0 && match.timeStopOwner === attacker.side;
    const guardBreak = Boolean(opts.guardBreak);
    const anubisBonus = attacker.cfg.id === "anubis" ? 1 + Math.min(0.4, (attacker.anubisStacks || 0) * 0.08) : 1.0;
    const karsUltBonus = attacker.karsUltTimer > 0 ? 1.3 : 1.0;
    const rageBonus = (attacker.hairRage ? 1.25 : 1.0) * anubisBonus * karsUltBonus;

    // 0. DIAVOLO TIME ERASE PHASE or STAND STEP DODGE INVINCIBILITY!
    if (!defenderFrozen && (defender.phaseTimer > 0 || defender.dodgeTimer > 0)) {
      spawnText(defender.x, defender.y - 135, defender.dodgeTimer > 0 ? "DODGED!" : "TIME SKIPPED!", "#22d3ee", 20);
      return;
    }

    // 0.25. EPIC STAND CLASH! (Both fighters strike simultaneously in close range!)
    if (
      !defenderFrozen &&
      !opts.isReflected &&
      !opts.guardBreak &&
      defender.state === "attack" &&
      defender.attackElapsed < 0.14 &&
      Math.abs(attacker.x - defender.x) < 135
    ) {
      attacker.vx = -attacker.facing * 260;
      defender.vx = -defender.facing * 260;
      attacker.state = "idle";
      defender.state = "idle";
      attacker.stand = Math.min(100, attacker.stand + 15);
      defender.stand = Math.min(100, defender.stand + 15);
      sfx.ultBurst();
      triggerImpactFlash(95);
      match.mangaFlash = 0.16;
      voice.speak("Stand Clash!", 0.9, 1.25);
      if (match.stats) match.stats.clashes += 1;
      match.hitStop = 0.09;
      match.shake = 14;
      const mx = (attacker.x + defender.x) * 0.5;
      spawnShockwave(mx, attacker.y - 75, "#facc15", 145);
      spawnParticles(mx, attacker.y - 75, "#facc15", 24, 340);
      spawnText(mx, attacker.y - 140, "⚔️ STAND CLASH!!", "#facc15", 28);
      return;
    }

    // 0.5. DIAVOLO EPITAPH FORESIGHT COUNTER!
    if (!defenderFrozen && defender.epitaphTimer > 0 && !opts.isReflected) {
      defender.epitaphTimer = 0;
      defender.state = "idle";
      sfx.timeStop();
      spawnParticles(defender.x, defender.y - 75, "#dc2626", 18, 280);
      triggerTimeSkip(defender, defender.x, defender.y);
      defender.x = Math.max(70, Math.min(ARENA_W - 70, attacker.x - attacker.facing * 86));
      defender.facing = attacker.x >= defender.x ? 1 : -1;
      spawnShockwave(defender.x, defender.y - 75, "#dc2626", 145);
      spawnText(defender.x, defender.y - 140, "EPITAPH! TIME ERASED!!", "#ef4444", 25);
      applyHit(defender, attacker, 16, 390, -240, true, "ERASED!!", { isReflected: true, guardBreak: true });
      return;
    }

    // 0.75. CHARIOT REQUIEM: STAND REBELLION (Opponent's own Stand turns against them!)
    if (!defenderFrozen && defender.requiemTimer > 0 && !opts.isReflected) {
      attacker.standOn = false;
      sfx.timeStop();
      triggerImpactFlash(90);
      voice.speak("Stand Rebellion!", 0.78, 1.2);
      spawnShockwave(attacker.x, attacker.y - 75, "#c084fc", 130);
      spawnParticles(attacker.x, attacker.y - 75, "#facc15", 20, 300);
      spawnText(attacker.x, attacker.y - 140, "STAND REBELLION!!", "#c084fc", 25);
      applyHit(defender, attacker, Math.max(10, Math.round(rawDamage * 1.15)), 310, -200, true, "SOUL REBEL!", {
        isReflected: true,
        guardBreak: true,
      });
      return;
    }

    // 0.8. GOLD EXPERIENCE REQUIEM — 1-HIT DEFENSIVE "RETURN TO ZERO!" (0 damage — pure anime rewind!)
    if (!defenderFrozen && defender.cfg.id === "giorno" && defender.gerTimer > 0 && defender.gerNullify && !opts.isReflected) {
      defender.gerNullify = false;
      attacker.state = "idle";
      attacker.vx = -attacker.facing * 320;
      sfx.timeStop();
      match.mangaFlash = 0.14;
      match.gerRewind = {
        owner: defender.side,
        targetSide: attacker.side,
        startX: attacker.x,
        endX: Math.max(85, Math.min(ARENA_W - 85, attacker.x - attacker.facing * 140)),
        y: attacker.y,
        facing: attacker.facing,
        charId: attacker.cfg.id,
        timer: 0.65,
        maxTimer: 0.65,
        stepShown: 0,
        followBeam: false,
      };
      spawnShockwave(defender.x, defender.y - 80, "#facc15", 160);
      spawnText(defender.x, defender.y - 148, "NO. RETURN TO ZERO!", "#facc15", 24);
      spawnText(attacker.x, attacker.y - 125, "WHA— WHA—?!", "#fb7185", 22);
      return;
    }

    // 1. GIORNO LIFE REFLECTOR COUNTER STANCE!
    if (!defenderFrozen && defender.counterTimer > 0 && !opts.isReflected) {
      defender.counterTimer = 0;
      defender.state = "idle";
      sfx.ultBurst();
      spawnShockwave(defender.x, defender.y - 75, "#facc15", 130);
      spawnParticles(defender.x, defender.y - 75, "#4ade80", 22, 320);
      spawnText(defender.x, defender.y - 135, "DAMAGE REFLECTED!!", "#facc15", 25);
      applyHit(defender, attacker, Math.max(9, Math.round(rawDamage * 1.2)), 360, -260, true, "REFLECT!", { isReflected: true });
      return;
    }

    // 2. PERFECT PARRY (timed Guard right before impact!)
    const isBlockingFacing = !defenderFrozen && defender.blocking && defender.state !== "hitstun" && defender.facing !== attacker.facing;
    if (isBlockingFacing && defender.parryWindow > 0 && !guardBreak) {
      defender.parryWindow = 0;
      defender.stand = Math.min(100, defender.stand + 20);
      attacker.state = "hitstun";
      attacker.stateTimer = 0.45;
      attacker.vx = -attacker.facing * 240;
      sfx.ultBurst();
      triggerImpactFlash(85);
      match.mangaFlash = 0.15;
      voice.speak("Counter!", 1.0, 1.3);
      if (match.stats) match.stats.parries += 1;
      match.hitStop = 0.08;
      match.shake = 10;
      spawnShockwave(defender.x + defender.facing * 20, defender.y - 72, "#22d3ee", 115);
      spawnText(defender.x, defender.y - 130, "PERFECT PARRY!!", "#22d3ee", 26);
      return;
    }

    // 3. GUARD BREAK crushes regular blocking!
    if (isBlockingFacing && guardBreak) {
      defender.blocking = false;
      defender.state = "hitstun";
      defender.stateTimer = 0.55;
      sfx.block();
      triggerImpactFlash(80);
      match.mangaFlash = 0.15;
      voice.speak("Guard Break!", 0.85, 1.25);
      spawnShockwave(defender.x, defender.y - 72, "#ef4444", 120);
      spawnText(defender.x, defender.y - 130, "GUARD BREAK!!", "#ef4444", 26);
    }

    const isBlocked = isBlockingFacing && !guardBreak;

    // COUNTER-HIT BONUS (+20% damage + manga impact flash when interrupting enemy mid-attack!)
    const isCounterHit = !isBlocked && !defenderFrozen && defender.state === "attack";
    const counterMult = isCounterHit ? 1.2 : 1.0;

    const comboScale = Math.max(0.55, 1 - attacker.comboCount * 0.06);
    const chipMultBase =
      defender.cfg.id === "jolyne" || defender.cfg.id === "trish" ? 0.1 : defender.standOn ? 0.14 : 0.22;
    let chipMult = defender.cfg.id === "avdol" ? chipMultBase * 0.5 : chipMultBase;
    for (const p of getPassives(defender.cfg)) if (p.kind === "chipDown") chipMult *= p.value;
    let traitMult = 1.0;
    if (!isBlocked) {
      if (attacker.cfg.id === "kira" && opts.projKind && ["bombcoin", "bubble", "sha"].indexOf(opts.projKind) >= 0) traitMult = 1.2;
      else if (attacker.cfg.id === "diavolo" && defender.state === "hitstun") traitMult = 1.2;
      for (const p of getPassives(attacker.cfg)) {
        if (p.kind === "hitstunDmg" && defender.state === "hitstun") traitMult *= 1 + p.value;
        else if (p.kind === "projDmg" && opts.projKind) traitMult *= 1 + p.value;
        else if (p.kind === "lowHpDmg" && attacker.hp <= attacker.maxHp * 0.35) traitMult *= 1 + p.value;
        else if (p.kind === "adaptDmg") traitMult *= 1 + Math.min(3, attacker.adaptStacks || 0) * p.value;
        else if (p.kind === "rangeDmg" && Math.abs(defender.x - attacker.x) > 420) traitMult *= 1 + p.value;
      }
      if ((attacker._spTimer || 0) > 0 && attacker._spMult && attacker._spMult !== 1) {
        const spTypes = ["barrage","dashbarrage","rapier","hamonrush","ice_fan","magnet_pull","flesh_spike","solar_volley","emperor_loop","rohan_command","hand_blink","apache_strike","d4c_clones","cmoon_special","timeerase","sha","knives","crossfire_special","emerald_special","lifesurge"];
        if (spTypes.indexOf(attacker.attackType) >= 0 || opts.projKind) traitMult *= attacker._spMult;
      }
    }
    const finalDmg = Math.max(
      1,
      Math.round(rawDamage * attacker.cfg.power * rageBonus * counterMult * comboScale * traitMult * (isBlocked ? chipMult : 1))
    );

    if (defenderFrozen) {
      defender.frozenDamage += finalDmg;
      defender.flashTimer = 0.08;
      attacker.comboCount += 1;
      attacker.comboDisplayTimer = 1.6;
      sfx.punch(isHeavy);
      spawnParticles(defender.x, defender.y - 65, "#22d3ee", 9, 210);
      spawnText(
        defender.x + (Math.random() - 0.5) * 40,
        defender.y - 105,
        cryOverride || attacker.cfg.cry,
        "#22d3ee",
        isHeavy ? 26 : 20
      );
      match.shake = Math.max(match.shake, isHeavy ? 6 : 3);
      return;
    }

    if (isBlocked) {
      defender.hp = Math.max(1, defender.hp - finalDmg);
      defender.vx = attacker.facing * knockX * 0.5;
      defender.stand = Math.min(100, defender.stand + 6);
      attacker.stand = Math.min(100, attacker.stand + 3);
      sfx.block();
      spawnParticles(defender.x - defender.facing * 24, defender.y - 65, "#e2e8f0", 8, 190);
      spawnText(defender.x, defender.y - 105, "GUARD!", "#cbd5e1", 19);
      match.hitStop = 0.03;
      return;
    }

    defender.hp = Math.max(0, defender.hp - finalDmg);

    // ANUBIS PASSIVE ("I REMEMBERED THAT MOVE!"): Taking hits powers up Anubis's blade!
    if (defender.cfg.id === "anubis" && defender.hp > 0 && (defender.anubisStacks || 0) < 5) {
      defender.anubisStacks = (defender.anubisStacks || 0) + 1;
      spawnText(defender.x, defender.y - 148, `ADAPTED +${defender.anubisStacks * 8}%!`, "#a855f7", 17);
    }

    // STEELY DAN PASSIVE (LOVERS PAIN LINK): 50% of damage Steely Dan takes bounces onto linked attacker!
    if (defender.cfg.id === "steelydan" && attacker.loversLinkTimer > 0 && !opts.isReflected && attacker.hp > 1) {
      const bounce = Math.max(2, Math.round(finalDmg * 0.55));
      attacker.hp = Math.max(1, attacker.hp - bounce);
      attacker.flashTimer = 0.09;
      spawnParticles(attacker.x, attacker.y - 80, "#ec4899", 10, 180);
      spawnText(attacker.x, attacker.y - 142, `LOVERS PAIN -${bounce}!`, "#ec4899", 19);
    }
    const hasArmor = defender.armorTimer > 0 && !isHeavy;
    if (!hasArmor) {
      const pushScale = 1 + Math.min(0.65, attacker.comboCount * 0.09);
      defender.vx = (opts.pull ? -attacker.facing : attacker.facing) * knockX * pushScale;
      if (knockY < 0) {
        defender.vy = knockY;
        defender.y = Math.min(defender.y, GROUND_Y - 2);
      } else if (defender.y < GROUND_Y - 16) {
        // True Fighting-Game Aerial Juggle Pop-Up!
        defender.vy = Math.min(defender.vy, -300);
      }
      defender.state = defender.hp <= 0 ? "ko" : "hitstun";
      defender.stateTimer = isHeavy ? 0.38 : 0.22;
      defender.blocking = false;
    } else {
      spawnText(defender.x, defender.y - 135, "ARMOR!", "#a855f7", 19);
    }

    defender.flashTimer = 0.12;
    const atkResolve = attacker.hp <= attacker.maxHp * 0.3 ? 1.4 : 1.0;
    const defResolve = defender.hp <= defender.maxHp * 0.3 ? 1.4 : 1.0;
    let atkStandMult = attacker.cfg.id === "jotaro" ? 1.25 : 1.0;
    for (const p of getPassives(attacker.cfg)) if (p.kind === "standGain") atkStandMult *= p.value;
    attacker.stand = Math.min(100, attacker.stand + (isHeavy ? 11 : 7) * atkResolve * atkStandMult);
    defender.stand = Math.min(100, defender.stand + (isHeavy ? 9 : 6) * defResolve);
    // MAIN TRAITS: DIO drains health on unblocked hits; Giorno sustains on Life Surge/barrage hits.
    if (!opts.isReflected && attacker.hp > 0 && defender.hp > 0) {
      if (attacker.cfg.id === "dio") {
        const drainHeal = Math.max(1, Math.round(finalDmg * 0.15));
        const hpBeforeDrain = attacker.hp;
        attacker.hp = Math.min(attacker.maxHp, attacker.hp + drainHeal);
        const drained = Math.round(attacker.hp - hpBeforeDrain);
        if (drained >= 2) spawnText(attacker.x, attacker.y - 135, `+${drained} DRAIN`, "#facc15", 18);
      }
      if (attacker.cfg.id === "giorno") {
        let lifeHeal = 0;
        if (attacker.state === "barrage" || attacker.attackType === "barrage") lifeHeal = 1;
        else if (opts.projKind === "surge") lifeHeal = 4;
        if (lifeHeal > 0) {
          const hpBeforeLife = attacker.hp;
          attacker.hp = Math.min(attacker.maxHp, attacker.hp + lifeHeal);
          if (lifeHeal >= 4 && attacker.hp > hpBeforeLife) spawnText(attacker.x, attacker.y - 135, `+${Math.round(attacker.hp - hpBeforeLife)} LIFE`, "#4ade80", 18);
        }
      }
      for (const p of getPassives(attacker.cfg)) {
        if (p.kind === "healOnHit") attacker.hp = Math.min(attacker.maxHp, attacker.hp + Math.min(4, Math.round(finalDmg * p.value)));
      }
    }
    attacker.comboCount += 1;
    if (attacker.side === 1) {
      match.comboDmgP1 = attacker.comboCount === 1 ? finalDmg : (match.comboDmgP1 || 0) + finalDmg;
      if (gameMode === "practice" && pracComboDmgEl) pracComboDmgEl.textContent = String(match.comboDmgP1);
    } else {
      match.comboDmgP2 = attacker.comboCount === 1 ? finalDmg : (match.comboDmgP2 || 0) + finalDmg;
    }
    if (match.stats && attacker.comboCount > match.stats.maxCombo) {
      match.stats.maxCombo = attacker.comboCount;
      if (gameMode === "practice" && pracMaxComboEl) pracMaxComboEl.textContent = String(match.stats.maxCombo);
    }
    attacker.comboDisplayTimer = 1.65;

    if (isCounterHit) {
      match.mangaFlash = Math.max(match.mangaFlash || 0, 0.12);
      spawnText(defender.x, defender.y - 160, "⚡ COUNTER!!", "#fde047", 23);
    }
    // Crisp Floating Damage Number Popup!
    spawnText(
      defender.x + (Math.random() - 0.5) * 32,
      defender.y - 82,
      `-${finalDmg}`,
      isHeavy || isCounterHit ? "#fef08a" : "#ffffff",
      isHeavy || isCounterHit ? 22 : 16
    );
    if (defender.hp <= 0) {
      match.mangaFlash = 0.22;
    }

    sfx.punch(isHeavy);
    queueNetFx({ t: "hit", heavy: Boolean(isHeavy), x: Math.round(defender.x), y: Math.round(defender.y - 70), c: attacker.cfg.standPrimary });
    match.hitStop = isHeavy ? 0.065 : 0.03;
    match.shake = Math.max(match.shake, isHeavy ? 11 : 5);
    spawnSlashArc(defender.x, defender.y - 74, isHeavy ? "#fef08a" : attacker.cfg.standPrimary, isHeavy);
    spawnShockwave(defender.x, defender.y - 72, isHeavy ? "#facc15" : attacker.cfg.standPrimary, isHeavy ? 110 : 62);
    if (isHeavy) spawnGroundCrack(defender.x, 90);
    spawnParticles(defender.x, defender.y - 68, attacker.cfg.standPrimary, isHeavy ? 18 : 10, isHeavy ? 340 : 220);
    spawnParticles(defender.x, defender.y - 68, "#facc15", isHeavy ? 12 : 5, 290);
    spawnText(
      defender.x + (Math.random() - 0.5) * 35,
      defender.y - 100 - Math.random() * 20,
      cryOverride || (isHeavy ? attacker.cfg.cry + "!" : attacker.cfg.cry),
      isHeavy ? "#facc15" : "#f9a8d4",
      isHeavy ? 28 : 21
    );

    if (defender.hp <= 0) {
      if (gameMode === "practice") {
        defender.hp = defender.maxHp;
        spawnText(defender.x, defender.y - 135, "HP RESET!", "#4ade80", 20);
      } else {
        triggerRoundEnd(attacker.side);
      }
    }
  }

  function toggleStand(fighter) {
    if (fighter.state === "ko" || fighter.state === "hitstun") return;
    const isHamon = fighter.cfg.id === "jonathan" || fighter.cfg.id === "caesar";
    const isKars = fighter.cfg.id === "kars";
    const isKarsUlt = isKars && fighter.karsUltTimer > 0;

    if (
      !fighter.standOn &&
      match &&
      match.dreamDomain &&
      match.dreamDomain.timer > 0 &&
      match.dreamDomain.owner !== fighter.side
    ) {
      sfx.block();
      spawnText(fighter.x, fighter.y - 140, isHamon ? "⚡ HAMON SEALED IN DREAM!" : isKars ? "🗿 PILLAR POWER SEALED!" : "🤡 STAND SEALED IN DREAM!", "#e879f9", 18);
      return;
    }
    if (fighter.standOn) {
      fighter.standOn = false;
      sfx.whoosh();
      const offMsg = isHamon ? "HAMON OFF" : isKarsUlt ? "ULTIMATE OFF" : isKars ? "PILLAR POWER OFF" : "STAND OFF";
      spawnText(fighter.x, fighter.y - 135, offMsg, "#94a3b8", 18);
      return;
    }
    if (fighter.standCrashTimer > 0 || fighter.stand < 10) {
      const lowMsg = isHamon ? "LOW HAMON!" : isKars ? "LOW PILLAR POWER!" : "LOW STAND!";
      spawnText(fighter.x, fighter.y - 135, lowMsg, "#f87171", 17);
      return;
    }
    fighter.standOn = true;
    fighter.standAlpha = 1;
    sfx.ultBurst();
    const actName = isKarsUlt ? "ULTIMATE LIFEFORM!" : isKars ? "PILLAR POWER!" : fighter.cfg.standName;
    voice.speak(actName, 0.8, 1.15);
    spawnShockwave(fighter.x, fighter.y - 80, fighter.cfg.standPrimary, 95);
    spawnParticles(fighter.x, fighter.y - 80, fighter.cfg.standSecondary, 16, 220);
    spawnText(fighter.x, fighter.y - 140, `${actName}!`, fighter.cfg.standPrimary, 23);
  }

  function startAttack(fighter, opponent, type, dirFlag = "neutral") {
    if (fighter.state === "hitstun" || fighter.state === "ko" || fighter.state === "barrage" || fighter.state === "ult") {
      return;
    }
    if (fighter.state === "attack" && type !== "special" && type !== "ult") {
      return;
    }
    if ((type === "light" && fighter.attackCooldown > 0) || (type === "heavy" && fighter.heavyCooldown > 0)) {
      return;
    }

    fighter.facing = opponent.x >= fighter.x ? 1 : -1;
    fighter.blocking = false;
    const isAir = fighter.y < GROUND_Y - 14;
    const id = fighter.cfg.id;
    const isDreamMaster =
      id === "death13" &&
      Boolean(match && match.dreamDomain && match.dreamDomain.owner === fighter.side && match.dreamDomain.timer > 0);

    if (type === "light") {
      // Classic JJS 4-Hit M1 Combo Chain (4th hit slams / launches to extend into [1]-[4]!)
      const maxSteps = 4;
      fighter.comboStep = fighter.comboResetTimer > 0 ? (fighter.comboStep + 1) % maxSteps : 0;
      fighter.comboResetTimer = 0.62;
      fighter.state = "attack";
      fighter.attackType = isAir ? "air_light" : "light";
      const fastFactor =
        isDreamMaster
          ? 0.78
          : id === "polnareff" || id === "anubis"
          ? 0.8
          : fighter.hairRage
          ? 0.84
          : 1.0;
      fighter.attackDuration = (fighter.comboStep === maxSteps - 1 ? 0.3 : 0.2) * fastFactor;
      fighter.attackElapsed = 0;
      fighter.hitDelivered = false;
      fighter.standAlpha = Math.max(fighter.standAlpha, 0.85);
      fighter.vx = fighter.facing * (isAir ? 150 : isDreamMaster ? 155 : 115);
      if (isDreamMaster) {
        spawnSlashArc(fighter.x + fighter.facing * 52, fighter.y - 82, "#e879f9", true);
      }
      if (fighter.comboStep === maxSteps - 1) fighter.attackCooldown = 0.16;
      sfx.whoosh();
      return;
    }

    // =========================================================================
    // DEATH 13 DREAM WORLD DOMAIN — COMPLETELY TRANSFORMED ANIME MOVESET!
    // [1] Clown Balloons | [2] Inside-Out Cloak Phase | [3] Ferris Wheel Scythes | [4] Sky Guillotine
    // =========================================================================
    if (isDreamMaster && type !== "ult") {
      if (type === "heavy" && dirFlag !== "forward") {
        // [1] CLOWN BALLOON TRAP (3 haunted drifting balloons that home & detonate with sleep mist!)
        if ((fighter.cds?.[0] || 0) > 0) return;
        fighter.cds[0] = 2.8;
        fighter.state = "attack";
        fighter.attackType = "dream_balloons";
        fighter.attackDuration = 0.32;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        fighter.standAlpha = 1;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 140, "🎪 CLOWN BALLOONS!!", "#facc15", 22);
        for (let i = 0; i < 3; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "dream_balloon",
            x: fighter.x + fighter.facing * (45 + i * 28),
            y: fighter.y - 75 - i * 32,
            vx: fighter.facing * (250 + i * 55),
            vy: -35 + i * 22,
            dmg: 6.2,
            color: i === 1 ? "#facc15" : "#e879f9",
            life: 2.8,
          });
        }
        return;
      }

      if (type === "heavy" && dirFlag === "forward") {
        // [2] INSIDE-OUT CLOAK PHASE (Anime: Death 13 vanishes inside its cloak & backstabs!)
        if ((fighter.cds?.[1] || 0) > 0) return;
        fighter.cds[1] = 3.8;
        fighter.state = "attack";
        fighter.attackType = "dream_cloak";
        fighter.attackDuration = 0.34;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        fighter.phaseTimer = 0.42;
        fighter.standAlpha = 1;
        sfx.timeStop();
        spawnParticles(fighter.x, fighter.y - 75, "#a855f7", 22, 260);
        // Teleport right behind opponent's back!
        const behindDir = opponent.facing || 1;
        fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x - behindDir * 78));
        fighter.y = Math.min(GROUND_Y, opponent.y);
        fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        spawnShockwave(fighter.x, fighter.y - 75, "#e879f9", 115);
        spawnSlashArc(opponent.x, opponent.y - 80, "#facc15", true);
        spawnText(fighter.x, fighter.y - 145, "🧥 LALI-HO! BEHIND YOU!", "#e879f9", 23);
        if (Math.abs(opponent.x - fighter.x) < 135) {
          applyHit(fighter, opponent, 11.5, 190, -390, true, "CLOAK REAP!", { guardBreak: false });
        }
        return;
      }

      if (type === "special") {
        // [3] FERRIS WHEEL SCYTHE CYCLONE (5 giant spinning nightmare scythes sweep the dream!)
        if ((fighter.cds?.[2] || 0) > 0) return;
        fighter.cds[2] = 4.8;
        fighter.state = "attack";
        fighter.attackType = "dream_ferris";
        fighter.attackDuration = 0.4;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        fighter.standAlpha = 1;
        sfx.ultBurst();
        spawnShockwave(fighter.x, fighter.y - 80, "#a855f7", 140);
        spawnText(fighter.x, fighter.y - 145, "🎡 FERRIS WHEEL SCYTHES!!", "#facc15", 24);
        for (let i = -2; i <= 2; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "dream_scythe",
            x: fighter.x + fighter.facing * (48 + Math.abs(i) * 18),
            y: fighter.y - 95 + i * 24,
            vx: fighter.facing * (540 + (2 - Math.abs(i)) * 75),
            vy: i * 32,
            dmg: 4.8,
            color: "#e879f9",
            life: 1.75,
          });
        }
        return;
      }

      if (type === "skill4") {
        // [4] CARNIVAL SKY GUILLOTINE (Colossal Nightmare Reaper Scythe falls from the dream sky — Guard Break!)
        if ((fighter.cds?.[3] || 0) > 0) return;
        fighter.cds[3] = 5.6;
        fighter.state = "attack";
        fighter.attackType = "dream_guillotine";
        fighter.attackDuration = 0.48;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        fighter.standAlpha = 1;
        const tx = Math.max(90, Math.min(ARENA_W - 90, opponent.x));
        match.dreamGuillotine = {
          owner: fighter.side,
          x: tx,
          timer: 0.62,
          maxTimer: 0.62,
          struck: false,
        };
        sfx.ultBurst();
        spawnText(tx, GROUND_Y - 190, "💀 CARNIVAL GUILLOTINE!!", "#facc15", 26);
        return;
      }
    }

    if (type === "skill4") {
      // JJS MOVE [4]: High-Impact Signature 4th Attack (7.2s Cooldown)!
      if ((fighter.cds?.[3] || 0) > 0) return;
      fighter.cds[3] = 7.2;
      fighter.standAlpha = 1;
      fighter.state = "attack";
      fighter.attackElapsed = 0;
      const m4Name = MOVE4_NAMES[id] || "HEAVY SLAM";
      sfx.ultBurst();
      spawnText(fighter.x, fighter.y - 135, `[4] ${m4Name}!`, fighter.cfg.standPrimary, 23);

      // Character-flavored Move 4 execution!
      if (["joseph", "mista", "holhorse", "narancia", "keicho", "kakyoin", "caesar", "arabiafats"].includes(id)) {
        // High-impact 4-projectile finisher volley!
        fighter.attackType = "m4_volley";
        fighter.attackDuration = 0.38;
        fighter.hitDelivered = true;
        const pKind =
          id === "narancia" || id === "keicho"
            ? "missile"
            : id === "kakyoin"
            ? "emerald"
            : id === "caesar"
            ? "bubble"
            : id === "arabiafats"
            ? "solar"
            : "homing_bullet";
        for (let i = -1; i <= 2; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: pKind,
            x: fighter.x + fighter.facing * 42,
            y: fighter.y - 95 + i * 18,
            vx: fighter.facing * (660 + Math.abs(i) * 40),
            vy: (i - 0.5) * 42,
            dmg: 4.8,
            color: fighter.cfg.standPrimary,
            life: 1.6,
          });
        }
      } else if (["avdol", "weather", "koichi", "mariah", "kira", "steelydan", "rohan"].includes(id)) {
        // Ground-erupting Area Shockwave Trap right on opponent!
        fighter.attackType = "m4_pillar";
        fighter.attackDuration = 0.4;
        fighter.hitDelivered = true;
        const tx = Math.max(75, Math.min(ARENA_W - 75, opponent.x));
        match.shake = 16;
        spawnGroundCrack(tx, 150);
        spawnShockwave(tx, GROUND_Y - 55, fighter.cfg.standPrimary, 165);
        spawnParticles(tx, GROUND_Y - 55, fighter.cfg.standSecondary, 24, 340);
        if (Math.abs(opponent.x - tx) < 95) {
          if (id === "koichi" || id === "rohan") opponent.drowsyTimer = 2.6;
          applyHit(fighter, opponent, 14, 240, -490, true, m4Name + "!", { guardBreak: true });
        }
      } else {
        // JJS Beatdown / Ground-Slam / Teleport-Smash Guard-Breaker!
        fighter.attackType = "m4_smash";
        fighter.attackDuration = 0.42;
        fighter.hitDelivered = false;
        fighter.armorTimer = 0.3;
        if (["dio", "diavolo", "bucciarati", "vanillaice", "pucci"].includes(id)) {
          spawnParticles(fighter.x, fighter.y - 70, fighter.cfg.standPrimary, 14, 240);
          fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x - fighter.facing * 84));
          fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        } else {
          fighter.vx = fighter.facing * 520;
        }
        if (id === "josuke") fighter.hp = Math.min(fighter.maxHp, fighter.hp + 6);
      }
      return;
    }

    if (type === "heavy") {
      // JJS Move [1] (dirFlag=neutral, 3.4s CD) & Move [2] (dirFlag=forward, 4.8s CD)!
      const slotIdx = dirFlag === "forward" ? 1 : 0;
      const isKiraClick =
        id === "kira" &&
        slotIdx === 0 &&
        !isAir &&
        match.projectiles.some((p) => p.owner === fighter.side && (p.kind === "bombcoin" || p.kind === "bubble"));
      if (!isKiraClick && (fighter.cds?.[slotIdx] || 0) > 0) return;
      if (fighter.cds) fighter.cds[slotIdx] = isKiraClick ? 0.5 : slotIdx === 0 ? 3.4 : 4.8;
      fighter.standAlpha = 1;
      fighter.heavyCooldown = 0.22;

      if (id === "kira" && !isAir && dirFlag === "neutral") {
        const myBombs = match.projectiles.filter(
          (p) => p.owner === fighter.side && (p.kind === "bombcoin" || p.kind === "bubble")
        );
        if (myBombs.length > 0) {
          fighter.state = "attack";
          fighter.attackType = "detonate";
          fighter.attackDuration = 0.28;
          fighter.attackElapsed = 0;
          fighter.hitDelivered = true;
          sfx.ko();
          spawnText(fighter.x, fighter.y - 135, "CLICK!! DETONATE!", "#f472b6", 25);
          for (const b of myBombs) {
            spawnShockwave(b.x, b.y, "#f472b6", 155);
            spawnParticles(b.x, b.y, "#facc15", 26, 360);
            spawnGroundCrack(b.x, 120);
            if (Math.hypot(opponent.x - b.x, opponent.y - 55 - b.y) < 145) {
              applyHit(fighter, opponent, 15, 360, -290, true, "BOOM!!", { guardBreak: true });
            }
            b.life = 0;
          }
          return;
        }
      }

      if (isAir) {
        fighter.state = "attack";
        fighter.attackElapsed = 0;
        fighter.standAlpha = 1;
        if (id === "dio") {
          fighter.attackType = "air_knives";
          fighter.attackDuration = 0.3;
          fighter.hitDelivered = true;
          fighter.vy = -120;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 125, "AIR KNIVES!", "#facc15", 20);
          for (let i = 0; i < 3; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "knife",
              x: fighter.x + fighter.facing * 26,
              y: fighter.y - 52,
              vx: fighter.facing * (440 + i * 70),
              vy: 280 + i * 45,
              dmg: 4.5,
              color: "#e2e8f0",
              life: 1.0,
            });
          }
          return;
        }
        if (id === "kira") {
          fighter.attackType = "air_bomb";
          fighter.attackDuration = 0.28;
          fighter.hitDelivered = true;
          fighter.vy = -150;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 125, "BOMB DROP!", "#f472b6", 20);
          match.projectiles.push({
            owner: fighter.side,
            kind: "bombcoin",
            x: fighter.x,
            y: fighter.y - 35,
            vx: fighter.facing * 90,
            vy: 420,
            dmg: 12,
            color: "#facc15",
            life: 6.0,
          });
          return;
        }
        if (id === "diavolo") {
          fighter.attackType = "air_blood";
          fighter.attackDuration = 0.28;
          fighter.hitDelivered = true;
          fighter.vy = -100;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 125, "BLOOD BLIND!", "#ef4444", 20);
          for (let i = 0; i < 3; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "blood",
              x: fighter.x + fighter.facing * 24,
              y: fighter.y - 54,
              vx: fighter.facing * (390 + i * 65),
              vy: 260 + i * 45,
              dmg: 4.5,
              color: "#dc2626",
              life: 0.9,
            });
          }
          return;
        }
        if (id === "joseph") {
          fighter.attackType = "air_hamon";
          fighter.attackDuration = 0.28;
          fighter.hitDelivered = true;
          fighter.vy = -110;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 125, "HAMON SPARKS!", "#facc15", 20);
          for (let i = 0; i < 3; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "hamon",
              x: fighter.x + fighter.facing * 24,
              y: fighter.y - 52,
              vx: fighter.facing * (450 + i * 60),
              vy: 250 + i * 45,
              dmg: 4.5,
              color: "#facc15",
              life: 0.9,
            });
          }
          return;
        }
        if (id === "avdol") {
          fighter.attackType = "air_fire";
          fighter.attackDuration = 0.3;
          fighter.hitDelivered = true;
          fighter.vy = -100;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 125, "FLAME DROP!", "#f97316", 20);
          for (let i = 0; i < 3; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "fireball",
              x: fighter.x + fighter.facing * 26,
              y: fighter.y - 50,
              vx: fighter.facing * (380 + i * 75),
              vy: 260 + i * 40,
              dmg: 5.5,
              color: "#f97316",
              life: 1.0,
            });
          }
          return;
        }
        if (id === "kakyoin") {
          fighter.attackType = "air_emerald";
          fighter.attackDuration = 0.28;
          fighter.hitDelivered = true;
          fighter.vy = -120;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 125, "AIR EMERALDS!", "#22c55e", 20);
          for (let i = 0; i < 3; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "emerald",
              x: fighter.x + fighter.facing * 26,
              y: fighter.y - 52,
              vx: fighter.facing * (540 + i * 70),
              vy: 260 + i * 45,
              dmg: 4.5,
              color: "#22c55e",
              life: 1.0,
            });
          }
          return;
        }
        if (id === "pucci") {
          fighter.attackType = "air_heaven_knives";
          fighter.attackDuration = 0.25;
          fighter.hitDelivered = true;
          fighter.vy = -120;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 125, "HEAVEN KNIVES!", "#fef08a", 20);
          for (let i = 0; i < 3; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "knife",
              x: fighter.x + fighter.facing * 26,
              y: fighter.y - 52,
              vx: fighter.facing * (560 + i * 80),
              vy: 280 + i * 45,
              dmg: 4.5,
              color: "#fef08a",
              life: 1.0,
            });
          }
          return;
        }
        if (id === "petshop") {
          fighter.attackType = "air_ice";
          fighter.attackDuration = 0.28;
          fighter.hitDelivered = true;
          fighter.vy = -140;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 125, "ICICLE RAIN!", "#38bdf8", 20);
          for (let i = 0; i < 3; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "icicle",
              x: fighter.x + fighter.facing * 24,
              y: fighter.y - 45,
              vx: fighter.facing * (460 + i * 75),
              vy: 280 + i * 40,
              dmg: 5,
              color: "#38bdf8",
              life: 1.0,
            });
          }
          return;
        }
        if (id === "arabiafats" || id === "mariah" || id === "holhorse" || id === "keicho") {
          fighter.attackType = "air_proj";
          fighter.attackDuration = 0.28;
          fighter.hitDelivered = true;
          fighter.vy = -100;
          sfx.knife();
          const kind =
            id === "arabiafats" ? "solar" : id === "holhorse" ? "homing_bullet" : id === "keicho" ? "missile" : "scrap";
          const txt =
            id === "arabiafats"
              ? "SUNBEAM RAIN!"
              : id === "holhorse"
              ? "TRICK SHOT!"
              : id === "keicho"
              ? "APACHE VOLLEY!"
              : "BOLT DROP!";
          spawnText(fighter.x, fighter.y - 125, txt, fighter.cfg.standPrimary, 20);
          for (let i = 0; i < (id === "holhorse" ? 2 : 3); i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind,
              x: fighter.x + fighter.facing * 24,
              y: fighter.y - 50,
              vx: fighter.facing * (480 + i * 70),
              vy: 260 + i * 45,
              dmg: 5,
              color: fighter.cfg.standPrimary,
              life: 1.25,
            });
          }
          return;
        }
        fighter.attackType = "air_heavy";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * (id === "giorno" ? 420 : 280);
        fighter.vy = id === "polnareff" ? -80 : 480;
        sfx.whoosh();
        spawnText(
          fighter.x,
          fighter.y - 120,
          id === "polnareff" ? "CYCLONE!" : id === "giorno" ? "DIVE KICK!" : "METEOR SLAM!",
          fighter.cfg.standPrimary,
          20
        );
        return;
      }

      if (dirFlag === "up") {
        fighter.state = "attack";
        fighter.attackType = "launcher";
        fighter.attackDuration = 0.36;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 80;
        fighter.vy = -260;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 125, "ANTI-AIR!", "#22d3ee", 21);
        return;
      }

      if (dirFlag === "forward") {
        fighter.state = "attack";
        fighter.attackElapsed = 0;
        if (id === "jotaro") {
          fighter.attackType = "barge";
          fighter.attackDuration = 0.38;
          fighter.hitDelivered = false;
          fighter.armorTimer = 0.32;
          fighter.vx = fighter.facing * 490;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "ORA BARGE!", "#a855f7", 23);
          return;
        }
        if (id === "dio") {
          fighter.attackType = "teleport_slash";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          spawnParticles(fighter.x, fighter.y - 70, "#38bdf8", 16, 260);
          fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x + opponent.facing * -88));
          fighter.facing = opponent.x >= fighter.x ? 1 : -1;
          fighter.vx = fighter.facing * 120;
          sfx.timeStop();
          spawnParticles(fighter.x, fighter.y - 70, "#facc15", 16, 260);
          spawnText(fighter.x, fighter.y - 135, "BEHIND YOU!", "#facc15", 24);
          return;
        }
        if (id === "josuke") {
          fighter.attackType = "rock_trap";
          fighter.attackDuration = 0.38;
          fighter.hitDelivered = true;
          sfx.ko();
          const px = Math.max(80, Math.min(ARENA_W - 80, opponent.x));
          spawnGroundCrack(px, 110);
          spawnText(px, GROUND_Y - 140, "ROCK WALL!", "#f472b6", 24);
          match.projectiles.push({
            owner: fighter.side,
            kind: "rockpillar",
            x: px,
            y: GROUND_Y,
            vx: 0,
            vy: 0,
            dmg: 12,
            color: "#94a3b8",
            life: 0.42,
            hasHit: false,
          });
          return;
        }
        if (id === "giorno") {
          fighter.attackType = "vine_pull";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.beamFx = { kind: "vine", reach: 260, timer: 0.28 };
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "LIFE VINE!", "#4ade80", 22);
          return;
        }
        if (id === "kira") {
          fighter.attackType = "bubble_shot";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "STRAY CAT!", "#f472b6", 22);
          match.projectiles.push({
            owner: fighter.side,
            kind: "bubble",
            x: fighter.x + fighter.facing * 45,
            y: fighter.y - 78,
            vx: fighter.facing * 165,
            vy: 0,
            dmg: 13,
            color: "#e0f2fe",
            life: 4.2,
          });
          return;
        }
        if (id === "polnareff") {
          fighter.attackType = "flash_pierce";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 680;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "EN GARDE!", "#38bdf8", 23);
          return;
        }
        if (id === "diavolo") {
          fighter.attackType = "crimson_chop";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 320;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "CRIMSON CHOP!", "#ef4444", 23);
          return;
        }
        if (id === "joseph") {
          fighter.attackType = "hermit_grapple";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.beamFx = { kind: "hermit", reach: 280, timer: 0.28 };
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "HERMIT PURPLE!", "#a855f7", 23);
          return;
        }
        if (id === "avdol") {
          // RED BIND fiery flame rope that Guard Breaks & yanks opponent!
          fighter.attackType = "red_bind";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.beamFx = { kind: "redbind", reach: 270, timer: 0.28 };
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "RED BIND!!", "#f97316", 24);
          return;
        }
        if (id === "kakyoin") {
          // 20-METER BARRIER glowing emerald tripwire mines!
          fighter.attackType = "web_trap";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = true;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "20M BARRIER SET!", "#22c55e", 22);
          for (const offset of [95, 195]) {
            const mx = Math.max(70, Math.min(ARENA_W - 70, fighter.x + fighter.facing * offset));
            match.projectiles.push({
              owner: fighter.side,
              kind: "webmine",
              x: mx,
              y: GROUND_Y - 72 + (offset > 140 ? -24 : 8),
              vx: 0,
              vy: 0,
              dmg: 11,
              color: "#4ade80",
              life: 6.5,
            });
          }
          return;
        }
        if (id === "pucci") {
          // WHITESNAKE ACID MIST: hallucinogenic melting mist that slows & chips!
          fighter.attackType = "acid_mist";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "WHITESNAKE: ACID MIST!", "#c084fc", 21);
          match.projectiles.push({
            owner: fighter.side,
            kind: "acidmist",
            x: fighter.x + fighter.facing * 50,
            y: fighter.y - 72,
            vx: fighter.facing * 240,
            vy: 0,
            dmg: 11,
            color: "#c084fc",
            life: 2.4,
          });
          return;
        }
        if (id === "jolyne") {
          // STONE FREE STRING SLING DIVE: zips forward & upward into a Guard-Breaking kick!
          fighter.attackType = "string_sling";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 590;
          fighter.vy = -210;
          fighter.beamFx = { kind: "string", reach: 220, timer: 0.24 };
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "STRING SLING!", "#22d3ee", 23);
          return;
        }
        if (id === "petshop") {
          // HORUS ICE DIVE: supersonic frosty Guard-Break swoop!
          fighter.attackType = "ice_dive";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 640;
          fighter.vy = -120;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "HORUS DIVE!", "#38bdf8", 23);
          return;
        }
        if (id === "mariah") {
          // BASTET SCRAP STORM: magnetic volley of iron bolts & blades!
          fighter.attackType = "scrap_storm";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "IRON STORM!", "#ec4899", 23);
          for (let i = 0; i < 3; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "scrap",
              x: fighter.x + fighter.facing * 42,
              y: fighter.y - 90 + i * 18,
              vx: fighter.facing * (680 + i * 45),
              vy: (i - 1) * 28,
              dmg: 4.8,
              color: "#94a3b8",
              life: 1.35,
            });
          }
          return;
        }
        if (id === "anubis") {
          // ANUBIS IAI COUNTER STANCE: counter-slashes anyone who dares swing!
          fighter.attackType = "counter_stance";
          fighter.attackDuration = 0.56;
          fighter.counterTimer = 0.54;
          fighter.hitDelivered = true;
          fighter.vx = 0;
          sfx.knife();
          spawnShockwave(fighter.x, fighter.y - 75, "#a855f7", 85);
          spawnText(fighter.x, fighter.y - 128, "IAI COUNTER!", "#a855f7", 23);
          return;
        }
        if (id === "steelydan") {
          // STEELY DAN CHEAP SHOT: fast lunge that steals +12% Stand Energy!
          fighter.attackType = "cheap_shot";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 420;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "PAY UP!", "#facc15", 22);
          return;
        }
        if (id === "arabiafats") {
          // THE SUN HEAT WAVE: erupts a scorching desert thermal pillar under opponent!
          fighter.attackType = "heat_pillar";
          fighter.attackDuration = 0.38;
          fighter.hitDelivered = true;
          sfx.ultBurst();
          const hx = Math.max(80, Math.min(ARENA_W - 80, opponent.x));
          spawnShockwave(hx, GROUND_Y - 60, "#f97316", 130);
          spawnParticles(hx, GROUND_Y - 40, "#fef08a", 24, 340);
          spawnText(hx, GROUND_Y - 140, "70°C HEATWAVE!", "#f97316", 24);
          if (Math.abs(opponent.x - hx) < 75) {
            applyHit(fighter, opponent, 12, 160, -470, true, "SCORCHED!!", { guardBreak: true });
          }
          return;
        }
        if (id === "iggy") {
          // THE FOOL SAND DOME: defensive sand shell counter + +4 HP!
          fighter.attackType = "counter_stance";
          fighter.attackDuration = 0.56;
          fighter.counterTimer = 0.55;
          fighter.hp = Math.min(fighter.maxHp, fighter.hp + 4);
          fighter.hitDelivered = true;
          fighter.vx = 0;
          sfx.ultBurst();
          spawnShockwave(fighter.x, fighter.y - 60, "#eab308", 95);
          spawnText(fighter.x, fighter.y - 128, "SAND DOME! +4 HP", "#eab308", 21);
          return;
        }
        if (id === "holhorse") {
          // EMPEROR QUICK DRAW: 3-bullet fan!
          fighter.attackType = "quick_draw";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = true;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "QUICK DRAW!", "#facc15", 22);
          for (let i = -1; i <= 1; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "knife",
              x: fighter.x + fighter.facing * 42,
              y: fighter.y - 78 + i * 14,
              vx: fighter.facing * 820,
              vy: i * 48,
              dmg: 4.5,
              color: "#facc15",
              life: 1.2,
            });
          }
          return;
        }
        if (id === "grayfly") {
          // TOWER OF GRAY TONGUE SNATCH: draining insect lash!
          fighter.attackType = "blood_drain";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 260;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "TONGUE LASH!", "#22c55e", 22);
          return;
        }
        if (id === "rohan") {
          // DAGA KOTOWARU — "I REFUSE!" Counter Stance!
          fighter.attackType = "counter_stance";
          fighter.attackDuration = 0.6;
          fighter.counterTimer = 0.58;
          fighter.hitDelivered = true;
          fighter.vx = 0;
          sfx.ultBurst();
          spawnShockwave(fighter.x, fighter.y - 75, "#4ade80", 90);
          spawnText(fighter.x, fighter.y - 132, "I REFUSE!!", "#4ade80", 25);
          return;
        }
        if (id === "okuyasu") {
          // ZA HANDO SPACE SWIPE: massive high-damage Guard-Breaking palm chop!
          fighter.attackType = "space_swipe";
          fighter.attackDuration = 0.38;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 220;
          sfx.timeStop();
          spawnShockwave(fighter.x + fighter.facing * 65, fighter.y - 75, "#38bdf8", 115);
          spawnText(fighter.x, fighter.y - 132, "ZA HANDO SWIPE!!", "#38bdf8", 24);
          return;
        }
        if (id === "keicho") {
          // BAD COMPANY LANDMINES: deploys 2 army mines on the ground!
          fighter.attackType = "plant_mines";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = true;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "LANDMINES SET!", "#22c55e", 22);
          for (const off of [95, 190]) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "outlet",
              x: Math.max(70, Math.min(ARENA_W - 70, fighter.x + fighter.facing * off)),
              y: GROUND_Y - 12,
              vx: 0,
              vy: 0,
              dmg: 10,
              color: "#22c55e",
              life: 7.0,
            });
          }
          return;
        }
        if (id === "trish") {
          // SPICE GIRL SOFTEN COUNTER: elastic rubber bounce counter!
          fighter.attackType = "counter_stance";
          fighter.attackDuration = 0.58;
          fighter.counterTimer = 0.56;
          fighter.hitDelivered = true;
          fighter.vx = 0;
          sfx.ultBurst();
          spawnShockwave(fighter.x, fighter.y - 75, "#f472b6", 92);
          spawnText(fighter.x, fighter.y - 128, "SOFTEN!!", "#f472b6", 23);
          return;
        }
        if (id === "bucciarati") {
          // STICKY FINGERS ZIPPER ARM PULL!
          fighter.attackType = "string_whip";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          fighter.beamFx = { kind: "string", reach: 280, timer: 0.28 };
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "ZIPPER ARM!", "#38bdf8", 23);
          return;
        }
        if (id === "mista") {
          // SEX PISTOLS SIX-SHOOTER 3-BULLET FAN!
          fighter.attackType = "quick_draw";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = true;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "NO. 5, SHOOT!", "#facc15", 22);
          for (let i = -1; i <= 1; i++) {
            match.projectiles.push({
              owner: fighter.side,
              kind: "knife",
              x: fighter.x + fighter.facing * 42,
              y: fighter.y - 78 + i * 14,
              vx: fighter.facing * 840,
              vy: i * 45,
              dmg: 4.5,
              color: "#facc15",
              life: 1.2,
            });
          }
          return;
        }
        if (id === "narancia") {
          // AEROSMITH CO2 BOMB MISSILE!
          fighter.attackType = "co2_bomb";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.ko();
          spawnText(fighter.x, fighter.y - 128, "CO2 BOMB!!", "#f97316", 23);
          match.projectiles.push({
            owner: fighter.side,
            kind: "missile",
            x: fighter.x + fighter.facing * 46,
            y: fighter.y - 80,
            vx: fighter.facing * 590,
            vy: 0,
            dmg: 12,
            color: "#f97316",
            life: 1.5,
          });
          return;
        }
        if (id === "koichi") {
          // ECHOES ACT 2 BOING SOUND WAVE!
          fighter.attackType = "rubber_bounce";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "ACT 2: BOING!!", "#4ade80", 23);
          match.projectiles.push({
            owner: fighter.side,
            kind: "rubber",
            x: fighter.x + fighter.facing * 44,
            y: fighter.y - 68,
            vx: fighter.facing * 580,
            vy: 0,
            dmg: 10,
            color: "#4ade80",
            life: 1.35,
          });
          return;
        }
        if (id === "weather") {
          // WEATHER REPORT GALE WIND GUST!
          fighter.attackType = "wind_gust";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = true;
          sfx.whoosh();
          spawnShockwave(fighter.x + fighter.facing * 90, fighter.y - 75, "#38bdf8", 155);
          spawnText(fighter.x, fighter.y - 128, "GALE FORCE!!", "#38bdf8", 23);
          if (Math.abs(opponent.x - fighter.x) < 340) {
            applyHit(fighter, opponent, 10, 560, -240, true, "BLOWN BACK!", { guardBreak: true });
          }
          return;
        }
        if (id === "kars") {
          if (fighter.karsUltTimer > 0) {
            // ULTIMATE LIFEFORM FEATHER RAIN (3 blazing razor feathers!)
            fighter.attackType = "feather_rain";
            fighter.attackDuration = 0.3;
            fighter.hitDelivered = true;
            sfx.knife();
            spawnText(fighter.x, fighter.y - 128, "FEATHER BLADES!", "#fef08a", 22);
            for (let i = -1; i <= 1; i++) {
              match.projectiles.push({
                owner: fighter.side,
                kind: "knife",
                x: fighter.x + fighter.facing * 42,
                y: fighter.y - 80 + i * 16,
                vx: fighter.facing * 880,
                vy: i * 42,
                dmg: 5.5,
                color: "#fef08a",
                life: 1.25,
              });
            }
          } else {
            // BASE LIGHT MODE: BLADE SPIN COUNTER / PARRY!
            fighter.attackType = "counter_stance";
            fighter.attackDuration = 0.54;
            fighter.counterTimer = 0.52;
            fighter.hitDelivered = true;
            fighter.vx = 0;
            sfx.knife();
            spawnShockwave(fighter.x, fighter.y - 75, "#fef08a", 85);
            spawnText(fighter.x, fighter.y - 128, "LIGHT BLADE SPIN!", "#fef08a", 22);
          }
          return;
        }
        if (id === "caesar") {
          // CAESAR BUBBLE LENS SOLAR HAMON BEAM!
          fighter.attackType = "eyelaser";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.beamFx = { kind: "starfinger", reach: 380, timer: 0.28 };
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "BUBBLE LENS!", "#facc15", 23);
          return;
        }
        if (id === "vanillaice") {
          // CREAM DARK DEVOUR HEAVY GUARD-BREAK CHOP!
          fighter.attackType = "space_swipe";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 290;
          sfx.timeStop();
          spawnShockwave(fighter.x + fighter.facing * 65, fighter.y - 75, "#a855f7", 125);
          spawnText(fighter.x, fighter.y - 130, "DARK DEVOUR!!", "#a855f7", 24);
          return;
        }
        if (id === "ermes") {
          // KISS DOUBLE FIST RUSH!
          fighter.attackType = "flash_pierce";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 520;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "DOUBLE FIST!!", "#ec4899", 23);
          return;
        }
        if (id === "jonathan") {
          // JONATHAN LUCK & PLUCK ARMORED HAMON SWORD SLASH!
          fighter.attackType = "barge";
          fighter.attackDuration = 0.38;
          fighter.hitDelivered = false;
          fighter.armorTimer = 0.35;
          fighter.vx = fighter.facing * 480;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 132, "LUCK & PLUCK!!", "#facc15", 24);
          return;
        }
        if (id === "ndoul") {
          // GEB ERUPTING SAND-WATER GEYSER!
          fighter.attackType = "heat_pillar";
          fighter.attackDuration = 0.38;
          fighter.hitDelivered = true;
          sfx.ultBurst();
          const gx = Math.max(80, Math.min(ARENA_W - 80, opponent.x));
          spawnShockwave(gx, GROUND_Y - 50, "#38bdf8", 135);
          spawnText(gx, GROUND_Y - 140, "GEB GEYSER!", "#38bdf8", 23);
          if (Math.abs(opponent.x - gx) < 82) applyHit(fighter, opponent, 12, 180, -460, true, "GEB!!", { guardBreak: true });
          return;
        }
        if (id === "jgeil" || id === "enya" || id === "alessi") {
          fighter.attackType = "phase_slash";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 360;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, id === "jgeil" ? "MIRROR BLADE!" : id === "enya" ? "SCISSOR CUT!" : "SETHAN AXE!", fighter.cfg.standPrimary, 22);
          return;
        }
        if (id === "devo" || id === "darby") {
          fighter.attackType = "counter_stance";
          fighter.attackDuration = 0.56;
          fighter.counterTimer = 0.54;
          fighter.hitDelivered = true;
          fighter.vx = 0;
          sfx.ultBurst();
          spawnShockwave(fighter.x, fighter.y - 75, fighter.cfg.standPrimary, 90);
          spawnText(fighter.x, fighter.y - 128, id === "devo" ? "GRUDGE COUNTER!" : "BLUFF COUNTER!", fighter.cfg.standPrimary, 22);
          return;
        }
        if (id === "rubbersoul") {
          fighter.attackType = "barge";
          fighter.attackDuration = 0.38;
          fighter.hitDelivered = false;
          fighter.armorTimer = 0.35;
          fighter.vx = fighter.facing * 460;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "ACID SLAM!", "#facc15", 23);
          return;
        }
        if (id === "midler") {
          fighter.attackType = "shard_shot";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "MINERAL SHARDS!", "#22d3ee", 22);
          for (let i = -1; i <= 1; i++) {
            match.projectiles.push({ owner: fighter.side, kind: "emerald", x: fighter.x + fighter.facing * 42, y: fighter.y - 80 + i * 16, vx: fighter.facing * 780, vy: i * 32, dmg: 4.8, color: "#22d3ee", life: 1.3 });
          }
          return;
        }
        if (id === "terence" || id === "tennille" || id === "forever") {
          fighter.attackType = "string_whip";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          fighter.beamFx = { kind: "string", reach: 275, timer: 0.28 };
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, id === "terence" ? "PUPPET GRAB!" : id === "forever" ? "STEEL CHAIN!" : "WHIRLPOOL!", fighter.cfg.standPrimary, 22);
          return;
        }
        if (id === "death13" || id === "kennyg") {
          fighter.attackType = "teleport_slash";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          spawnParticles(fighter.x, fighter.y - 70, "#a855f7", 16, 260);
          fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x + opponent.facing * -86));
          fighter.facing = opponent.x >= fighter.x ? 1 : -1;
          sfx.timeStop();
          spawnText(fighter.x, fighter.y - 135, id === "death13" ? "LALI-HO!!" : "ILLUSION BLINK!", "#a855f7", 23);
          return;
        }
        if (id === "cameo" || id === "zz") {
          fighter.attackType = "barge";
          fighter.attackDuration = 0.38;
          fighter.hitDelivered = false;
          fighter.armorTimer = 0.35;
          fighter.vx = fighter.facing * 520;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 130, id === "zz" ? "TURBO RAM!!" : "WISH SMASH!!", fighter.cfg.standPrimary, 23);
          return;
        }
        if (id === "nena") {
          fighter.attackType = "phase_slash";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 360;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "EMPRESS CLAW!", "#ec4899", 22);
          return;
        }
        if (id === "oingoboingo") {
          fighter.attackType = "counter_stance";
          fighter.attackDuration = 0.56;
          fighter.counterTimer = 0.55;
          fighter.hitDelivered = true;
          fighter.vx = 0;
          sfx.ultBurst();
          spawnShockwave(fighter.x, fighter.y - 75, "#4ade80", 90);
          spawnText(fighter.x, fighter.y - 128, "TOHTH PROPHECY!", "#4ade80", 22);
          return;
        }
        if (id === "akira") {
          fighter.attackType = "sky_lightning";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = true;
          sfx.ko();
          const lx = opponent.x;
          spawnShockwave(lx, GROUND_Y - 55, "#facc15", 145);
          spawnText(lx, GROUND_Y - 140, "⚡ CHILI PEPPER!", "#facc15", 23);
          if (Math.abs(opponent.x - lx) < 80) applyHit(fighter, opponent, 12, 220, -250, true, "ZAPPED!", { guardBreak: true });
          return;
        }
        if (id === "yukako" || id === "hazamada") {
          fighter.attackType = "phase_slash";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 360;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, id === "yukako" ? "HAIR BIND!" : "SURFACE SLAM!", fighter.cfg.standPrimary, 22);
          return;
        }
        if (id === "shigechi" || id === "toyohiro") {
          fighter.attackType = "tiny_squad";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, id === "shigechi" ? "HARVEST SWARM!" : "STEEL BOLTS!", fighter.cfg.standPrimary, 22);
          for (let i = 0; i < 4; i++) {
            match.projectiles.push({ owner: fighter.side, kind: "tracer", x: fighter.x + fighter.facing * (35 + i * 20), y: fighter.y - 84 + (i % 2) * 18, vx: fighter.facing * 820, vy: 0, dmg: 3.4, color: fighter.cfg.standPrimary, life: 1.25 });
          }
          return;
        }
        if (id === "yuya" || id === "mikitaka") {
          fighter.attackType = "flash_pierce";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 680;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, id === "yuya" ? "60KM/H CHASE!" : "SPRING MORPH!", fighter.cfg.standPrimary, 22);
          return;
        }
        if (id === "angelo") {
          fighter.attackType = "acid_mist";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "RAIN AMBUSH!", "#38bdf8", 22);
          match.projectiles.push({ owner: fighter.side, kind: "acidmist", x: fighter.x + fighter.facing * 48, y: fighter.y - 72, vx: fighter.facing * 260, vy: 0, dmg: 11, color: "#38bdf8", life: 2.4 });
          return;
        }
        if (id === "terunosuke") {
          fighter.attackType = "outlet_trap";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = true;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "ENIGMA PAPER TRAP!", "#facc15", 22);
          match.projectiles.push({ owner: fighter.side, kind: "outlet", x: Math.max(75, Math.min(ARENA_W - 75, fighter.x + fighter.facing * 130)), y: GROUND_Y - 12, vx: 0, vy: 0, dmg: 11, color: "#facc15", life: 7.0 });
          return;
        }
        if (id === "tamami") {
          fighter.attackType = "cheap_shot";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 420;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "PAY UP! SCAM!", "#facc15", 22);
          return;
        }
        if (id === "tonio") {
          fighter.attackType = "space_swipe";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 260;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "PLATTER SLAM!", "#facc15", 22);
          return;
        }
        if (id === "aya" || id === "ken") {
          fighter.attackType = "flash_pierce";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 640;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, id === "aya" ? "SPARKLE DASH!" : "SCISSORS DASH!", fighter.cfg.standPrimary, 22);
          return;
        }
        if (id === "cheaptrick") {
          fighter.attackType = "acid_mist";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = true;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "HEY! WHISPER!", "#a855f7", 22);
          match.projectiles.push({ owner: fighter.side, kind: "acidmist", x: fighter.x + fighter.facing * 48, y: fighter.y - 72, vx: fighter.facing * 270, vy: 0, dmg: 11, color: "#a855f7", life: 2.4 });
          return;
        }
        if (id === "ratt") {
          fighter.attackType = "outlet_trap";
          fighter.attackDuration = 0.32;
          fighter.hitDelivered = true;
          sfx.ultBurst();
          spawnText(fighter.x, fighter.y - 128, "RATT AMBUSH!", "#4ade80", 22);
          match.projectiles.push({ owner: fighter.side, kind: "outlet", x: Math.max(75, Math.min(ARENA_W - 75, fighter.x + fighter.facing * 135)), y: GROUND_Y - 12, vx: 0, vy: 0, dmg: 11, color: "#4ade80", life: 7.0 });
          return;
        }
        if (id === "straycat") {
          fighter.attackType = "counter_stance";
          fighter.attackDuration = 0.58;
          fighter.counterTimer = 0.56;
          fighter.hitDelivered = true;
          fighter.vx = 0;
          sfx.ultBurst();
          spawnShockwave(fighter.x, fighter.y - 75, "#e0f2fe", 95);
          spawnText(fighter.x, fighter.y - 128, "AIR SHIELD!", "#e0f2fe", 22);
          return;
        }
        if (id === "yoshihiro") {
          fighter.attackType = "teleport_slash";
          fighter.attackDuration = 0.34;
          fighter.hitDelivered = false;
          spawnParticles(fighter.x, fighter.y - 70, "#facc15", 16, 260);
          fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x + opponent.facing * -86));
          fighter.facing = opponent.x >= fighter.x ? 1 : -1;
          sfx.timeStop();
          spawnText(fighter.x, fighter.y - 135, "PHOTO BLINK!", "#facc15", 23);
          return;
        }
      }

      fighter.state = "attack";
      fighter.attackElapsed = 0;
      if (id === "jotaro") {
        fighter.attackType = "starfinger";
        fighter.attackDuration = 0.36;
        fighter.hitDelivered = false;
        fighter.beamFx = { kind: "starfinger", reach: 245, timer: 0.28 };
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 128, "STAR FINGER!!", "#a855f7", 23);
      } else if (id === "dio") {
        const dist = Math.abs(opponent.x - fighter.x);
        if (dist < 135) {
          fighter.attackType = "blood_drain";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.vx = fighter.facing * 140;
          sfx.whoosh();
          spawnText(fighter.x, fighter.y - 128, "BLOOD DRAIN!", "#ef4444", 22);
        } else {
          fighter.attackType = "eyelaser";
          fighter.attackDuration = 0.36;
          fighter.hitDelivered = false;
          fighter.beamFx = { kind: "eyelaser", reach: 420, timer: 0.26 };
          sfx.knife();
          spawnText(fighter.x, fighter.y - 128, "STINGY EYES!", "#ef4444", 22);
        }
      } else if (id === "josuke") {
        fighter.attackType = "bearing";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "BEARING SHOT!", "#facc15", 22);
        match.projectiles.push({
          owner: fighter.side,
          kind: "bearing",
          x: fighter.x + fighter.facing * 38,
          y: fighter.y - 78,
          vx: fighter.facing * 780,
          vy: 0,
          dmg: 9,
          color: "#facc15",
          life: 1.2,
        });
      } else if (id === "giorno") {
        fighter.attackType = "counter_stance";
        fighter.attackDuration = 0.56;
        fighter.counterTimer = 0.54;
        fighter.hitDelivered = true;
        fighter.vx = 0;
        sfx.ultBurst();
        spawnShockwave(fighter.x, fighter.y - 75, "#4ade80", 78);
        spawnText(fighter.x, fighter.y - 128, "LIFE REFLECTOR!", "#4ade80", 22);
      } else if (id === "kira") {
        fighter.attackType = "plant_bomb";
        fighter.attackDuration = 0.3;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "FIRST BOMB SET!", "#facc15", 21);
        match.projectiles.push({
          owner: fighter.side,
          kind: "bombcoin",
          x: fighter.x + fighter.facing * 52,
          y: fighter.y - 45,
          vx: fighter.facing * 240,
          vy: -160,
          dmg: 12,
          color: "#facc15",
          life: 7.0,
        });
      } else if (id === "polnareff") {
        fighter.attackType = "rapier_shot";
        fighter.attackDuration = 0.36;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "SHOOTING STAR!", "#38bdf8", 23);
        match.projectiles.push({
          owner: fighter.side,
          kind: "rapier_shot",
          x: fighter.x + fighter.facing * 45,
          y: fighter.y - 78,
          vx: fighter.facing * 920,
          vy: 0,
          dmg: 11,
          color: "#38bdf8",
          life: 1.1,
        });
      } else if (id === "diavolo") {
        // EPITAPH FORESIGHT Counter Stance!
        fighter.attackType = "epitaph_stance";
        fighter.attackDuration = 0.62;
        fighter.epitaphTimer = 0.6;
        fighter.hitDelivered = true;
        fighter.vx = 0;
        sfx.timeStop();
        spawnShockwave(fighter.x, fighter.y - 75, "#dc2626", 85);
        spawnText(fighter.x, fighter.y - 128, "EPITAPH!", "#ef4444", 23);
      } else if (id === "joseph") {
        // BOOMERANG CLACKER VOLLEY!
        fighter.attackType = "clacker";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "CLACKER VOLLEY!", "#facc15", 22);
        match.projectiles.push({
          owner: fighter.side,
          kind: "clacker",
          x: fighter.x + fighter.facing * 40,
          y: fighter.y - 74,
          vx: fighter.facing * 590,
          vy: 0,
          dir: fighter.facing,
          dmg: 9,
          color: "#facc15",
          life: 1.45,
          maxLife: 1.45,
        });
      } else if (id === "avdol") {
        // CROSSFIRE HURRICANE blazing fireball!
        fighter.attackType = "crossfire";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 128, "CROSSFIRE HURRICANE!", "#f97316", 22);
        match.projectiles.push({
          owner: fighter.side,
          kind: "fireball",
          x: fighter.x + fighter.facing * 48,
          y: fighter.y - 74,
          vx: fighter.facing * 560,
          vy: 0,
          dmg: 12,
          color: "#f97316",
          life: 1.5,
        });
      } else if (id === "kakyoin") {
        // EMERALD SPLASH 3-shard spread!
        fighter.attackType = "emerald_splash";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "EMERALD SPLASH!", "#22c55e", 23);
        for (let i = 0; i < 3; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "emerald",
            x: fighter.x + fighter.facing * 42,
            y: fighter.y - 84 + i * 14,
            vx: fighter.facing * (740 + i * 45),
            vy: (i - 1) * 34,
            dmg: 4.5,
            color: "#22c55e",
            life: 1.35,
          });
        }
      } else if (id === "pucci") {
        // WHITESNAKE DISC STEAL: slices across & steals 18% Stand Energy!
        fighter.attackType = "disc_throw";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "STAND DISC!", "#f8fafc", 23);
        match.projectiles.push({
          owner: fighter.side,
          kind: "disc",
          x: fighter.x + fighter.facing * 44,
          y: fighter.y - 76,
          vx: fighter.facing * 720,
          vy: 0,
          dmg: 10,
          color: "#f8fafc",
          life: 1.35,
        });
      } else if (id === "jolyne") {
        // STONE FREE STRING WHIP PULL!
        fighter.attackType = "string_whip";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        fighter.beamFx = { kind: "string", reach: 285, timer: 0.28 };
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "STRING WHIP!", "#22d3ee", 23);
      } else if (id === "petshop") {
        // HORUS ICICLE SPEAR (chills & slows opponent!)
        fighter.attackType = "icicle_shot";
        fighter.attackDuration = 0.3;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "HORUS ICICLE!", "#38bdf8", 22);
        match.projectiles.push({
          owner: fighter.side,
          kind: "icicle",
          x: fighter.x + fighter.facing * 44,
          y: fighter.y - 82,
          vx: fighter.facing * 800,
          vy: 0,
          dmg: 10,
          color: "#38bdf8",
          life: 1.3,
        });
      } else if (id === "mariah") {
        // BASTET ELECTRICAL OUTLET TRAP on floor!
        fighter.attackType = "outlet_trap";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 128, "BASTET OUTLET!", "#ec4899", 22);
        match.projectiles.push({
          owner: fighter.side,
          kind: "outlet",
          x: Math.max(75, Math.min(ARENA_W - 75, fighter.x + fighter.facing * 125)),
          y: GROUND_Y - 14,
          vx: 0,
          vy: 0,
          dmg: 11,
          color: "#ec4899",
          life: 7.5,
        });
      } else if (id === "anubis") {
        // ANUBIS PHASE SLASH: cursed blade phases right through blocks (GUARD BREAK!)
        fighter.attackType = "phase_slash";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 260;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "PHASE SLASH!", "#a855f7", 23);
      } else if (id === "steelydan") {
        // LOVERS PAIN-LINK PARASITE!
        fighter.attackType = "lovers_shot";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "LOVERS LINK!", "#ec4899", 22);
        match.projectiles.push({
          owner: fighter.side,
          kind: "lovers",
          x: fighter.x + fighter.facing * 42,
          y: fighter.y - 76,
          vx: fighter.facing * 650,
          vy: 0,
          dmg: 7,
          color: "#f472b6",
          life: 1.4,
        });
      } else if (id === "arabiafats") {
        // THE SUN SOLAR RAY LASER!
        fighter.attackType = "solar_ray";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "SOLAR RAY!", "#fef08a", 23);
        match.projectiles.push({
          owner: fighter.side,
          kind: "solar",
          x: fighter.x + fighter.facing * 45,
          y: fighter.y - 84,
          vx: fighter.facing * 940,
          vy: 0,
          dmg: 11,
          color: "#fef08a",
          life: 1.1,
        });
      } else if (id === "iggy") {
        // THE FOOL SAND CLAW: fast Guard-Breaking sand slash!
        fighter.attackType = "phase_slash";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 360;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 125, "SAND CLAW!", "#eab308", 22);
      } else if (id === "holhorse") {
        // EMPEROR CURVE SHOT: homing mid-air curving bullet!
        fighter.attackType = "curve_shot";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "EMPEROR CURVE!", "#facc15", 22);
        match.projectiles.push({
          owner: fighter.side,
          kind: "homing_bullet",
          x: fighter.x + fighter.facing * 45,
          y: fighter.y - 82,
          vx: fighter.facing * 520,
          vy: -90,
          dmg: 10,
          color: "#facc15",
          life: 2.2,
        });
      } else if (id === "grayfly") {
        // TOWER OF GRAY STING DART: fast piercing dash Guard Break!
        fighter.attackType = "flash_pierce";
        fighter.attackDuration = 0.3;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 720;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "STING DART!", "#22c55e", 22);
      } else if (id === "rohan") {
        // HEAVEN'S DOOR OPEN PAGE: throws glowing manga page that drains 20% Stand & slows!
        fighter.attackType = "open_page";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "HEAVEN'S DOOR!", "#4ade80", 23);
        match.projectiles.push({
          owner: fighter.side,
          kind: "inkpage",
          x: fighter.x + fighter.facing * 45,
          y: fighter.y - 78,
          vx: fighter.facing * 640,
          vy: 0,
          dmg: 9,
          color: "#fef08a",
          life: 1.4,
        });
      } else if (id === "okuyasu") {
        // ZA HANDO SCRAPE PULL: erases space & teleports opponent right in front of Okuyasu!
        fighter.attackType = "scrape_pull";
        fighter.attackDuration = 0.36;
        fighter.hitDelivered = true;
        sfx.timeStop();
        match.shake = 14;
        const targetX = Math.max(70, Math.min(ARENA_W - 70, fighter.x + fighter.facing * 92));
        spawnShockwave(opponent.x, opponent.y - 75, "#38bdf8", 130);
        opponent.x = targetX;
        spawnShockwave(opponent.x, opponent.y - 75, "#facc15", 110);
        spawnText(opponent.x, opponent.y - 140, "SPACE ERASED!!", "#38bdf8", 24);
        applyHit(fighter, opponent, 8, 80, -120, false, "OI JOSUKE!", { guardBreak: true });
      } else if (id === "keicho") {
        // BAD COMPANY TINY SQUAD: 4-shot miniature rifle tracer volley!
        fighter.attackType = "tiny_squad";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "OPEN FIRE!", "#22c55e", 22);
        for (let i = 0; i < 4; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "tracer",
            x: fighter.x + fighter.facing * (35 + i * 22),
            y: fighter.y - 84 + (i % 2) * 18,
            vx: fighter.facing * 860,
            vy: 0,
            dmg: 3.2,
            color: "#4ade80",
            life: 1.2,
          });
        }
      } else if (id === "trish") {
        // SPICE GIRL RUBBER BOUNCE WAVE!
        fighter.attackType = "rubber_bounce";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 128, "WANNABEEE!!", "#f472b6", 23);
        match.projectiles.push({
          owner: fighter.side,
          kind: "rubber",
          x: fighter.x + fighter.facing * 45,
          y: fighter.y - 68,
          vx: fighter.facing * 560,
          vy: 0,
          dmg: 11,
          color: "#f472b6",
          life: 1.35,
        });
      } else if (id === "bucciarati") {
        // STICKY FINGERS ZIPPER PORTAL BEHIND OPPONENT!
        fighter.attackType = "teleport_slash";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        spawnParticles(fighter.x, fighter.y - 70, "#38bdf8", 16, 260);
        fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x + opponent.facing * -86));
        fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        fighter.vx = fighter.facing * 130;
        sfx.timeStop();
        spawnShockwave(fighter.x, fighter.y - 75, "#38bdf8", 110);
        spawnText(fighter.x, fighter.y - 135, "STICKY FINGERS!", "#38bdf8", 23);
      } else if (id === "mista") {
        // SEX PISTOLS HOMING RICOCHET BULLET!
        fighter.attackType = "curve_shot";
        fighter.attackDuration = 0.3;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "PASS IT, NO. 3!", "#facc15", 22);
        match.projectiles.push({
          owner: fighter.side,
          kind: "homing_bullet",
          x: fighter.x + fighter.facing * 44,
          y: fighter.y - 80,
          vx: fighter.facing * 540,
          vy: -85,
          dmg: 10,
          color: "#facc15",
          life: 2.2,
        });
      } else if (id === "narancia") {
        // AEROSMITH VOLA MACHINE GUN TRACER BURST!
        fighter.attackType = "tiny_squad";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "VOLA VOLA!!", "#f97316", 22);
        for (let i = 0; i < 4; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "tracer",
            x: fighter.x + fighter.facing * (35 + i * 20),
            y: fighter.y - 86 + (i % 2) * 18,
            vx: fighter.facing * 880,
            vy: 0,
            dmg: 3.2,
            color: "#f97316",
            life: 1.2,
          });
        }
      } else if (id === "koichi") {
        // ECHOES ACT 3: 3-FREEZE HEAVY GRAVITY SLAM!
        fighter.attackType = "three_freeze";
        fighter.attackDuration = 0.38;
        fighter.hitDelivered = true;
        sfx.ko();
        opponent.drowsyTimer = 3.2;
        spawnShockwave(opponent.x, GROUND_Y - 30, "#22c55e", 150);
        spawnGroundCrack(opponent.x, 140);
        spawnText(opponent.x, opponent.y - 140, "ACT 3: 3-FREEZE!!", "#22c55e", 25);
        if (Math.abs(opponent.x - fighter.x) < 360) {
          applyHit(fighter, opponent, 11, 80, 0, true, "HEAVY!!", { guardBreak: true });
        }
      } else if (id === "weather") {
        // WEATHER REPORT SKY LIGHTNING BOLT!
        fighter.attackType = "sky_lightning";
        fighter.attackDuration = 0.38;
        fighter.hitDelivered = true;
        sfx.ko();
        triggerImpactFlash(65);
        const lx = opponent.x;
        spawnShockwave(lx, GROUND_Y - 50, "#38bdf8", 145);
        spawnParticles(lx, GROUND_Y - 70, "#fef08a", 24, 340);
        spawnText(lx, GROUND_Y - 145, "⚡ LIGHTNING!!", "#38bdf8", 25);
        if (Math.abs(opponent.x - lx) < 75) {
          applyHit(fighter, opponent, 12, 220, -240, true, "ZAPPED!!", { guardBreak: true });
        }
      } else if (id === "kars") {
        // KARS LIGHT MODE BLADE GUARD-BREAK SLASH!
        fighter.attackType = "phase_slash";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 360;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "LIGHT MODE BLADE!", "#fef08a", 23);
      } else if (id === "caesar") {
        // CAESAR 3 HAMON BUBBLE CUTTERS!
        fighter.attackType = "bubble_cutter";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "BUBBLE CUTTER!", "#facc15", 23);
        for (let i = 0; i < 3; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "bubble",
            x: fighter.x + fighter.facing * (36 + i * 18),
            y: fighter.y - 84 + (i - 1) * 18,
            vx: fighter.facing * 560,
            vy: (i - 1) * 28,
            dmg: 4.8,
            color: "#facc15",
            life: 1.5,
          });
        }
      } else if (id === "vanillaice") {
        // CREAM VOID BALL: invincible dark dimension dash straight through opponent!
        fighter.attackType = "flash_pierce";
        fighter.attackDuration = 0.38;
        fighter.phaseTimer = 0.42;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 690;
        sfx.timeStop();
        spawnShockwave(fighter.x, fighter.y - 75, "#a855f7", 110);
        spawnText(fighter.x, fighter.y - 130, "CREAM: VOID BALL!!", "#a855f7", 24);
      } else if (id === "ermes") {
        // KISS STICKER SLAM: double-impact Guard-Breaking shockwave!
        fighter.attackType = "space_swipe";
        fighter.attackDuration = 0.36;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 260;
        sfx.ko();
        spawnShockwave(fighter.x + fighter.facing * 55, fighter.y - 70, "#ec4899", 115);
        spawnText(fighter.x, fighter.y - 130, "DOUBLE IMPACT!!", "#ec4899", 24);
      } else if (id === "jonathan") {
        // JONATHAN HAMON ZOOM PUNCH!
        fighter.attackType = "starfinger";
        fighter.attackDuration = 0.36;
        fighter.hitDelivered = false;
        fighter.beamFx = { kind: "starfinger", reach: 255, timer: 0.28 };
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 130, "ZOOM PUNCH!!", "#facc15", 24);
      } else if (id === "ndoul") {
        fighter.attackType = "string_whip";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        fighter.beamFx = { kind: "string", reach: 280, timer: 0.28 };
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "GEB WATER CLAW!", "#38bdf8", 22);
      } else if (id === "jgeil") {
        fighter.attackType = "teleport_slash";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        spawnParticles(fighter.x, fighter.y - 70, "#facc15", 16, 260);
        fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x + opponent.facing * -86));
        fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        sfx.timeStop();
        spawnText(fighter.x, fighter.y - 135, "HANGED MAN FLASH!", "#facc15", 23);
      } else if (id === "enya" || id === "alessi") {
        fighter.attackType = "acid_mist";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, id === "enya" ? "JUSTICE FOG!" : "SETHAN SHADOW!", fighter.cfg.standPrimary, 22);
        match.projectiles.push({ owner: fighter.side, kind: "acidmist", x: fighter.x + fighter.facing * 48, y: fighter.y - 72, vx: fighter.facing * 260, vy: 0, dmg: 11, color: fighter.cfg.standPrimary, life: 2.4 });
      } else if (id === "devo") {
        fighter.attackType = "flash_pierce";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 640;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "EBONY DEVIL!", "#dc2626", 22);
      } else if (id === "rubbersoul" || id === "terence") {
        fighter.attackType = "counter_stance";
        fighter.attackDuration = 0.58;
        fighter.counterTimer = 0.56;
        fighter.hitDelivered = true;
        fighter.vx = 0;
        sfx.ultBurst();
        spawnShockwave(fighter.x, fighter.y - 75, fighter.cfg.standPrimary, 95);
        spawnText(fighter.x, fighter.y - 128, id === "rubbersoul" ? "SLIME ARMOR!" : "ATUM SOUL READ!", fighter.cfg.standPrimary, 22);
      } else if (id === "midler") {
        fighter.attackType = "rock_trap";
        fighter.attackDuration = 0.38;
        fighter.hitDelivered = true;
        sfx.ko();
        const mx = Math.max(80, Math.min(ARENA_W - 80, opponent.x));
        spawnGroundCrack(mx, 115);
        spawnText(mx, GROUND_Y - 140, "MINERAL JAWS!", "#22d3ee", 24);
        match.projectiles.push({ owner: fighter.side, kind: "rockpillar", x: mx, y: GROUND_Y, vx: 0, vy: 0, dmg: 12, color: "#22d3ee", life: 0.42, hasHit: false });
      } else if (id === "darby") {
        fighter.attackType = "disc_throw";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "OSIRIS SOUL CHIP!", "#a855f7", 22);
        match.projectiles.push({ owner: fighter.side, kind: "disc", x: fighter.x + fighter.facing * 44, y: fighter.y - 76, vx: fighter.facing * 700, vy: 0, dmg: 10, color: "#facc15", life: 1.4 });
      } else if (id === "tennille") {
        fighter.attackType = "scale_shot";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "RAZOR SCALES!", "#38bdf8", 22);
        for (let i = -1; i <= 1; i++) {
          match.projectiles.push({ owner: fighter.side, kind: "icicle", x: fighter.x + fighter.facing * 42, y: fighter.y - 80 + i * 15, vx: fighter.facing * 780, vy: i * 32, dmg: 4.8, color: "#38bdf8", life: 1.3 });
        }
      } else if (id === "death13") {
        fighter.attackType = "phase_slash";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 380;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "DREAM SCYTHE!!", "#a855f7", 23);
      } else if (id === "cameo") {
        fighter.attackType = "rock_trap";
        fighter.attackDuration = 0.38;
        fighter.hitDelivered = true;
        sfx.ko();
        const cx = Math.max(80, Math.min(ARENA_W - 80, opponent.x));
        spawnGroundCrack(cx, 115);
        spawnText(cx, GROUND_Y - 140, "HAIL 2 U! CLAY!", "#eab308", 23);
        match.projectiles.push({ owner: fighter.side, kind: "rockpillar", x: cx, y: GROUND_Y, vx: 0, vy: 0, dmg: 12, color: "#eab308", life: 0.42, hasHit: false });
      } else if (id === "zz" || id === "oingoboingo") {
        fighter.attackType = "crossfire";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 128, id === "zz" ? "GASOLINE BLAST!" : "ORANGE BOMB!!", "#f97316", 22);
        match.projectiles.push({ owner: fighter.side, kind: "fireball", x: fighter.x + fighter.facing * 46, y: fighter.y - 74, vx: fighter.facing * 560, vy: 0, dmg: 12, color: "#f97316", life: 1.5 });
      } else if (id === "forever") {
        fighter.attackType = "space_swipe";
        fighter.attackDuration = 0.38;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 240;
        sfx.ko();
        spawnShockwave(fighter.x + fighter.facing * 65, fighter.y - 75, "#94a3b8", 125);
        spawnText(fighter.x, fighter.y - 130, "ANCHOR SWIPE!!", "#94a3b8", 23);
      } else if (id === "nena") {
        fighter.attackType = "lovers_shot";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "EMPRESS STRIKE!", "#ec4899", 22);
        match.projectiles.push({ owner: fighter.side, kind: "lovers", x: fighter.x + fighter.facing * 42, y: fighter.y - 76, vx: fighter.facing * 650, vy: 0, dmg: 8, color: "#ec4899", life: 1.4 });
      } else if (id === "kennyg") {
        fighter.attackType = "acid_mist";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "TENORE SAX MAZE!", "#a855f7", 22);
        match.projectiles.push({ owner: fighter.side, kind: "acidmist", x: fighter.x + fighter.facing * 48, y: fighter.y - 72, vx: fighter.facing * 270, vy: 0, dmg: 11, color: "#a855f7", life: 2.4 });
      } else if (id === "akira") {
        fighter.attackType = "teleport_slash";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = false;
        spawnParticles(fighter.x, fighter.y - 70, "#facc15", 16, 280);
        fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x + opponent.facing * -86));
        fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        sfx.timeStop();
        spawnText(fighter.x, fighter.y - 135, "VOLT TELEPORT!", "#facc15", 23);
      } else if (id === "yukako") {
        fighter.attackType = "string_whip";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = false;
        fighter.beamFx = { kind: "hermit", reach: 285, timer: 0.28 };
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "LOVE DELUXE!", "#a855f7", 23);
      } else if (id === "shigechi") {
        fighter.attackType = "disc_throw";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "HARVEST STEAL!", "#facc15", 22);
        match.projectiles.push({ owner: fighter.side, kind: "disc", x: fighter.x + fighter.facing * 44, y: fighter.y - 76, vx: fighter.facing * 680, vy: 0, dmg: 9, color: "#facc15", life: 1.4 });
      } else if (id === "yuya") {
        fighter.attackType = "blood_drain";
        fighter.attackDuration = 0.36;
        fighter.hitDelivered = false;
        fighter.vx = fighter.facing * 280;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "HIGHWAY DRAIN!", "#a855f7", 22);
      } else if (id === "angelo") {
        fighter.attackType = "scale_shot";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "AQUA NECKLACE!", "#38bdf8", 22);
        for (let i = -1; i <= 1; i++) {
          match.projectiles.push({ owner: fighter.side, kind: "icicle", x: fighter.x + fighter.facing * 42, y: fighter.y - 80 + i * 16, vx: fighter.facing * 760, vy: i * 32, dmg: 4.8, color: "#38bdf8", life: 1.3 });
        }
      } else if (id === "hazamada" || id === "toyohiro") {
        fighter.attackType = "counter_stance";
        fighter.attackDuration = 0.6;
        fighter.counterTimer = 0.58;
        fighter.hitDelivered = true;
        fighter.vx = 0;
        sfx.ultBurst();
        spawnShockwave(fighter.x, fighter.y - 75, fighter.cfg.standPrimary, 95);
        spawnText(fighter.x, fighter.y - 128, id === "hazamada" ? "SURFACE COPY!" : "SUPER FLY REFLECT!", fighter.cfg.standPrimary, 22);
      } else if (id === "terunosuke") {
        fighter.attackType = "open_page";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "ENIGMA FOLD!", "#facc15", 22);
        match.projectiles.push({ owner: fighter.side, kind: "inkpage", x: fighter.x + fighter.facing * 45, y: fighter.y - 78, vx: fighter.facing * 640, vy: 0, dmg: 9, color: "#facc15", life: 1.4 });
      } else if (id === "mikitaka") {
        fighter.attackType = "rubber_bounce";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 128, "ALIEN BOUNCE!", "#22d3ee", 22);
        match.projectiles.push({ owner: fighter.side, kind: "rubber", x: fighter.x + fighter.facing * 44, y: fighter.y - 68, vx: fighter.facing * 580, vy: 0, dmg: 10, color: "#22d3ee", life: 1.35 });
      } else if (id === "tamami") {
        fighter.attackType = "three_freeze";
        fighter.attackDuration = 0.38;
        fighter.hitDelivered = true;
        sfx.ko();
        opponent.drowsyTimer = 3.2;
        spawnShockwave(opponent.x, GROUND_Y - 30, "#facc15", 150);
        spawnText(opponent.x, opponent.y - 140, "THE LOCK: GUILT!!", "#facc15", 24);
        if (Math.abs(opponent.x - fighter.x) < 360) applyHit(fighter, opponent, 11, 80, 0, true, "GUILTY!", { guardBreak: true });
      } else if (id === "tonio" || id === "aya") {
        fighter.attackType = "counter_stance";
        fighter.attackDuration = 0.56;
        fighter.counterTimer = 0.54;
        if (id === "tonio") fighter.hp = Math.min(fighter.maxHp, fighter.hp + 5);
        fighter.hitDelivered = true;
        fighter.vx = 0;
        sfx.ultBurst();
        spawnShockwave(fighter.x, fighter.y - 75, fighter.cfg.standPrimary, 92);
        spawnText(fighter.x, fighter.y - 128, id === "tonio" ? "PEARL JAM +5 HP!" : "CINDERELLA CHARM!", fighter.cfg.standPrimary, 21);
      } else if (id === "ken") {
        fighter.attackType = "disc_throw";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, "JAN-KEN STEAL!", "#4ade80", 22);
        match.projectiles.push({ owner: fighter.side, kind: "disc", x: fighter.x + fighter.facing * 44, y: fighter.y - 76, vx: fighter.facing * 700, vy: 0, dmg: 10, color: "#4ade80", life: 1.4 });
      } else if (id === "cheaptrick") {
        fighter.attackType = "teleport_slash";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = false;
        spawnParticles(fighter.x, fighter.y - 70, "#22c55e", 14, 240);
        fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x + opponent.facing * -82));
        fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        sfx.timeStop();
        spawnText(fighter.x, fighter.y - 135, "ON YOUR BACK!", "#22c55e", 23);
      } else if (id === "ratt" || id === "yoshihiro") {
        fighter.attackType = "dart_shot";
        fighter.attackDuration = 0.32;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 128, id === "ratt" ? "RATT MELT DARTS!" : "PHOTO BLADES!", fighter.cfg.standPrimary, 22);
        for (let i = -1; i <= 1; i++) {
          match.projectiles.push({ owner: fighter.side, kind: id === "ratt" ? "emerald" : "knife", x: fighter.x + fighter.facing * 42, y: fighter.y - 80 + i * 15, vx: fighter.facing * 820, vy: i * 28, dmg: 4.8, color: fighter.cfg.standPrimary, life: 1.3 });
        }
      } else if (id === "straycat") {
        fighter.attackType = "bubble_shot";
        fighter.attackDuration = 0.34;
        fighter.hitDelivered = true;
        sfx.whoosh();
        spawnText(fighter.x, fighter.y - 128, "AIR BUBBLE!!", "#f472b6", 22);
        match.projectiles.push({ owner: fighter.side, kind: "bubble", x: fighter.x + fighter.facing * 45, y: fighter.y - 78, vx: fighter.facing * 240, vy: 0, dmg: 13, color: "#e0f2fe", life: 4.0 });
      }
      return;
    } else if (type === "special") {
      // JJS Move [3]: unique per-fighter cooldown/damage (balanced), no meter cost!
      if ((fighter.cds?.[2] || 0) > 0) return;
      const spMod = getSpecialMod(fighter.cfg);
      let spCd = spMod ? spMod.cd : 6.2;
      let spDmg = spMod ? spMod.dmg : 1.0;
      if (spMod && spMod.twist === "overheat") {
        fighter.heat = Math.min(3, (fighter.heat || 0) + 1);
        fighter.heatTimer = 0;
        if (fighter.heat >= 2) { spCd = Math.round(spCd * 1.4 * 10) / 10; spDmg *= 0.85; spawnText(fighter.x, fighter.y - 160, "OVERHEATED!", "#f97316", 21); }
      }
      if (fighter.cfg.id === "keicho") fighter._ohStun = 1.0;
      if (fighter.cds) fighter.cds[2] = spCd;
      fighter._spMult = spDmg;
      fighter._spTimer = 1.6;
      fighter.standAlpha = 1;

      const st = fighter.cfg.specialType;
      if (st === "barrage" || st === "dashbarrage" || st === "rapier" || st === "hamonrush") {
        fighter.state = "barrage";
        fighter.attackType = st;
        fighter.barrageHitsLeft = st === "rapier" ? 7 : 6;
        fighter.barrageTick = 0.01;
        fighter.vx = fighter.facing * (st === "dashbarrage" || st === "hamonrush" ? 380 : st === "rapier" ? 260 : 140);
        spawnText(fighter.x, fighter.y - 125, fighter.cfg.barrageCry, fighter.cfg.standPrimary, 26);
        sfx.ultBurst();
      } else if (st === "ice_fan") {
        fighter.state = "attack";
        fighter.attackType = "ice_fan";
        fighter.attackDuration = 0.4;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 135, "HORUS GLACIER FAN!!", "#38bdf8", 25);
        for (let i = -2; i <= 2; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "icicle",
            x: fighter.x + fighter.facing * 45,
            y: fighter.y - 78 + i * 16,
            vx: fighter.facing * (720 + Math.abs(i) * 35),
            vy: i * 42,
            dmg: 4.5,
            color: "#38bdf8",
            life: 1.4,
          });
        }
      } else if (st === "magnet_pull") {
        fighter.state = "attack";
        fighter.attackType = "magnet_pull";
        fighter.attackDuration = 0.44;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        match.shake = 16;
        spawnShockwave(opponent.x, opponent.y - 75, "#ec4899", 160);
        spawnText(opponent.x, opponent.y - 140, "BASTET MAGNET PULL!!", "#ec4899", 25);
        if (Math.abs(opponent.x - fighter.x) < 480) {
          applyHit(fighter, opponent, 14, 480, -140, true, "MAGNETIZED!", { pull: true, guardBreak: true });
        }
      } else if (st === "flesh_spike") {
        fighter.state = "attack";
        fighter.attackType = "flesh_spike";
        fighter.attackDuration = 0.4;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.ko();
        opponent.loversLinkTimer = 5.5;
        spawnShockwave(opponent.x, opponent.y - 75, "#ec4899", 145);
        spawnParticles(opponent.x, opponent.y - 75, "#ef4444", 24, 320);
        spawnText(opponent.x, opponent.y - 140, "FLESH BUD SPIKE!!", "#ec4899", 25);
        applyHit(fighter, opponent, 14, 240, -180, true, "PAIN SPIKE!", { guardBreak: true });
      } else if (st === "solar_volley") {
        fighter.state = "attack";
        fighter.attackType = "solar_volley";
        fighter.attackDuration = 0.42;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 135, "THE SUN: RAY VOLLEY!!", "#fef08a", 25);
        for (let i = -2; i <= 2; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "solar",
            x: fighter.x + fighter.facing * 45,
            y: fighter.y - 84 + i * 16,
            vx: fighter.facing * (840 + Math.abs(i) * 40),
            vy: i * 38,
            dmg: 4.8,
            color: "#fef08a",
            life: 1.3,
          });
        }
      } else if (st === "emperor_loop") {
        fighter.state = "attack";
        fighter.attackType = "emperor_loop";
        fighter.attackDuration = 0.4;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 135, "EMPEROR HOMING LOOP!!", "#facc15", 24);
        for (let i = 0; i < 4; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "homing_bullet",
            x: fighter.x + fighter.facing * 40,
            y: fighter.y - 95 + i * 18,
            vx: fighter.facing * (460 + i * 50),
            vy: (i - 1.5) * 95,
            dmg: 4.5,
            color: "#facc15",
            life: 2.3,
          });
        }
      } else if (st === "rohan_command") {
        fighter.state = "attack";
        fighter.attackType = "rohan_command";
        fighter.attackDuration = 0.42;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.timeStop();
        spawnShockwave(opponent.x, opponent.y - 75, "#4ade80", 160);
        spawnText(opponent.x, opponent.y - 145, "FLY BACK AT 70KM/H!!", "#4ade80", 25);
        applyHit(fighter, opponent, 15, 620, -240, true, "WRITTEN!!", { guardBreak: true });
      } else if (st === "hand_blink") {
        fighter.state = "attack";
        fighter.attackType = "space_swipe";
        fighter.attackDuration = 0.42;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = false;
        sfx.timeStop();
        spawnParticles(fighter.x, fighter.y - 75, "#38bdf8", 18, 260);
        fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x - fighter.facing * 88));
        fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        spawnShockwave(fighter.x, fighter.y - 75, "#38bdf8", 130);
        spawnText(fighter.x, fighter.y - 140, "THE HAND BLINK!!", "#38bdf8", 25);
      } else if (st === "apache_strike") {
        fighter.state = "attack";
        fighter.attackType = "apache_strike";
        fighter.attackDuration = 0.42;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.ko();
        spawnText(fighter.x, fighter.y - 135, "APACHE MISSILE STRIKE!!", "#f97316", 24);
        for (let i = 0; i < 4; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "missile",
            x: fighter.x + fighter.facing * (35 + i * 20),
            y: fighter.y - 110 + i * 22,
            vx: fighter.facing * (540 + i * 40),
            vy: 30,
            dmg: 6.5,
            color: "#f97316",
            life: 1.5,
          });
        }
      } else if (st === "d4c_clones") {
        fighter.state = "attack";
        fighter.attackType = "d4c_clones";
        fighter.attackDuration = 0.42;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.timeStop();
        spawnText(fighter.x, fighter.y - 135, "D4C: DIMENSION CLONES!!", "#f472b6", 24);
        match.chariotPhantoms = [
          { owner: fighter.side, x: Math.max(40, opponent.x - 240), targetX: opponent.x + 120, dir: 1, delay: 0.04, hit: false, life: 0.6 },
          { owner: fighter.side, x: Math.min(ARENA_W - 40, opponent.x + 240), targetX: opponent.x - 120, dir: -1, delay: 0.18, hit: false, life: 0.6 },
        ];
      } else if (st === "cmoon_special") {
        // PUCCI SPECIAL: SUMMON C-MOON — GRAVITY INVERSION WAVE!
        fighter.state = "attack";
        fighter.attackType = "cmoon_special";
        fighter.attackDuration = 0.48;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        fighter.cmoonTimer = 1.35;
        fighter.standAlpha = 1;
        sfx.timeStop();
        triggerImpactFlash(90);
        voice.speak("C-Moon! Gravity Inversion!", 0.82, 1.18);
        showCutIn(fighter.cfg, "C-MOON: GRAVITY INVERSION!", 850, "cmoon");
        match.shake = 18;
        spawnShockwave(fighter.x + fighter.facing * 90, fighter.y - 75, "#22c55e", 185);
        spawnShockwave(opponent.x, opponent.y - 75, "#4ade80", 155);
        spawnParticles(opponent.x, opponent.y - 75, "#22c55e", 26, 360);
        spawnGroundCrack(opponent.x, 140);
        spawnText(opponent.x, opponent.y - 145, "C-MOON: GRAVITY FLIP!!", "#4ade80", 26);
        if (Math.abs(opponent.x - fighter.x) < 420) {
          applyHit(fighter, opponent, 16, 380, -520, true, "INVERTED!!", { guardBreak: true });
        }
      } else if (st === "timeerase") {
        // Diavolo Invincible Time Erase Phase Dash -> appears behind opponent!
        fighter.state = "attack";
        fighter.attackType = "timeerase_dash";
        fighter.attackDuration = 0.52;
        fighter.attackElapsed = 0;
        fighter.phaseTimer = 0.45;
        fighter.hitDelivered = false;
        sfx.timeStop();
        spawnParticles(fighter.x, fighter.y - 75, "#dc2626", 20, 280);
        triggerTimeSkip(fighter, fighter.x, fighter.y);
        fighter.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x - opponent.facing * 92));
        fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        fighter.vx = fighter.facing * 180;
        spawnShockwave(fighter.x, fighter.y - 75, "#ef4444", 110);
        spawnText(fighter.x, fighter.y - 135, "TIME ERASED!", "#ef4444", 26);
      } else if (st === "sha") {
        fighter.state = "attack";
        fighter.attackType = "sha";
        fighter.attackDuration = 0.34;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 125, "LOOK OVER HERE!", "#4ade80", 24);
        match.projectiles.push({
          owner: fighter.side,
          kind: "sha",
          x: fighter.x + fighter.facing * 42,
          y: GROUND_Y - 16,
          vx: fighter.facing * 260,
          vy: 0,
          dmg: 16,
          color: "#4ade80",
          life: 3.4,
        });
      } else if (st === "knives") {
        fighter.state = "attack";
        fighter.attackType = "knives";
        fighter.attackDuration = 0.34;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 125, "CHECKMATE!", "#facc15", 24);
        for (let i = 0; i < 4; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "knife",
            x: fighter.x + fighter.facing * 38,
            y: fighter.y - 88 + i * 16,
            vx: fighter.facing * (640 + i * 35),
            vy: (i - 1.5) * 28,
            dmg: 4.5,
            color: "#e2e8f0",
            life: 1.4,
          });
        }
      } else if (st === "crossfire_special") {
        fighter.state = "attack";
        fighter.attackType = "crossfire_special";
        fighter.attackDuration = 0.4;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.ko();
        spawnText(fighter.x, fighter.y - 135, "CROSSFIRE SPECIAL!!", "#f97316", 25);
        for (let i = -1; i <= 1; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "fireball",
            x: fighter.x + fighter.facing * 48,
            y: fighter.y - 74 + i * 24,
            vx: fighter.facing * (540 + Math.abs(i) * 40),
            vy: i * 55,
            dmg: 8.5,
            color: "#f97316",
            life: 1.5,
          });
        }
      } else if (st === "emerald_special") {
        fighter.state = "attack";
        fighter.attackType = "emerald_special";
        fighter.attackDuration = 0.4;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.knife();
        spawnText(fighter.x, fighter.y - 135, "EMERALD BARRAGE!!", "#22c55e", 25);
        for (let i = 0; i < 6; i++) {
          match.projectiles.push({
            owner: fighter.side,
            kind: "emerald",
            x: fighter.x + fighter.facing * (35 + i * 16),
            y: fighter.y - 96 + (i % 3) * 22,
            vx: fighter.facing * (760 + i * 35),
            vy: ((i % 3) - 1) * 32,
            dmg: 3.8,
            color: "#22c55e",
            life: 1.4,
          });
        }
      } else if (st === "lifesurge") {
        fighter.state = "attack";
        fighter.attackType = "lifesurge";
        fighter.attackDuration = 0.38;
        fighter.attackElapsed = 0;
        fighter.hitDelivered = true;
        sfx.ultBurst();
        spawnText(fighter.x, fighter.y - 125, "GOLD EXPERIENCE!", "#facc15", 24);
        match.projectiles.push({
          owner: fighter.side,
          kind: "surge",
          x: fighter.x + fighter.facing * 45,
          y: fighter.y - 58,
          vx: fighter.facing * 520,
          vy: 0,
          dmg: 14,
          color: "#facc15",
          life: 1.2,
        });
      }
      if (spMod && spMod.twist === "pull" && opponent.hp > 0 && Math.abs(opponent.x - fighter.x) < 480) {
        const beforeX = opponent.x;
        opponent.x = Math.max(70, Math.min(ARENA_W - 70, opponent.x + (fighter.x - opponent.x) * 0.3));
        if (Math.abs(opponent.x - beforeX) > 20) spawnText(opponent.x, opponent.y - 150, "STRUNG IN!", "#22d3ee", 20);
      }
      if (spMod && spMod.twist === "zip") { fighter.pendingZip = 0.85; spawnText(fighter.x, fighter.y - 155, "ZIP!", "#f472b6", 20); }
      if (spMod && spMod.twist === "mend") fighter.hp = Math.min(fighter.maxHp, fighter.hp + 3);
    } else if (type === "ult") {
      if (canTriggerManualFinisher(fighter, opponent)) {
        fighter.stand = 0;
        triggerDramaticFinisher(fighter.side, false);
        return;
      }
      if (fighter.stand < 100) return;
      fighter.stand = 0;
      fighter.standAlpha = 1;
      fighter.state = "ult";
      fighter.stateTimer = 0.55;
      fighter.vx = 0;

      const ut = fighter.cfg.ultType;
      triggerImpactFlash(110);
      voice.speak(fighter.cfg.ultName.replace(/[:!]/g, ""), 0.78, 1.12);
      const cutOverride =
        ut === "chariot_requiem"
          ? "chariot_requiem"
          : ut === "requiem"
          ? "ger"
          : ut === "made_in_heaven"
          ? "mih"
          : ut === "kars_ult"
          ? "kars_ult"
          : null;
      showCutIn(fighter.cfg, fighter.cfg.ultName, 1150, cutOverride);

      if (ut === "timestop") {
        sfx.timeStop();
        match.timeStopTimer = 3.2;
        match.timeStopOwner = fighter.side;
        match.timeStopRing = 1;
        match.shake = 16;
        fighter.state = "idle";
      } else if (ut === "roadroller") {
        sfx.timeStop();
        match.timeStopTimer = 1.6;
        match.timeStopOwner = fighter.side;
        match.timeStopRing = 1;
        match.shake = 18;
        match.roadRoller = {
          owner: fighter.side,
          x: opponent.x,
          y: -140,
          vy: 0,
          phase: "drop", // drop | slam
          timer: 0.9,
          hitDone: false,
        };
      } else if (ut === "healblast") {
        sfx.ultBurst();
        fighter.hp = Math.min(fighter.maxHp, fighter.hp + 22);
        spawnParticles(fighter.x, fighter.y - 60, "#4ade80", 24, 260);
        spawnText(fighter.x, fighter.y - 130, "+22 HP RESTORED!", "#4ade80", 24);
        match.shake = 15;
        match.projectiles.push({
          owner: fighter.side,
          kind: "diamond",
          x: fighter.x + fighter.facing * 50,
          y: fighter.y - 65,
          vx: fighter.facing * 620,
          vy: 0,
          dmg: 22,
          color: "#f472b6",
          life: 1.3,
        });
      } else if (ut === "requiem") {
        // GOLD EXPERIENCE REQUIEM: TRUE ANIME "RETURN TO ZERO" SEQUENCE!
        // Phase 1: Rewind enemy & erase projectiles with "WHA— WHA— WHA—" ghost clones!
        // Phase 2: GER flicks the compressed golden pebble beam (same balanced 4x6.5 dmg, NOT stronger!)
        // Phase 3: GER floats behind Giorno for 6.5s with 1 defensive Return-to-Zero nullify!
        sfx.timeStop();
        match.mangaFlash = 0.2;
        fighter.gerTimer = 6.5;
        fighter.gerNullify = true;
        fighter.standOn = true;
        fighter.standAlpha = 1;
        fighter.state = "ult";
        // Return enemy actions & projectiles to ZERO!
        match.projectiles = match.projectiles.filter((p) => p.owner === fighter.side);
        opponent.stand = 0;
        opponent.accelTimer = 0;
        opponent.epitaphTimer = 0;
        opponent.counterTimer = 0;
        opponent.hairRage = false;
        opponent.blocking = false;
        opponent.state = "hitstun";
        opponent.stateTimer = 1.05;
        opponent.vx = 0;
        const pushDir = opponent.x >= fighter.x ? 1 : -1;
        const rewEnd = Math.max(90, Math.min(ARENA_W - 90, opponent.x + pushDir * 170));
        match.gerRewind = {
          owner: fighter.side,
          targetSide: opponent.side,
          startX: opponent.x,
          endX: rewEnd,
          y: opponent.y,
          facing: opponent.facing,
          charId: opponent.cfg.id,
          timer: 1.05,
          maxTimer: 1.05,
          stepShown: 0,
          followBeam: true,
        };
        match.shake = 16;
        spawnShockwave(fighter.x, fighter.y - 80, "#facc15", 220);
        spawnShockwave(opponent.x, opponent.y - 80, "#fb7185", 170);
        spawnText(fighter.x, fighter.y - 155, "✨ THIS IS... REQUIEM.", "#facc15", 27);
        voice.speak("This is Requiem. You will never reach the truth!", 0.78, 1.08);
      } else if (ut === "bites") {
        sfx.timeStop();
        fighter.hp = Math.min(fighter.maxHp, fighter.hp + 15);
        spawnText(fighter.x, fighter.y - 135, "CLICK! +15 HP", "#f472b6", 24);
        match.shake = 22;
        match.bitesBlast = {
          owner: fighter.side,
          x: opponent.x,
          y: opponent.y - 60,
          radius: 14,
          timer: 0.85,
          detonated: false,
        };
      } else if (ut === "chariot_requiem") {
        // CHARIOT REQUIEM: SHADOW OF THE SOUL!
        sfx.timeStop();
        fighter.requiemTimer = 4.2;
        fighter.requiemBurstDone = false;
        fighter.standOn = true;
        fighter.standAlpha = 1;
        fighter.state = "idle";
        match.requiemEclipse = 4.2;
        opponent.drowsyTimer = 4.2;
        opponent.standOn = false;
        match.shake = 18;
        spawnShockwave(fighter.x, fighter.y - 80, "#c084fc", 210);
        spawnParticles(opponent.x, opponent.y - 75, "#a855f7", 24, 240);
        spawnText(opponent.x, opponent.y - 145, "SOUL DROWSINESS...", "#c084fc", 24);
      } else if (ut === "crimson_donut") {
        // Diavolo Ultimate: Erased Reality Teleport + Massive Crimson Donut!
        sfx.timeStop();
        fighter.phaseTimer = 0.6;
        spawnParticles(fighter.x, fighter.y - 75, "#dc2626", 26, 360);
        triggerTimeSkip(fighter, fighter.x, fighter.y);
        fighter.x = Math.max(75, Math.min(ARENA_W - 75, opponent.x - opponent.facing * 88));
        fighter.facing = opponent.x >= fighter.x ? 1 : -1;
        match.shake = 22;
        spawnShockwave(opponent.x, opponent.y - 75, "#dc2626", 180);
        spawnGroundCrack(opponent.x, 180);
        spawnText(opponent.x, opponent.y - 140, "ONLY THE RESULT REMAINS!", "#ef4444", 26);
        applyHit(fighter, opponent, 27, 440, -260, true, "KING CRIMSON!!", { guardBreak: true });
      } else if (ut === "hermit_overdrive") {
        sfx.ultBurst();
        match.shake = 20;
        spawnText(opponent.x, opponent.y - 145, "YOUR NEXT LINE IS: 'IMPOSSIBLE!'", "#facc15", 22);
        match.requiemBeam = {
          owner: fighter.side,
          x: fighter.x,
          targetX: opponent.x,
          color: "#a855f7",
          timer: 0.78,
          ticksLeft: 4,
          tickDelay: 0.06,
        };
      } else if (ut === "hellfire_ult") {
        sfx.ko();
        match.shake = 24;
        spawnText(opponent.x, opponent.y - 140, "YES, I AM!! HELLFIRE ANKH!", "#f97316", 25);
        match.bitesBlast = {
          owner: fighter.side,
          x: opponent.x,
          y: opponent.y - 65,
          color: "#f97316",
          radius: 18,
          timer: 0.9,
          detonated: false,
        };
      } else if (ut === "emerald_20m") {
        sfx.ultBurst();
        match.shake = 20;
        spawnText(opponent.x, opponent.y - 145, "20-METER EMERALD SPLASH!!", "#22c55e", 25);
        match.requiemBeam = {
          owner: fighter.side,
          x: fighter.x,
          targetX: opponent.x,
          color: "#22c55e",
          timer: 0.85,
          ticksLeft: 5,
          tickDelay: 0.06,
        };
      } else if (ut === "made_in_heaven") {
        // PUCCI ULTIMATE: TIME ACCELERATION + UNIVERSE RESET!
        sfx.timeStop();
        fighter.accelTimer = 4.4;
        fighter.accelBurstDone = false;
        fighter.standOn = true;
        fighter.standAlpha = 1;
        fighter.state = "idle";
        match.heavenAccel = 4.4;
        match.shake = 18;
        spawnShockwave(fighter.x, fighter.y - 80, "#fef08a", 210);
        spawnText(fighter.x, fighter.y - 145, "TIME ACCELERATES!!", "#fef08a", 26);
      } else if (ut === "mobius_ult") {
        // JOLYNE ULTIMATE: MÖBIUS STRIP HEAL + 1000-THROW STRING ORA BEAM!
        sfx.ultBurst();
        fighter.hp = Math.min(fighter.maxHp, fighter.hp + 14);
        fighter.counterTimer = 0.7;
        match.shake = 20;
        spawnParticles(fighter.x, fighter.y - 70, "#22d3ee", 24, 280);
        spawnText(fighter.x, fighter.y - 140, "MÖBIUS STRIP! +14 HP", "#22d3ee", 23);
        match.requiemBeam = {
          owner: fighter.side,
          x: fighter.x,
          targetX: opponent.x,
          color: "#22d3ee",
          timer: 0.82,
          ticksLeft: 5,
          tickDelay: 0.06,
        };
      } else if (ut === "glacier_ult") {
        sfx.ko();
        opponent.drowsyTimer = 3.2;
        match.shake = 24;
        spawnText(opponent.x, opponent.y - 145, "ABSOLUTE ZERO GLACIER!!", "#38bdf8", 25);
        match.bitesBlast = {
          owner: fighter.side,
          x: opponent.x,
          y: opponent.y - 65,
          color: "#38bdf8",
          radius: 20,
          timer: 0.9,
          detonated: false,
        };
      } else if (ut === "steel_avalanche") {
        sfx.ko();
        match.shake = 24;
        spawnText(opponent.x, opponent.y - 145, "BASTET STEEL AVALANCHE!!", "#ec4899", 25);
        match.bitesBlast = {
          owner: fighter.side,
          x: opponent.x,
          y: opponent.y - 65,
          color: "#ec4899",
          radius: 18,
          timer: 0.9,
          detonated: false,
        };
      } else if (ut === "anubis_ult") {
        sfx.knife();
        match.shake = 20;
        spawnText(opponent.x, opponent.y - 145, "GOD OF DEATH SEVERANCE!!", "#a855f7", 25);
        match.chariotPhantoms = [
          { owner: fighter.side, x: Math.max(40, opponent.x - 260), targetX: opponent.x + 120, dir: 1, delay: 0.04, hit: false, life: 0.65 },
          { owner: fighter.side, x: Math.min(ARENA_W - 40, opponent.x + 260), targetX: opponent.x - 120, dir: -1, delay: 0.18, hit: false, life: 0.65 },
          { owner: fighter.side, x: Math.max(40, opponent.x - 220), targetX: opponent.x + 150, dir: 1, delay: 0.32, hit: false, life: 0.65 },
        ];
      } else if (ut === "lovers_ult") {
        sfx.timeStop();
        fighter.counterTimer = 1.25;
        opponent.loversLinkTimer = 6.5;
        match.shake = 22;
        spawnText(opponent.x, opponent.y - 145, "TENFOLD PAIN MULTIPLIER!!", "#ec4899", 25);
        match.bitesBlast = {
          owner: fighter.side,
          x: opponent.x,
          y: opponent.y - 65,
          color: "#ec4899",
          radius: 16,
          timer: 0.88,
          detonated: false,
        };
      } else if (ut === "sun_supernova") {
        sfx.ko();
        match.sunFlare = 3.2;
        match.shake = 26;
        spawnText(opponent.x, opponent.y - 145, "THE SUN: DESERT SUPERNOVA!!", "#fef08a", 25);
        match.bitesBlast = {
          owner: fighter.side,
          x: opponent.x,
          y: opponent.y - 65,
          color: "#f97316",
          radius: 22,
          timer: 0.92,
          detonated: false,
        };
      } else if (ut === "sand_ult" || ut === "hand_ult" || ut === "keicho_ult" || ut === "trish_ult") {
        sfx.ko();
        match.shake = 24;
        const col =
          ut === "hand_ult" ? "#38bdf8" : ut === "keicho_ult" ? "#f97316" : ut === "trish_ult" ? "#f472b6" : "#eab308";
        match.bitesBlast = {
          owner: fighter.side,
          x: opponent.x,
          y: opponent.y - 65,
          color: col,
          radius: 20,
          timer: 0.9,
          detonated: false,
        };
      } else if (ut === "emperor_ult" || ut === "rohan_ult" || ut === "caesar_ult") {
        sfx.ultBurst();
        if (ut === "rohan_ult") {
          opponent.stand = 0;
          opponent.drowsyTimer = 3.5;
        }
        if (ut === "caesar_ult") {
          fighter.hp = Math.min(fighter.maxHp, fighter.hp + 12);
          spawnText(fighter.x, fighter.y - 140, "CRIMSON BUBBLE! +12 HP", "#facc15", 22);
        }
        match.shake = 22;
        const bCol = ut === "rohan_ult" ? "#4ade80" : "#facc15";
        match.requiemBeam = {
          owner: fighter.side,
          x: fighter.x,
          targetX: opponent.x,
          color: bCol,
          timer: 0.85,
          ticksLeft: 5,
          tickDelay: 0.06,
        };
      } else if (ut === "death13_domain") {
        // DEATH 13 ULTIMATE: NIGHTMARE CARNIVAL DREAM WORLD DOMAIN!
        // Seals opponent's Stand (anime-accurate!) & transforms all 4 of Death 13's moves!
        sfx.timeStop();
        match.dreamDomain = {
          owner: fighter.side,
          timer: 13.0,
          maxTimer: 13.0,
        };
        opponent.standOn = false;
        opponent.drowsyTimer = Math.max(opponent.drowsyTimer || 0, 2.2);
        fighter.standOn = true;
        fighter.standAlpha = 1;
        fighter.cds = [0, 0, 0, 0];
        fighter.hp = Math.min(fighter.maxHp, fighter.hp + 12);
        fighter.state = "idle";
        match.shake = 26;
        triggerImpactFlash(180);
        spawnShockwave(fighter.x, fighter.y - 80, "#a855f7", 260);
        spawnShockwave(opponent.x, opponent.y - 80, "#facc15", 200);
        spawnParticles(fighter.x, fighter.y - 80, "#e879f9", 36, 400);
        spawnText(ARENA_W * 0.5, 165, "🤡 LALI-HO!! WELCOME TO MY DREAM WORLD!!", "#facc15", 28);
        spawnText(opponent.x, opponent.y - 145, "STAND SEALED IN DREAM!", "#e879f9", 21);
      } else if (ut === "kars_ult") {
        // KARS ULTIMATE: TRANSFORM INTO WINGED ULTIMATE LIFEFORM!
        sfx.timeStop();
        fighter.karsUltTimer = 6.5;
        fighter.karsBurstDone = false;
        fighter.airJumpsLeft = 2;
        fighter.hp = Math.min(fighter.maxHp, fighter.hp + 20);
        fighter.standOn = true;
        fighter.standAlpha = 1;
        fighter.state = "idle";
        match.shake = 22;
        spawnShockwave(fighter.x, fighter.y - 80, "#fef08a", 210);
        spawnParticles(fighter.x, fighter.y - 80, "#a855f7", 30, 360);
        spawnText(fighter.x, fighter.y - 150, "ULTIMATE LIFEFORM! +20 HP!", "#fef08a", 25);
      } else if (ut === "zipper_ult" || ut === "void_ult" || ut === "ermes_ult" || ut === "jonathan_ult") {
        sfx.ko();
        if (ut === "jonathan_ult") {
          fighter.hp = Math.min(fighter.maxHp, fighter.hp + 15);
          spawnText(fighter.x, fighter.y - 140, "HAMON BREATH +15 HP!", "#fef08a", 22);
        }
        if (ut === "void_ult") {
          fighter.phaseTimer = 0.7;
        }
        match.shake = 24;
        const bCol =
          ut === "zipper_ult" ? "#38bdf8" : ut === "void_ult" ? "#a855f7" : ut === "ermes_ult" ? "#ec4899" : "#fef08a";
        match.bitesBlast = {
          owner: fighter.side,
          x: opponent.x,
          y: opponent.y - 65,
          color: bCol,
          radius: 20,
          timer: 0.9,
          detonated: false,
        };
      }
    }
  }

  function triggerDramaticFinisher(winnerSide, alreadyCountedWin) {
    if (!match || match.phase === "finisher" || match.phase === "matchOver") return;
    const winner = winnerSide === 1 ? match.p1 : match.p2;
    const loser = winnerSide === 1 ? match.p2 : match.p1;
    const data = getFinisherData(winner.cfg.id, loser.cfg.id);

    if (!alreadyCountedWin) {
      if (winnerSide === 1) match.p1Wins += 1;
      else match.p2Wins += 1;
      renderRoundPips();
    }

    match.phase = "finisher";
    match.timeStopTimer = 0;
    match.projectiles = [];
    match.roadRoller = null;
    match.requiemBeam = null;
    match.bitesBlast = null;
    match.chariotPhantoms = [];
    match.dreamDomain = null;
    match.dreamGuillotine = null;
    match.gerRewind = null;

    // Frame both fighters cinematically!
    winner.standOn = true;
    winner.standAlpha = 1;
    winner.state = "ult";
    winner.vx = 0;
    winner.vy = 0;
    winner.y = GROUND_Y;
    loser.blocking = false;
    loser.state = "hitstun";
    loser.vx = 0;
    loser.vy = 0;
    loser.y = GROUND_Y;
    loser.x = Math.max(180, Math.min(ARENA_W - 180, loser.x));
    winner.facing = loser.x >= winner.x ? 1 : -1;
    winner.x = Math.max(90, Math.min(ARENA_W - 90, loser.x - winner.facing * 135));
    loser.facing = -winner.facing;

    match.finisher = {
      winnerSide,
      data,
      elapsed: 0,
      duration: 2.85,
      impactDone: false,
      subBurstTick: 0,
    };
    match.lastFinisher = data;

    sfx.timeStop();
    triggerImpactFlash(130);
    match.shake = 16;
    const finOverride =
      winner.cfg.id === "polnareff"
        ? "chariot_requiem"
        : winner.cfg.id === "pucci"
        ? "mih"
        : winner.cfg.id === "kars"
        ? "kars_ult"
        : null;
    showCutIn(winner.cfg, data.title, 1500, finOverride);
    if (winner.cfg.id === "polnareff") {
      winner.requiemTimer = 3.0;
      match.requiemEclipse = 3.0;
    } else if (winner.cfg.id === "pucci") {
      winner.accelTimer = 3.0;
      match.heavenAccel = 3.0;
    } else if (winner.cfg.id === "kars") {
      winner.karsUltTimer = 3.5;
    }
  }

  function triggerRoundEnd(winnerSide) {
    if (match.phase === "roundOver" || match.phase === "matchOver" || match.phase === "finisher") return;
    sfx.ko();
    match.shake = 18;
    match.timeStopTimer = 0;

    if (gameMode === "survival") {
      if (winnerSide === 1) {
        survival.beaten += 1;
        survivalSaveBest();
        survival.carryHp = Math.min(match.p1.maxHp, Math.max(0, match.p1.hp) + 15);
        survival.pendingNext = true;
        showBanner("WAVE CLEARED!", `+15 HP · NEXT: WAVE ${survival.wave + 1}`, 1.6);
        match.phase = "roundOver";
        match.phaseTimer = 1.6;
      } else {
        survivalSaveBest();
        survival.pendingNext = false;
        showBanner("GAME OVER", `WAVE ${survival.wave} · BEATEN ${survival.beaten}`, 1.4);
        match.phase = "matchOver";
        match.phaseTimer = 1.2;
      }
      renderRoundPips();
      return;
    }

    if (winnerSide === 1) match.p1Wins += 1;
    else if (winnerSide === 2) match.p2Wins += 1;
    renderRoundPips();

    if (match.p1Wins >= 2 || match.p2Wins >= 2) {
      triggerDramaticFinisher(winnerSide, true);
      return;
    }

    const winner = winnerSide === 1 ? match.p1 : match.p2;
    showBanner("ドドドド", winnerSide ? `K.O.! ${winner.cfg.name}` : "TIME OVER!", 1.8);
    match.phase = "roundOver";
    match.phaseTimer = 2.0;
  }

  function showMatchResult() {
    const p1Won = match.p1Wins >= 2;
    const champ = p1Won ? match.p1.cfg : match.p2.cfg;
    const fin = match.lastFinisher;

    if (fin) {
      finisherBadge.textContent = `💀 ${fin.title}`;
      finisherBadge.classList.remove("hidden");
      if (!profile.finishersSeen.includes(fin.title)) {
        profile.finishersSeen.push(fin.title);
      }
    } else {
      finisherBadge.classList.add("hidden");
    }

    if (gameMode !== "practice" && gameMode !== "survival") {
      if (p1Won) {
        profile.wins = (profile.wins || 0) + 1;
        profile.streak = (profile.streak || 0) + 1;
        if (profile.streak > (profile.bestStreak || 0)) profile.bestStreak = profile.streak;
      } else {
        profile.streak = 0;
      }
      saveProfile();
    }

    const quote = fin ? `"${fin.quote}"` : champ.winQuote;
    rematchBtn.textContent = "⚔️ REMATCH";

    if (gameMode === "story" && activeStoryChapter) {
      const chapters = getActiveStoryChapters();
      if (p1Won) {
        if (selectedStoryIdx + 1 > (storyClearedMap[activeStoryPart] || 0)) {
          storyClearedMap[activeStoryPart] = selectedStoryIdx + 1;
          saveStoryProgress();
        }
        const hasNext = selectedStoryIdx + 1 < chapters.length;
        resultTitle.textContent = hasNext
          ? `CHAPTER ${activeStoryChapter.ch} CLEARED!`
          : activeStoryPart === "4"
          ? `🏆 MORIOH PROTECTED — PART 4 COMPLETE!!`
          : activeStoryPart === "5"
          ? `🏆 GOLDEN WIND COMPLETE!!`
          : activeStoryPart === "6"
          ? `🏆 STONE OCEAN COMPLETE!!`
          : `🏆 STARDUST CRUSADERS COMPLETE!!`;
        resultSub.textContent = hasNext
          ? `${quote} — Next: Ch.${chapters[selectedStoryIdx + 1].ch} ${chapters[selectedStoryIdx + 1].title}`
          : activeStoryPart === "4"
          ? `${quote} — Yoshikage Kira is defeated! The Golden Heart of Morioh shines on!`
          : activeStoryPart === "5"
          ? `${quote} — Diavolo is defeated! Giorno's dream becomes a Gangstar reality!`
          : activeStoryPart === "6"
          ? `${quote} — Pucci is defeated! Jolyne breaks free from the Stone Ocean!`
          : `${quote} — You defeated DIO and saved Holly Joestar!`;
        nextStageBtn.textContent = "➔ NEXT CHAPTER";
        nextStageBtn.classList.toggle("hidden", !hasNext);
      } else {
        resultTitle.textContent = `DEFEATED IN CHAPTER ${activeStoryChapter.ch}`;
        resultSub.textContent = quote;
        nextStageBtn.classList.add("hidden");
      }
    } else if (gameMode === "survival") {
      survivalSaveBest();
      rematchBtn.textContent = "↻ RETRY SURVIVAL";
      resultTitle.textContent = "GAME OVER";
      resultSub.textContent = `${quote} — Waves cleared: ${survival.beaten} · Wave reached: ${survival.wave} · Best: ${survival.best} · Time: ${survivalFmtTime(survival.time)}`;
      nextStageBtn.classList.add("hidden");
    } else if (gameMode === "arcade" && p1Won) {
      nextStageBtn.textContent = "➔ NEXT RIVAL";
      const moreStages = arcadeStageIdx + 1 < arcadeQueue.length;
      resultTitle.textContent = moreStages ? `${champ.name} WINS!` : `🏆 STAND MASTER ${champ.name}!`;
      resultSub.textContent = moreStages
        ? `${quote} — Next rival: ${ROSTER[arcadeQueue[arcadeStageIdx + 1]].name}`
        : `${quote} — Arcade Tower conquered!`;
      nextStageBtn.classList.toggle("hidden", !moreStages);
    } else if (gameMode === "2p" || gameMode === "online") {
      resultTitle.textContent = `${p1Won ? "PLAYER 1" : "PLAYER 2"} (${champ.name}) WINS!`;
      resultSub.textContent = quote;
      nextStageBtn.classList.add("hidden");
    } else {
      resultTitle.textContent = `${champ.name} WINS!`;
      resultSub.textContent = quote;
      nextStageBtn.classList.add("hidden");
    }

    if (resultStats && match.stats) {
      const st = match.stats;
      if (gameMode === "survival") {
        resultStats.innerHTML = `
          <span class="rank-chip">WAVES CLEARED: ${survival.beaten}</span>
          <span class="stat-chip">WAVE REACHED: ${survival.wave}</span>
          <span class="stat-chip">BEST: ${survival.best}</span>
          <span class="stat-chip">TIME: ${survivalFmtTime(survival.time)}</span>
          <span class="stat-chip">MAX COMBO: ${st.maxCombo}</span>
        `;
      } else {
      const winHp = p1Won ? match.p1.hp : match.p2.hp;
      const score = st.maxCombo * 12 + st.parries * 35 + st.clashes * 25 + winHp;
      const rank = score >= 145 ? "S+" : score >= 105 ? "S" : score >= 70 ? "A" : "B";
      resultStats.innerHTML = `
        <span class="rank-chip">RANK ${rank}</span>
        <span class="stat-chip">MAX COMBO: ${st.maxCombo}</span>
        <span class="stat-chip">PARRIES: ${st.parries}</span>
        <span class="stat-chip">CLASHES: ${st.clashes}</span>
      `;
      }
    }

    resultModal.classList.remove("hidden");
  }

  // ===== CPU AI =====
  function updateCPU(cpu, player, dt) {
    if (match.timeStopTimer > 0 && match.timeStopOwner !== cpu.side) return;
    if (cpu.state === "hitstun" || cpu.state === "ko" || cpu.state === "barrage" || cpu.state === "ult") return;

    const diffCfg = {
      easy: { think: 0.42, aggro: 0.35, blockChance: 0.18, ultChance: 0.35 },
      normal: { think: 0.24, aggro: 0.62, blockChance: 0.4, ultChance: 0.7 },
      bizarre: { think: 0.13, aggro: 0.85, blockChance: 0.62, ultChance: 0.95 },
    }[(gameMode === "survival" && survivalDiff) ? survivalDiff : difficulty];

    const dist = Math.abs(player.x - cpu.x);
    cpu.facing = player.x >= cpu.x ? 1 : -1;

    // React to incoming projectiles
    const incomingProj = match.projectiles.find(
      (p) => p.owner !== cpu.side && Math.abs(p.x - cpu.x) < 170
    );
    if (incomingProj && cpu.y >= GROUND_Y - 1 && Math.random() < diffCfg.blockChance * 0.45) {
      cpu.vy = -590;
      cpu.blocking = false;
      return;
    }

    cpu.aiThinkTimer -= dt;
    if (cpu.aiThinkTimer <= 0) {
      cpu.aiThinkTimer = diffCfg.think * (0.7 + Math.random() * 0.6);
      cpu.blocking = false;

      // Smart Stand ON/OFF management for CPU
      if (!cpu.standOn && cpu.stand >= 55 && cpu.standCrashTimer <= 0 && Math.random() < 0.38) {
        toggleStand(cpu);
      } else if (cpu.standOn && cpu.stand < 18) {
        toggleStand(cpu);
      }

      if (cpu.stand >= 100 && dist < 440 && Math.random() < diffCfg.ultChance) {
        startAttack(cpu, player, "ult");
        return;
      }

      if (
        (player.state === "attack" || player.state === "barrage") &&
        dist < 160 &&
        Math.random() < diffCfg.blockChance
      ) {
        cpu.aiAction = "block";
      } else if (dist > 115) {
        if (Math.random() < 0.32 * diffCfg.aggro && cpu.heavyCooldown <= 0) {
          startAttack(cpu, player, "heavy", Math.random() < 0.5 ? "forward" : "neutral");
          return;
        }
        if (
          cpu.stand >= 35 &&
          (cpu.cfg.specialType === "knives" || cpu.cfg.specialType === "lifesurge" || cpu.cfg.specialType === "sha") &&
          Math.random() < 0.45
        ) {
          startAttack(cpu, player, "special");
          return;
        }
        cpu.aiAction = "approach";
      } else {
        const roll = Math.random();
        if ((cpu.cds?.[3] || 0) <= 0 && roll < 0.16 * diffCfg.aggro) {
          startAttack(cpu, player, "skill4");
          return;
        } else if ((cpu.cds?.[2] || 0) <= 0 && roll < 0.34 * diffCfg.aggro) {
          startAttack(cpu, player, "special");
          return;
        } else if (roll < 0.72 * diffCfg.aggro) {
          const heavyDir = player.y < GROUND_Y - 40 ? "up" : Math.random() < 0.45 ? "forward" : "neutral";
          startAttack(cpu, player, Math.random() < 0.55 ? "light" : "heavy", heavyDir);
          return;
        } else if (roll < 0.84) {
          cpu.aiAction = "retreat";
        } else {
          cpu.aiAction = "block";
        }
      }
    }

    if (cpu.state !== "attack") {
      if (cpu.aiAction === "block") {
        cpu.blocking = true;
        cpu.vx = 0;
      } else if (cpu.aiAction === "approach" && dist > 88) {
        cpu.vx = cpu.facing * cpu.cfg.speed * 0.9;
        cpu.state = cpu.y >= GROUND_Y ? "walk" : "jump";
      } else if (cpu.aiAction === "retreat") {
        cpu.vx = -cpu.facing * cpu.cfg.speed * 0.72;
        cpu.state = cpu.y >= GROUND_Y ? "walk" : "jump";
      } else {
        cpu.vx = 0;
        if (cpu.y >= GROUND_Y) cpu.state = "idle";
      }
    }
  }

  // ===== HUMAN PLAYER UPDATE (P1 & P2 — ROBLOX JJS STYLE!) =====
  function updateHumanInput(fighter, opponent, playerNum) {
    if (match.timeStopTimer > 0 && match.timeStopOwner !== fighter.side) return;
    if (fighter.state === "ko" || fighter.state === "barrage" || fighter.state === "ult") return;

    const inp = inputs[playerNum];
    const prs = pressed[playerNum];

    // JJS EVASIVE / RAGDOLL CANCEL: Tap Block while in Hitstun to burst out of combos (7.5s CD)!
    if (fighter.state === "hitstun") {
      if (inp.block && fighter.evasiveCd <= 0 && !fighter._ohLock) {
        fighter.evasiveCd = 7.5;
        fighter.state = "idle";
        fighter.stateTimer = 0;
        fighter.dodgeTimer = 0.32;
        fighter.vx = (opponent.x >= fighter.x ? -1 : 1) * 580;
        sfx.ultBurst();
        spawnShockwave(fighter.x, fighter.y - 75, "#22d3ee", 130);
        spawnParticles(fighter.x, fighter.y - 75, "#e0f2fe", 18, 280);
        spawnText(fighter.x, fighter.y - 140, "💨 EVASIVE!!", "#22d3ee", 24);
      }
      return;
    }

    const towardOpp = opponent.x >= fighter.x ? 1 : -1;
    const holdingForward = (towardOpp === 1 && inp.right) || (towardOpp === -1 && inp.left);
    const dirFlag = inp.jump ? "up" : holdingForward ? "forward" : "neutral";

    if (prs.standToggle) {
      toggleStand(fighter);
    }
    if (prs.ult) {
      startAttack(fighter, opponent, "ult");
      return;
    }
    if (prs.skill4) {
      startAttack(fighter, opponent, "skill4");
      return;
    }
    if (prs.special) {
      startAttack(fighter, opponent, "special");
      return;
    }
    if (prs.skill2) {
      startAttack(fighter, opponent, "heavy", "forward");
      return;
    }
    if (prs.heavy) {
      startAttack(fighter, opponent, "heavy", "neutral");
      return;
    }
    if (prs.light) {
      startAttack(fighter, opponent, "light", dirFlag);
      return;
    }

    if (fighter.state === "attack") return;

    const wantsBlock = Boolean(inp.block && fighter.y >= GROUND_Y - 1);
    let move = 0;
    if (inp.left) move -= 1;
    if (inp.right) move += 1;

    // STAND STEP DODGE: Tap Guard while holding Left or Right!
    if (wantsBlock && !fighter.blocking && move !== 0 && fighter.dodgeCooldown <= 0) {
      fighter.dodgeTimer = 0.25;
      fighter.dodgeCooldown = 0.72;
      fighter.vx = move * 620;
      fighter.blocking = false;
      sfx.whoosh();
      spawnParticles(fighter.x, fighter.y - 55, "#22d3ee", 12, 220);
      spawnText(fighter.x, fighter.y - 130, "💨 STAND STEP!", "#22d3ee", 19);
      return;
    }

    if (wantsBlock && !fighter.blocking) {
      fighter.parryWindow = 0.21;
    }
    fighter.blocking = wantsBlock;
    if (fighter.blocking) {
      fighter.facing = opponent.x >= fighter.x ? 1 : -1;
      fighter.vx = 0;
      fighter.state = "idle";
      return;
    }

    if (fighter.dodgeTimer > 0) return;

    const retreating = move !== 0 && move !== towardOpp;
    const nigerundayo = fighter.cfg.id === "joseph" && retreating ? 1.18 : 1.0;
    const drowsySlow = fighter.drowsyTimer > 0 ? 0.45 : 1.0;
    const isDreamBoost =
      fighter.cfg.id === "death13" &&
      match.dreamDomain &&
      match.dreamDomain.owner === fighter.side &&
      match.dreamDomain.timer > 0;
    const accelBoost = fighter.accelTimer > 0 ? 1.65 : fighter.karsUltTimer > 0 ? 1.35 : isDreamBoost ? 1.28 : 1.0;
    const moveMult = (fighter.standOn ? 1.0 : 1.08) * nigerundayo * drowsySlow * accelBoost;
    fighter.vx = move * fighter.cfg.speed * moveMult;
    if (move !== 0) {
      fighter.facing = move;
      if (fighter.y >= GROUND_Y - 1) fighter.state = "walk";
    } else {
      fighter.facing = opponent.x >= fighter.x ? 1 : -1;
      if (fighter.y >= GROUND_Y - 1) fighter.state = "idle";
    }

    if (prs.jump) {
      if (fighter.y >= GROUND_Y - 1) {
        fighter.vy = -610;
        fighter.state = "jump";
        sfx.whoosh();
      } else if (fighter.airJumpsLeft > 0) {
        fighter.airJumpsLeft -= 1;
        fighter.vy = -560;
        fighter.state = "jump";
        sfx.whoosh();
        spawnShockwave(fighter.x, fighter.y - 10, "#38bdf8", 55);
        spawnText(fighter.x, fighter.y - 125, "AIR STEP!", "#38bdf8", 18);
      }
    }
  }

  function stepFighter(f, opp, dt) {
    const isFrozen = match.timeStopTimer > 0 && match.timeStopOwner !== f.side;
    if (f.flashTimer > 0) f.flashTimer -= dt;
    if (f.comboResetTimer > 0) f.comboResetTimer -= dt;
    if (f.comboDisplayTimer > 0) {
      f.comboDisplayTimer -= dt;
      if (f.comboDisplayTimer <= 0) f.comboCount = 0;
    }

    if (isFrozen) return;

    f.animTime += dt;
    if (f.standCrashTimer > 0) f.standCrashTimer -= dt;
    if (f.parryWindow > 0) f.parryWindow -= dt;
    if (f.counterTimer > 0) f.counterTimer -= dt;
    if (f.epitaphTimer > 0) f.epitaphTimer -= dt;
    if (f.phaseTimer > 0) f.phaseTimer -= dt;
    if (f.cmoonTimer > 0) f.cmoonTimer -= dt;
    if (f.loversLinkTimer > 0) f.loversLinkTimer -= dt;
    if (f._spTimer > 0) f._spTimer = Math.max(0, f._spTimer - dt);
    if (f.heat > 0) { f.heatTimer = (f.heatTimer || 0) + dt; if (f.heatTimer > 12) { f.heat -= 1; f.heatTimer = 0; } }
    if (f.pendingZip > 0) {
      f.pendingZip -= dt;
      if (f.pendingZip <= 0 && opp && f.hp > 0) {
        f.x = Math.max(70, Math.min(ARENA_W - 70, opp.x - opp.facing * 88));
        f.facing = opp.x >= f.x ? 1 : -1;
        spawnShockwave(f.x, f.y - 75, "#f472b6", 130);
        spawnText(f.x, f.y - 140, "ZIP POP!", "#f472b6", 22);
      }
    }
    {
      let hasAdapt = false, mendRate = 0;
      for (const p of getPassives(f.cfg)) { if (p.kind === "adaptDmg") hasAdapt = true; if (p.kind === "mend") mendRate = Math.max(mendRate, p.value); }
      if (hasAdapt && match.phase === "fight" && f.hp > 0) {
        f.adaptTimer = (f.adaptTimer || 0) + dt;
        if (f.adaptTimer >= 15) { f.adaptTimer = 0; if ((f.adaptStacks || 0) < 3) { f.adaptStacks = (f.adaptStacks || 0) + 1; spawnText(f.x, f.y - 150, "ADAPTING +" + (f.adaptStacks * 4) + "%!", "#fef08a", 17); } }
      }
      if (mendRate > 0 && f.hp > 0 && f.hp < f.maxHp * 0.4) f.hp = Math.min(f.maxHp * 0.4, f.hp + mendRate * dt);
    }
    if (f.drowsyTimer > 0) {
      f.drowsyTimer -= dt;
      if (Math.random() < dt * 7) {
        spawnParticles(f.x + (Math.random() - 0.5) * 40, f.y - 95, "#c084fc", 1, 70);
      }
    }
    if (f.gerTimer > 0) {
      f.gerTimer = Math.max(0, f.gerTimer - dt);
      if (Math.random() < 0.35) {
        // Inverted rising golden Requiem light motes!
        match.particles.push({
          x: f.x + (Math.random() - 0.5) * 95,
          y: f.y - 15 - Math.random() * 120,
          vx: (Math.random() - 0.5) * 35,
          vy: -95 - Math.random() * 80,
          size: 5 + Math.random() * 5,
          color: Math.random() > 0.35 ? "#facc15" : "#fb7185",
          life: 0.65,
          maxLife: 0.65,
          kind: "dust",
        });
      }
      if (f.gerTimer <= 0) f.gerNullify = false;
    }

    if (f.requiemTimer > 0) {
      f.requiemTimer -= dt;
      f.standAlpha = 1;
      // Mid-eclipse Shadow of the Soul Climax Blast!
      if (!f.requiemBurstDone && f.requiemTimer <= 2.6) {
        f.requiemBurstDone = true;
        sfx.ko();
        triggerImpactFlash(120);
        match.shake = 22;
        spawnShockwave(opp.x, opp.y - 75, "#facc15", 190);
        spawnShockwave(opp.x, opp.y - 75, "#a855f7", 145);
        spawnParticles(opp.x, opp.y - 75, "#c084fc", 30, 380);
        spawnGroundCrack(opp.x, 160);
        applyHit(f, opp, 22, 380, -260, true, "SHADOW OF THE SOUL!!", { guardBreak: true });
      }
    }
    if (f.accelTimer > 0) {
      f.accelTimer -= dt;
      f.standAlpha = 1;
      f.attackCooldown = 0;
      f.heavyCooldown = Math.min(f.heavyCooldown, 0.14);
      if (Math.random() < dt * 12) {
        spawnParticles(f.x - f.facing * 20, f.y - 75, "#fef08a", 2, 180);
      }
      if (!f.accelBurstDone && f.accelTimer <= 2.2) {
        f.accelBurstDone = true;
        sfx.ko();
        triggerImpactFlash(130);
        match.shake = 24;
        spawnShockwave(opp.x, opp.y - 75, "#ffffff", 220);
        spawnShockwave(opp.x, opp.y - 75, "#facc15", 160);
        spawnParticles(opp.x, opp.y - 75, "#fef08a", 34, 420);
        spawnGroundCrack(opp.x, 180);
        applyHit(f, opp, 24, 430, -290, true, "UNIVERSE RESET!!", { guardBreak: true });
      }
    }
    if (f.karsUltTimer > 0) {
      f.karsUltTimer -= dt;
      f.standAlpha = 1;
      if (Math.random() < dt * 10) {
        spawnParticles(f.x + (Math.random() - 0.5) * 60, f.y - 90, "#fef08a", 2, 140);
      }
      if (!f.karsBurstDone && f.karsUltTimer <= 4.3) {
        f.karsBurstDone = true;
        sfx.ko();
        triggerImpactFlash(130);
        match.shake = 24;
        spawnShockwave(opp.x, opp.y - 75, "#fef08a", 210);
        spawnShockwave(opp.x, opp.y - 75, "#a855f7", 150);
        spawnParticles(opp.x, opp.y - 75, "#fef08a", 34, 420);
        spawnGroundCrack(opp.x, 180);
        applyHit(f, opp, 22, 420, -290, true, "APEX HAMON NOVA!!", { guardBreak: true });
      }
    }
    if (f.dodgeTimer > 0) {
      f.dodgeTimer -= dt;
      f.vx *= Math.pow(0.18, dt);
    }
    if (f.dodgeCooldown > 0) f.dodgeCooldown -= dt;
    if (f.evasiveCd > 0) f.evasiveCd = Math.max(0, f.evasiveCd - dt);
    if (f.cds) {
      const baseCdRate = gameMode === "practice" ? 3.0 : f.accelTimer > 0 ? 2.2 : 1.0;
      let cdRate = f.cfg.id === "polnareff" ? baseCdRate * 1.3 : baseCdRate;
      for (const p of getPassives(f.cfg)) if (p.kind === "cdRate") cdRate *= p.value;
      for (let i = 0; i < 4; i++) {
        if (f.cds[i] > 0) f.cds[i] = Math.max(0, f.cds[i] - dt * cdRate);
      }
    }
    if (f.armorTimer > 0) f.armorTimer -= dt;

    if (gameMode === "practice" && f.state !== "hitstun") {
      f.hp = Math.min(f.maxHp, f.hp + dt * 16);
      f.stand = Math.min(100, f.stand + dt * 14);
    }
    if (f.attackCooldown > 0) f.attackCooldown -= dt;
    if (f.heavyCooldown > 0) f.heavyCooldown -= dt;
    if (f.beamFx) {
      f.beamFx.timer -= dt;
      if (f.beamFx.timer <= 0) f.beamFx = null;
    }

    if (f.cfg.id === "josuke" && f.hp > 0 && f.hp <= 40 && !f.hairRage) {
      f.hairRage = true;
      sfx.ultBurst();
      spawnShockwave(f.x, f.y - 80, "#f472b6", 120);
      spawnText(f.x, f.y - 145, "HAIR RAGE! +25% DMG!", "#f472b6", 24);
    } else if (f.cfg.id === "josuke" && f.hp > 45) {
      f.hairRage = false;
    }

    if (f.standOn) {
      f.standAlpha = Math.min(0.96, f.standAlpha + dt * 4.5);
    } else if (f.state !== "attack" && f.state !== "barrage" && f.state !== "ult") {
      f.standAlpha = Math.max(0, f.standAlpha - dt * 2.2);
    }

    // Stand ON drains energy slowly for big attack/reach buffs; Stand OFF recharges faster
    if (match.phase === "fight" && f.state !== "ko") {
      if (f.standOn) {
        f.stand = Math.max(0, f.stand - dt * 3.2);
        if (f.stand <= 0) {
          f.standOn = false;
          f.standCrashTimer = 1.4;
          sfx.block();
          spawnParticles(f.x, f.y - 80, "#ef4444", 16, 240);
          spawnText(f.x, f.y - 140, "STAND CRASH!", "#ef4444", 22);
        }
      } else {
        let rechargeRate = 4.6;
        if (f.cfg.id === "jotaro") rechargeRate *= 1.25;
        if (f.cfg.id === "kakyoin" && opp && Math.abs(opp.x - f.x) > 420) rechargeRate *= 1.8;
        for (const p of getPassives(f.cfg)) if (p.kind === "recharge") rechargeRate *= p.value;
        f.stand = Math.min(100, f.stand + rechargeRate * dt);
      }
    }

    if (f.state === "hitstun" || f.state === "ult") {
      f.stateTimer -= dt;
      f.vx *= Math.pow(0.08, dt);
      if (f.stateTimer <= 0 && f.hp > 0) {
        f.state = "idle";
        f._ohLock = false;
      }
    } else if (f.state === "ko") {
      f.vx *= Math.pow(0.06, dt);
    } else if (f.state === "attack") {
      f.attackElapsed += dt;
      const keepMomentum =
        f.attackType === "barge" ||
        f.attackType === "flash_pierce" ||
        f.attackType === "string_sling" ||
        f.attackType === "ice_dive" ||
        f.attackType === "cheap_shot" ||
        f.attackType === "m4_smash" ||
        f.attackType === "air_heavy";
      if (!keepMomentum) f.vx *= Math.pow(0.05, dt);

      const hitWindow =
        f.attackType === "light" || f.attackType === "air_light"
          ? 0.08
          : f.attackType === "flash_pierce" || f.attackType === "teleport_slash"
          ? 0.1
          : 0.14;

      if (!f.hitDelivered && f.attackElapsed >= hitWindow) {
        f.hitDelivered = true;
        const standReachBonus = f.standOn ? 28 : 0;
        const standDmgMult = f.standOn ? 1.25 : 1.0;
        const dx = (opp.x - f.x) * f.facing;
        const dy = Math.abs(opp.y - f.y);
        const at = f.attackType;

        if (at === "light" || at === "air_light") {
          const reach = (f.cfg.id === "polnareff" || f.cfg.id === "anubis" ? 124 : 112) + standReachBonus;
          if (dx > -20 && dx < reach && dy < 98) {
            const isFinisherStep = f.comboStep === 3;
            applyHit(
              f,
              opp,
              Math.round((isFinisherStep ? 8 : 5) * standDmgMult),
              isFinisherStep ? 280 : 110,
              isFinisherStep ? -260 : 0,
              isFinisherStep
            );
            if (isFinisherStep && f.cfg.id === "jotaro") {
              f.stand = Math.min(100, f.stand + 8);
              spawnShockwave(opp.x, opp.y - 70, "#a855f7", 75);
              spawnText(opp.x, opp.y - 125, "ORA CLASH!", "#a855f7", 20);
            } else if (isFinisherStep && f.cfg.id === "giorno") {
              f.hp = Math.min(f.maxHp, f.hp + 2.5);
              spawnText(f.x, f.y - 135, "+LIFE!", "#4ade80", 17);
            }
          }
        } else if (at === "m4_smash") {
          if (Math.abs(opp.x - f.x) < 165 && dy < 110) {
            applyHit(f, opp, Math.round(15 * standDmgMult), 420, -340, true, MOVE4_NAMES[f.cfg.id] || "SLAM!!", {
              guardBreak: true,
            });
          }
        } else if (at === "starfinger") {
          if (dx > 0 && dx < 250 + standReachBonus && dy < 90) {
            applyHit(f, opp, Math.round(10 * standDmgMult), 290, -110, true, "STAR FINGER!");
          }
        } else if (at === "barge") {
          if (dx > -35 && dx < 145 && dy < 95) {
            applyHit(f, opp, Math.round(12 * standDmgMult), 380, -220, true, "ORA BARGE!", { guardBreak: true });
          }
        } else if (at === "eyelaser") {
          if (dx > 0 && dx < 430 && dy < 85) {
            applyHit(f, opp, Math.round(10 * standDmgMult), 260, -90, true, "STINGY EYES!");
          }
        } else if (at === "blood_drain") {
          if (dx > -15 && dx < 135 && dy < 90) {
            applyHit(f, opp, 11, 210, 0, true, "DRAIN! +8 HP");
            f.hp = Math.min(f.maxHp, f.hp + 8);
            spawnParticles(f.x, f.y - 75, "#ef4444", 14, 210);
          }
        } else if (at === "teleport_slash") {
          if (Math.abs(opp.x - f.x) < 130 && dy < 95) {
            applyHit(f, opp, Math.round(10 * standDmgMult), 290, -190, true, "WRYYY!");
          }
        } else if (at === "vine_pull") {
          if (dx > 0 && dx < 270 && dy < 95) {
            applyHit(f, opp, 8, 360, -80, false, "YANKED!", { pull: true });
          }
        } else if (at === "flash_pierce") {
          if (Math.abs(opp.x - f.x) < 155 && dy < 95) {
            applyHit(f, opp, Math.round(11 * standDmgMult), 260, -180, true, "PIERCE!", { guardBreak: true });
          }
        } else if (at === "crimson_chop" || at === "timeerase_dash") {
          if (Math.abs(opp.x - f.x) < 150 && dy < 100) {
            applyHit(
              f,
              opp,
              Math.round((at === "timeerase_dash" ? 14 : 12) * standDmgMult),
              360,
              -210,
              true,
              at === "timeerase_dash" ? "ERASED!!" : "CRIMSON CHOP!",
              { guardBreak: true }
            );
          }
        } else if (at === "hermit_grapple" || at === "red_bind" || at === "string_whip") {
          if (dx > 0 && dx < 285 && dy < 95) {
            const isFire = at === "red_bind";
            const isString = at === "string_whip";
            applyHit(
              f,
              opp,
              Math.round((isFire ? 11 : 9.5) * standDmgMult),
              380,
              -110,
              isFire,
              isFire ? "RED BIND!!" : isString ? "STRING CATCH!" : "HAMON VINE!",
              { pull: true, guardBreak: isFire }
            );
          }
        } else if (at === "string_sling" || at === "ice_dive") {
          if (Math.abs(opp.x - f.x) < 155 && dy < 105) {
            if (at === "ice_dive") opp.drowsyTimer = Math.max(opp.drowsyTimer || 0, 2.0);
            applyHit(
              f,
              opp,
              Math.round(12 * standDmgMult),
              330,
              -230,
              true,
              at === "ice_dive" ? "FROST DIVE!!" : "STONE FREE!!",
              { guardBreak: true }
            );
          }
        } else if (at === "phase_slash" || at === "space_swipe") {
          if (dx > -25 && dx < 175 + standReachBonus && dy < 105) {
            const isHand = at === "space_swipe";
            applyHit(
              f,
              opp,
              Math.round((isHand ? 15 : 12) * standDmgMult),
              isHand ? 440 : 310,
              isHand ? -260 : -170,
              true,
              isHand ? "ZA HANDO!!" : "PHASE SLASH!!",
              { guardBreak: true }
            );
          }
        } else if (at === "cheap_shot") {
          if (Math.abs(opp.x - f.x) < 140 && dy < 95) {
            const stolen = Math.min(12, opp.stand);
            opp.stand = Math.max(0, opp.stand - stolen);
            f.stand = Math.min(100, f.stand + stolen);
            applyHit(f, opp, 9, 220, -110, false, "PAY UP!!");
          }
        } else if (at === "launcher") {
          if (dx > -25 && dx < 130 && dy < 120) {
            applyHit(f, opp, Math.round(10 * standDmgMult), 140, -520, true, "LAUNCHED!");
          }
        } else if (at === "air_heavy") {
          if (Math.abs(opp.x - f.x) < 130 && dy < 115) {
            applyHit(f, opp, Math.round(11 * standDmgMult), 310, -200, true, "AIR SLAM!");
          }
        }
      }

      if (f.attackElapsed >= f.attackDuration) {
        f.attackType = null;
        if (f._ohStun > 0 && f.hp > 0) {
          f.state = "hitstun";
          f.stateTimer = f._ohStun;
          f._ohStun = 0;
          f._ohLock = true;
          f.vx = 0;
          spawnText(f.x, f.y - 155, "STUNNED!", "#f97316", 21);
        } else {
          f.state = "idle";
        }
      }
    } else if (f.state === "barrage") {
      f.vx *= Math.pow(0.25, dt);
      f.barrageTick -= dt;
      f.standAlpha = 1;
      if (f.barrageTick <= 0 && f.barrageHitsLeft > 0) {
        const isRapier = f.attackType === "rapier";
        f.barrageTick = isRapier ? 0.065 : 0.085;
        f.barrageHitsLeft -= 1;
        const reach = isRapier ? 195 : 148;
        const dx = (opp.x - f.x) * f.facing;
        const dy = Math.abs(opp.y - f.y);
        sfx[isRapier ? "knife" : "whoosh"]();
        spawnParticles(f.x + f.facing * (isRapier ? 120 : 85), f.y - 68 + (Math.random() - 0.5) * 35, f.cfg.standPrimary, 4, 180);
        if (dx > -15 && dx < reach && dy < 105) {
          const isFinisher = f.barrageHitsLeft === 0;
          applyHit(
            f,
            opp,
            isFinisher ? 7 : isRapier ? 2.7 : 3.2,
            isFinisher ? 390 : 55,
            isFinisher ? -220 : 0,
            isFinisher,
            isFinisher ? f.cfg.cry + "!!" : f.cfg.cry
          );
        }
      }
      if (f.barrageHitsLeft <= 0 && f.barrageTick <= 0) {
        f.state = "idle";
        f.attackType = null;
      }
    }

    // Physics (supports Cape Canaveral Low-Gravity Surge hazard!)
    const wasInAir = f.y < GROUND_Y - 2;
    const prevVy = f.vy;
    const gravMult = (match.lowGravityTimer || 0) > 0 ? 0.52 : 1.0;
    f.x += f.vx * dt;
    f.vy += GRAVITY * gravMult * dt;
    f.y += f.vy * dt;

    if (f.y >= GROUND_Y) {
      f.y = GROUND_Y;
      f.vy = 0;
      if (f.cfg.id === "petshop" || (f.cfg.id === "kars" && f.karsUltTimer > 0)) f.airJumpsLeft = 2;
      else if (f.cfg.id === "polnareff" || f.cfg.id === "iggy" || f.cfg.id === "grayfly") f.airJumpsLeft = 1;
      if (wasInAir && prevVy > 180) {
        sfx.land();
        spawnParticles(f.x, GROUND_Y - 2, "rgba(203, 213, 225, 0.55)", 8, 110, "dust");
      }
      if (f.state === "jump") f.state = "idle";
    } else if (f.state === "walk" && Math.random() < dt * 7) {
      spawnParticles(f.x - f.facing * 12, GROUND_Y - 2, "rgba(203, 213, 225, 0.35)", 1, 55, "dust");
    }

    f.x = Math.max(60, Math.min(ARENA_W - 60, f.x));
  }

  function stepSpecialObjects(dt) {
    if (match.requiemEclipse > 0) {
      match.requiemEclipse = Math.max(0, match.requiemEclipse - dt);
    }
    if (match.heavenAccel > 0) {
      match.heavenAccel = Math.max(0, match.heavenAccel - dt);
    }
    if (match.sunFlare > 0) {
      match.sunFlare = Math.max(0, match.sunFlare - dt);
    }
    if (match.lowGravityTimer > 0) {
      match.lowGravityTimer = Math.max(0, match.lowGravityTimer - dt);
    }

    // ===== STAGE HAZARDS (DIO's Mansion Pillars, Green Dolphin Spotlight, Cape Canaveral Low-G!) =====
    if (hazardsEnabled && match.phase === "fight" && match.timeStopTimer <= 0) {
      const st = match.stageId;
      if (st === "mansion") {
        if (!match.hazard) {
          match.hazardTimer -= dt;
          if (match.hazardTimer <= 0) {
            const tx = Math.max(110, Math.min(ARENA_W - 110, (match.p1.x + match.p2.x) * 0.5 + (Math.random() - 0.5) * 180));
            match.hazard = { kind: "pillar", x: tx, y: -120, vy: 0, phase: "warn", timer: 1.25, hitDone: false };
            spawnText(tx, 140, "⚠️ FALLING PILLAR!", "#ef4444", 21);
          }
        } else if (match.hazard.kind === "pillar") {
          const hz = match.hazard;
          if (hz.phase === "warn") {
            hz.timer -= dt;
            if (hz.timer <= 0) hz.phase = "drop";
          } else if (hz.phase === "drop") {
            hz.vy += 2400 * dt;
            hz.y += hz.vy * dt;
            if (hz.y >= GROUND_Y - 40) {
              hz.y = GROUND_Y - 40;
              sfx.ko();
              match.shake = 16;
              spawnGroundCrack(hz.x, 140);
              spawnShockwave(hz.x, GROUND_Y - 15, "#facc15", 130);
              spawnParticles(hz.x, GROUND_Y - 15, "rgba(203,213,225,0.75)", 16, 240, "dust");
              for (const f of [match.p1, match.p2]) {
                if (f.dodgeTimer <= 0 && f.phaseTimer <= 0 && Math.abs(f.x - hz.x) < 76 && f.y > GROUND_Y - 85) {
                  f.hp = Math.max(1, f.hp - 10);
                  f.vy = -260;
                  f.state = "hitstun";
                  f.stateTimer = 0.35;
                  spawnText(f.x, f.y - 125, "CRUSHED! -10", "#ef4444", 22);
                }
              }
              match.hazard = null;
              match.hazardTimer = 7.2;
            }
          }
        }
      } else if (st === "prison") {
        if (!match.hazard || match.hazard.kind !== "spotlight") {
          match.hazard = { kind: "spotlight", x: ARENA_W * 0.5, t: 0 };
        }
        match.hazard.t += dt;
        match.hazard.x = ARENA_W * 0.5 + Math.sin(match.hazard.t * 0.85) * 340;
        for (const f of [match.p1, match.p2]) {
          if (Math.abs(f.x - match.hazard.x) < 62 && f.dodgeTimer <= 0) {
            f.stand = Math.max(0, f.stand - dt * 5);
            f.drowsyTimer = Math.max(f.drowsyTimer || 0, 0.25);
          }
        }
      } else if (st === "canaveral") {
        match.hazardTimer -= dt;
        if (match.hazardTimer <= 0) {
          match.lowGravityTimer = 4.6;
          match.hazardTimer = 11.5;
          sfx.timeStop();
          spawnText(ARENA_W * 0.5, 140, "🚀 C-MOON LOW GRAVITY!", "#22d3ee", 25);
        }
      }
    }

    // Death 13 Dream World Domain tick + Carnival Sky Guillotine execution!
    if (match.dreamDomain && match.dreamDomain.timer > 0) {
      match.dreamDomain.timer -= dt;
      const foe = match.dreamDomain.owner === 1 ? match.p2 : match.p1;
      if (foe && foe.standOn) foe.standOn = false;
      if (match.dreamDomain.timer <= 0) {
        match.dreamDomain = null;
        spawnText(ARENA_W / 2, 165, "🌅 WOKE UP FROM NIGHTMARE!", "#fef08a", 24);
      }
    }
    if (match.dreamGuillotine) {
      const dg = match.dreamGuillotine;
      dg.timer -= dt;
      if (!dg.struck && dg.timer <= dg.maxTimer * 0.42) {
        dg.struck = true;
        const owner = dg.owner === 1 ? match.p1 : match.p2;
        const foe = dg.owner === 1 ? match.p2 : match.p1;
        sfx.ko();
        match.shake = 22;
        spawnGroundCrack(dg.x, 185);
        spawnShockwave(dg.x, GROUND_Y - 55, "#e879f9", 185);
        spawnParticles(dg.x, GROUND_Y - 75, "#facc15", 32, 390);
        if (Math.abs(foe.x - dg.x) < 118) {
          foe.drowsyTimer = Math.max(foe.drowsyTimer || 0, 2.8);
          applyHit(owner, foe, 18, 220, -490, true, "LALI-HO!! REAPED!!", { guardBreak: true });
        }
      }
      if (dg.timer <= 0) match.dreamGuillotine = null;
    }

    // King Crimson erased-interval countdown (visual only)
    if (match.timeSkipTimer > 0) {
      match.timeSkipTimer = Math.max(0, match.timeSkipTimer - dt);
    }

    // Time Stop countdown & release burst
    if (match.timeStopTimer > 0) {
      match.timeStopTimer -= dt;
      match.timeStopRing = Math.min(1.6, match.timeStopRing + dt * 2.6);
      if (match.timeStopTimer <= 0) {
        match.timeStopTimer = 0;
        const owner = match.timeStopOwner === 1 ? match.p1 : match.p2;
        const target = match.timeStopOwner === 1 ? match.p2 : match.p1;
        match.timeStopOwner = 0;
        spawnText(ARENA_W / 2, 160, "TIME HAS BEGUN TO MOVE!", "#facc15", 26);

        if (target.frozenDamage > 0) {
          const dmg = target.frozenDamage;
          target.frozenDamage = 0;
          applyHit(owner, target, dmg, 460, -290, true, `${dmg} DMG!`);
        }
      }
    }

    // DIO Road Roller
    if (match.roadRoller) {
      const rr = match.roadRoller;
      const owner = rr.owner === 1 ? match.p1 : match.p2;
      const target = rr.owner === 1 ? match.p2 : match.p1;
      if (rr.phase === "drop") {
        rr.x += (target.x - rr.x) * Math.min(1, dt * 6);
        rr.vy += 2600 * dt;
        rr.y += rr.vy * dt;
        if (rr.y >= GROUND_Y - 58) {
          rr.y = GROUND_Y - 58;
          rr.phase = "slam";
          match.shake = 22;
          sfx.ko();
          spawnGroundCrack(rr.x, 220);
          spawnShockwave(rr.x, GROUND_Y - 20, "#facc15", 190);
          spawnParticles(rr.x, GROUND_Y - 10, "rgba(203, 213, 225, 0.7)", 18, 260, "dust");
          spawnParticles(rr.x, GROUND_Y - 20, "#facc15", 32, 420);
          spawnText(rr.x, rr.y - 75, "ROAD ROLLER DA!!", "#facc15", 30);
          if (!rr.hitDone && Math.abs(target.x - rr.x) < 165) {
            rr.hitDone = true;
            // Temporarily bypass timestop stacking so it explodes on slam
            const savedTs = match.timeStopTimer;
            match.timeStopTimer = 0;
            applyHit(owner, target, 28, 420, -280, true, "WRYYYY!!");
            match.timeStopTimer = Math.min(savedTs, 0.25);
          }
        }
      } else {
        rr.timer -= dt;
        if (rr.timer <= 0) {
          match.roadRoller = null;
        }
      }
    }

    // Gold Experience Requiem: "WHA— WHA— WHA—" Infinite Rewind Phase -> Compressed Pebble Beam!
    if (match.gerRewind) {
      const gr = match.gerRewind;
      gr.timer -= dt;
      const prog = Math.min(1, 1 - gr.timer / gr.maxTimer);
      const target = gr.targetSide === 1 ? match.p1 : match.p2;
      const owner = gr.owner === 1 ? match.p1 : match.p2;
      // Stepped anime rewind motion (6 jerky rewind snaps like Diavolo's infinite echo!)
      const step = Math.min(5, Math.floor(prog * 6));
      if (target) {
        target.x = gr.startX + (gr.endX - gr.startX) * (step / 5);
        target.vx = 0;
      }
      if (step > gr.stepShown) {
        gr.stepShown = step;
        sfx.whoosh();
        const cries = ["WHA—", "WHA—", "WHA—", "KUWAA—", "IMPOSSIBLE!!"];
        spawnText(
          target.x + (Math.random() - 0.5) * 36,
          target.y - 115 - step * 10,
          cries[(step - 1) % cries.length],
          step % 2 === 0 ? "#facc15" : "#fb7185",
          21 + step
        );
        spawnShockwave(target.x, target.y - 75, "#facc15", 85 + step * 16);
      }
      if (gr.timer <= 0) {
        const doBeam = Boolean(gr.followBeam);
        match.gerRewind = null;
        if (doBeam && owner && target) {
          owner.state = "idle";
          sfx.ultBurst();
          match.mangaFlash = 0.16;
          match.shake = 18;
          spawnText(owner.x, owner.y - 150, "MUDA!! NEVER REACH THE TRUTH!", "#facc15", 24);
          match.requiemBeam = {
            owner: owner.side,
            x: owner.x,
            targetX: target.x,
            color: "#facc15",
            timer: 0.75,
            ticksLeft: 4,
            tickDelay: 0.05,
            isGER: true,
          };
        }
      }
    }

    // Giorno Requiem Beam
    if (match.requiemBeam) {
      const rb = match.requiemBeam;
      const owner = rb.owner === 1 ? match.p1 : match.p2;
      const target = rb.owner === 1 ? match.p2 : match.p1;
      rb.timer -= dt;
      rb.tickDelay -= dt;
      if (rb.ticksLeft > 0 && rb.tickDelay <= 0) {
        rb.ticksLeft -= 1;
        rb.tickDelay = 0.14;
        applyHit(owner, target, 6.5, rb.ticksLeft === 0 ? 410 : 40, rb.ticksLeft === 0 ? -240 : 0, rb.ticksLeft === 0, "MUDA!");
      }
      if (rb.timer <= 0) match.requiemBeam = null;
    }

    // Kira Bites The Dust Explosion
    if (match.bitesBlast) {
      const bb = match.bitesBlast;
      const owner = bb.owner === 1 ? match.p1 : match.p2;
      const target = bb.owner === 1 ? match.p2 : match.p1;
      bb.timer -= dt;
      bb.radius += 520 * dt;
      if (!bb.detonated && bb.timer < 0.62) {
        bb.detonated = true;
        sfx.ko();
        match.shake = 24;
        spawnParticles(bb.x, bb.y, "#f472b6", 34, 460);
        spawnParticles(bb.x, bb.y, "#facc15", 22, 380);
        spawnText(bb.x, bb.y - 60, "BITES THE DUST!!", "#f472b6", 30);
        applyHit(owner, target, 27, 450, -300, true, "BOOM!!");
      }
      if (bb.timer <= 0) match.bitesBlast = null;
    }

    // Polnareff Armor Off Chariot Phantoms
    for (let i = match.chariotPhantoms.length - 1; i >= 0; i--) {
      const cp = match.chariotPhantoms[i];
      if (cp.delay > 0) {
        cp.delay -= dt;
        continue;
      }
      cp.life -= dt;
      cp.x += cp.dir * 1350 * dt;
      const owner = cp.owner === 1 ? match.p1 : match.p2;
      const target = cp.owner === 1 ? match.p2 : match.p1;
      if (!cp.hit && Math.abs(cp.x - target.x) < 55) {
        cp.hit = true;
        sfx.knife();
        const isLast = i === 0;
        spawnParticles(target.x, target.y - 70, "#38bdf8", 16, 320);
        applyHit(owner, target, isLast ? 11 : 8, isLast ? 420 : 90, isLast ? -250 : 0, isLast, "HORA!");
      }
      if (cp.life <= 0) match.chariotPhantoms.splice(i, 1);
    }

    // Projectiles
    for (let i = match.projectiles.length - 1; i >= 0; i--) {
      const p = match.projectiles[i];
      const frozen = match.timeStopTimer > 0 && match.timeStopOwner !== p.owner;
      const owner = p.owner === 1 ? match.p1 : match.p2;
      const target = p.owner === 1 ? match.p2 : match.p1;

      if (!frozen) {
        if (p.kind === "sha") {
          const dir = target.x >= p.x ? 1 : -1;
          p.vx += dir * 480 * dt;
          p.vx = Math.max(-290, Math.min(290, p.vx));
          p.y = GROUND_Y - 16;
        } else if (p.kind === "bombcoin") {
          p.vy += 900 * dt;
          p.vx *= Math.pow(0.15, dt);
          if (p.y >= GROUND_Y - 10) {
            p.y = GROUND_Y - 10;
            p.vy = 0;
            p.vx = 0;
          }
        } else if (p.kind === "bubble") {
          p.y += Math.sin(performance.now() * 0.006) * 28 * dt;
        } else if (p.kind === "clacker") {
          p.vx -= (p.dir || 1) * 920 * dt;
        } else if (p.kind === "dream_balloon") {
          // Death 13's Haunted Clown Balloons gently bob and home toward the dreamer!
          const dxB = target.x - p.x;
          const dyB = target.y - 78 - p.y;
          const lenB = Math.hypot(dxB, dyB) || 1;
          p.vx += (dxB / lenB) * 420 * dt;
          p.vy += (dyB / lenB) * 340 * dt + Math.sin(performance.now() * 0.012 + p.x * 0.05) * 45 * dt;
          const spdB = Math.hypot(p.vx, p.vy) || 1;
          if (spdB > 340) {
            p.vx = (p.vx / spdB) * 340;
            p.vy = (p.vy / spdB) * 340;
          }
        } else if (p.kind === "dream_scythe") {
          p.y += Math.sin(performance.now() * 0.02 + p.x * 0.03) * 85 * dt;
        } else if (p.kind === "homing_bullet") {
          // Hol Horse's Emperor Bullet curves smoothly toward opponent in mid-air!
          const dxH = target.x - p.x;
          const dyH = target.y - 72 - p.y;
          const lenH = Math.hypot(dxH, dyH) || 1;
          p.vx += (dxH / lenH) * 980 * dt;
          p.vy += (dyH / lenH) * 980 * dt;
          const spdH = Math.hypot(p.vx, p.vy) || 1;
          if (spdH > 620) {
            p.vx = (p.vx / spdH) * 620;
            p.vy = (p.vy / spdH) * 620;
          }
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
      }

      if (p.kind === "rockpillar") {
        if (!p.hasHit && Math.abs(p.x - target.x) < 62 && target.y > GROUND_Y - 115) {
          p.hasHit = true;
          applyHit(owner, target, p.dmg, 120, -510, true, "WALL LAUNCH!", { guardBreak: true });
        }
        if (p.life <= 0) match.projectiles.splice(i, 1);
        continue;
      }

      const hitRadiusX =
        p.kind === "bubble" || p.kind === "dream_balloon" || p.kind === "dream_scythe"
          ? 52
          : p.kind === "bombcoin"
          ? 40
          : 42;
      const hitY =
        p.kind === "sha" || p.kind === "bombcoin" || p.kind === "outlet"
          ? Math.abs(target.y - GROUND_Y) < 44
          : Math.abs(p.y - (target.y - 62)) < 68;
      if (Math.abs(p.x - target.x) < hitRadiusX && hitY) {
        if (p.kind === "dream_balloon") {
          sfx.ko();
          target.drowsyTimer = Math.max(target.drowsyTimer || 0, 2.0);
          spawnShockwave(p.x, p.y, "#e879f9", 130);
          spawnParticles(p.x, p.y, "#facc15", 22, 340);
          spawnText(p.x, p.y - 45, "🤡 POP! LALI-HO!", "#facc15", 22);
        }
        if (p.kind === "dream_scythe") {
          spawnSlashArc(p.x, p.y, "#e879f9", true);
        }
        if (p.kind === "sha" || p.kind === "bombcoin" || p.kind === "bubble" || p.kind === "fireball" || p.kind === "webmine") {
          sfx.ko();
          spawnShockwave(p.x, p.y - 10, p.kind === "webmine" ? "#22c55e" : p.kind === "fireball" ? "#f97316" : "#f472b6", 125);
          spawnParticles(p.x, p.y - 10, p.color || "#f97316", 24, 340);
          spawnText(p.x, p.y - 55, p.kind === "webmine" ? "SNARED!!" : p.kind === "fireball" ? "BURN!!" : "BOOM!!", "#facc15", 26);
        }
        if (p.kind === "disc") {
          const stolen = Math.min(18, target.stand);
          target.stand = Math.max(0, target.stand - stolen);
          owner.stand = Math.min(100, owner.stand + stolen);
          spawnShockwave(target.x, target.y - 75, "#f8fafc", 110);
          spawnText(target.x, target.y - 130, "DISC STOLEN!!", "#f8fafc", 23);
        } else if (p.kind === "acidmist") {
          target.drowsyTimer = Math.max(target.drowsyTimer || 0, 2.2);
          spawnShockwave(target.x, target.y - 75, "#c084fc", 110);
          spawnText(target.x, target.y - 130, "MELT ILLUSION!", "#c084fc", 22);
        } else if (p.kind === "icicle") {
          target.drowsyTimer = Math.max(target.drowsyTimer || 0, 1.8);
          spawnText(target.x, target.y - 125, "FROZEN CHILL!", "#38bdf8", 20);
        } else if (p.kind === "outlet") {
          sfx.ultBurst();
          spawnShockwave(target.x, target.y - 70, "#ec4899", 130);
          spawnText(target.x, target.y - 135, "MAGNETIZED!!", "#ec4899", 24);
        } else if (p.kind === "lovers") {
          target.loversLinkTimer = 5.5;
          spawnShockwave(target.x, target.y - 75, "#ec4899", 110);
          spawnText(target.x, target.y - 135, "PAIN LINKED! 5s", "#ec4899", 22);
        } else if (p.kind === "inkpage") {
          target.stand = Math.max(0, target.stand - 20);
          target.drowsyTimer = Math.max(target.drowsyTimer || 0, 2.5);
          spawnShockwave(target.x, target.y - 75, "#4ade80", 120);
          spawnText(target.x, target.y - 135, "BOOKED! -20% STAND", "#4ade80", 22);
        } else if (p.kind === "rubber") {
          target.vy = -560;
          spawnShockwave(target.x, target.y - 60, "#f472b6", 120);
          spawnText(target.x, target.y - 135, "BOUNCED!!", "#f472b6", 23);
        } else if (p.kind === "missile") {
          sfx.ko();
          spawnShockwave(p.x, p.y, "#f97316", 125);
          spawnParticles(p.x, p.y, "#facc15", 20, 320);
        }
        applyHit(
          owner,
          target,
          p.dmg,
          p.kind === "knife" || p.kind === "bearing" || p.kind === "emerald" ? 110 : 320,
          p.kind === "diamond" || p.kind === "sha" || p.kind === "bombcoin" || p.kind === "bubble" || p.kind === "fireball" ? -250 : 0,
          p.kind !== "knife" && p.kind !== "bearing" && p.kind !== "emerald",
          { projKind: p.kind }
        );
        match.projectiles.splice(i, 1);
        continue;
      }

      if (p.life <= 0 || p.x < -50 || p.x > ARENA_W + 50) {
        match.projectiles.splice(i, 1);
      }
    }
  }

  // ===== ONLINE ROOM MULTIPLAYER SYNC (HOST <-> GUEST) =====
  function packFighter(f) {
    return {
      x: Math.round(f.x * 10) / 10,
      y: Math.round(f.y * 10) / 10,
      vx: Math.round(f.vx),
      vy: Math.round(f.vy),
      facing: f.facing,
      hp: Math.round(f.hp * 10) / 10,
      stand: Math.round(f.stand * 10) / 10,
      standOn: f.standOn,
      blocking: f.blocking,
      state: f.state,
      attackType: f.attackType,
      attackElapsed: Math.round(f.attackElapsed * 100) / 100,
      attackDuration: f.attackDuration,
      comboStep: f.comboStep,
      comboCount: f.comboCount,
      comboDisplayTimer: Math.round(f.comboDisplayTimer * 10) / 10,
      standAlpha: Math.round(f.standAlpha * 100) / 100,
      frozenDamage: f.frozenDamage,
      flashTimer: Math.round(f.flashTimer * 100) / 100,
      counterTimer: Math.round((f.counterTimer || 0) * 100) / 100,
      epitaphTimer: Math.round((f.epitaphTimer || 0) * 100) / 100,
      phaseTimer: Math.round((f.phaseTimer || 0) * 100) / 100,
      requiemTimer: Math.round((f.requiemTimer || 0) * 100) / 100,
      gerTimer: Math.round((f.gerTimer || 0) * 100) / 100,
      gerNullify: Boolean(f.gerNullify),
      cmoonTimer: Math.round((f.cmoonTimer || 0) * 100) / 100,
      accelTimer: Math.round((f.accelTimer || 0) * 100) / 100,
      karsUltTimer: Math.round((f.karsUltTimer || 0) * 100) / 100,
      drowsyTimer: Math.round((f.drowsyTimer || 0) * 100) / 100,
      evasiveCd: Math.round((f.evasiveCd || 0) * 10) / 10,
      cds: (f.cds || [0, 0, 0, 0]).map((v) => Math.round(v * 10) / 10),
      hairRage: Boolean(f.hairRage),
      heat: f.heat || 0,
      stateTimer: Math.round((f.stateTimer || 0) * 100) / 100,
      _ohStun: Math.round((f._ohStun || 0) * 100) / 100,
      _ohLock: Boolean(f._ohLock),
      adaptStacks: f.adaptStacks || 0,
      adaptTimer: Math.round((f.adaptTimer || 0) * 10) / 10,
      pendingZip: Math.round((f.pendingZip || 0) * 100) / 100,
      _spMult: f._spMult || 1,
      _spTimer: Math.round((f._spTimer || 0) * 100) / 100,
      beamFx: f.beamFx,
      animTime: Math.round(f.animTime * 100) / 100,
    };
  }

  function pushHostSnapshot() {
    if (!net.active || net.role !== 1 || !match || !match.p1 || !match.p2) return;
    const fx = net.pendingFx.splice(0, 20);
    const state = {
      p1: packFighter(match.p1),
      p2: packFighter(match.p2),
      p1Wins: match.p1Wins,
      p2Wins: match.p2Wins,
      round: match.round,
      stageId: match.stageId,
      timer: Math.round(match.timer * 10) / 10,
      phase: match.phase,
      timeStopTimer: Math.round(match.timeStopTimer * 100) / 100,
      timeStopOwner: match.timeStopOwner,
      timeStopRing: Math.round(match.timeStopRing * 100) / 100,
      timeSkipTimer: Math.round((match.timeSkipTimer || 0) * 100) / 100,
      timeSkipMax: match.timeSkipMax || 0.55,
      timeSkipOwner: match.timeSkipOwner || 0,
      timeSkipX: match.timeSkipX || 0,
      timeSkipY: match.timeSkipY || 0,
      requiemEclipse: Math.round((match.requiemEclipse || 0) * 100) / 100,
      heavenAccel: Math.round((match.heavenAccel || 0) * 100) / 100,
      sunFlare: Math.round((match.sunFlare || 0) * 100) / 100,
      lowGravityTimer: Math.round((match.lowGravityTimer || 0) * 10) / 10,
      dreamDomain: match.dreamDomain,
      dreamGuillotine: match.dreamGuillotine,
      gerRewind: match.gerRewind,
      hazard: match.hazard,
      shake: Math.round(match.shake),
      roadRoller: match.roadRoller,
      requiemBeam: match.requiemBeam,
      bitesBlast: match.bitesBlast,
      chariotPhantoms: match.chariotPhantoms,
      projectiles: match.projectiles,
      finisher: match.finisher,
      lastFinisher: match.lastFinisher,
      bannerVisible: !bannerOverlay.classList.contains("hidden"),
      bannerSub: bannerSub.textContent,
      bannerMain: bannerMain.textContent,
      fx,
    };
    fetch(apiUrl("/api/room/state"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: net.code, state }),
    }).catch(() => {});
  }

  function applyRemoteState(s) {
    if (!match || !match.p1 || !match.p2 || !s) return;
    const prevWins = match.p1Wins + match.p2Wins;
    const prevPhase = match.phase;

    Object.assign(match.p1, s.p1);
    Object.assign(match.p2, s.p2);
    match.p1Wins = s.p1Wins;
    match.p2Wins = s.p2Wins;
    match.round = s.round;
    if (s.stageId) match.stageId = s.stageId;
    match.timer = s.timer;
    match.phase = s.phase;
    match.timeStopTimer = s.timeStopTimer;
    match.timeStopOwner = s.timeStopOwner;
    match.timeStopRing = s.timeStopRing;
    match.timeSkipTimer = s.timeSkipTimer || 0;
    match.timeSkipMax = s.timeSkipMax || 0.55;
    match.timeSkipOwner = s.timeSkipOwner || 0;
    match.timeSkipX = s.timeSkipX || 0;
    match.timeSkipY = s.timeSkipY || 0;
    match.requiemEclipse = s.requiemEclipse || 0;
    match.heavenAccel = s.heavenAccel || 0;
    match.sunFlare = s.sunFlare || 0;
    match.lowGravityTimer = s.lowGravityTimer || 0;
    match.dreamDomain = s.dreamDomain || null;
    match.dreamGuillotine = s.dreamGuillotine || null;
    match.gerRewind = s.gerRewind || null;
    match.hazard = s.hazard || null;
    match.shake = Math.max(match.shake, s.shake || 0);
    match.roadRoller = s.roadRoller;
    match.requiemBeam = s.requiemBeam;
    match.bitesBlast = s.bitesBlast;
    match.chariotPhantoms = s.chariotPhantoms || [];
    match.projectiles = s.projectiles || [];
    match.finisher = s.finisher;
    match.lastFinisher = s.lastFinisher;

    if (s.p1Wins + s.p2Wins !== prevWins) {
      renderRoundPips();
    }

    stageBadge.textContent = `ROOM ${net.code} · R${match.round}`;

    if (s.bannerVisible) {
      bannerSub.textContent = s.bannerSub || "";
      bannerMain.textContent = s.bannerMain || "";
      bannerOverlay.classList.remove("hidden");
    } else {
      bannerOverlay.classList.add("hidden");
    }

    if (s.phase === "finisher" && prevPhase !== "finisher") {
      sfx.timeStop();
    }
    if (s.phase === "matchOver" && resultModal.classList.contains("hidden")) {
      showMatchResult();
    } else if (s.phase !== "matchOver" && !resultModal.classList.contains("hidden")) {
      resultModal.classList.add("hidden");
    }

    if (Array.isArray(s.fx)) {
      for (const ev of s.fx) {
        if (ev.t === "txt") {
          spawnText(ev.x, ev.y, ev.text, ev.color, ev.size, true);
        } else if (ev.t === "hit") {
          sfx.punch(ev.heavy);
          spawnShockwave(ev.x, ev.y, ev.heavy ? "#facc15" : ev.c, ev.heavy ? 110 : 62);
          spawnParticles(ev.x, ev.y, ev.c, ev.heavy ? 16 : 8, ev.heavy ? 320 : 210);
          if (ev.heavy) spawnGroundCrack(ev.x, 90);
        }
      }
    }

    updateHud();
  }

  function sendGuestInputsIfNeeded() {
    if (!net.active || net.role !== 2 || !match) return;
    const hasPressed = Object.values(pressed[1]).some(Boolean);
    const payloadObj = { inputs: inputs[1], pressed: { ...pressed[1] } };
    const sig = JSON.stringify(inputs[1]);
    if (!hasPressed && sig === net.lastP2Payload) return;
    net.lastP2Payload = sig;
    clearPressed();

    fetch(apiUrl("/api/room/input"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: net.code, ...payloadObj }),
    }).catch(() => {});
  }

  function leaveOnlineRoom(notifyServer = true) {
    if (net.pollInterval) clearInterval(net.pollInterval);
    net.pollInterval = null;
    if (net.es) {
      net.es.close();
      net.es = null;
    }
    if (notifyServer && net.code) {
      fetch(apiUrl("/api/room/leave"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: net.code, player: net.role }),
      }).catch(() => {});
    }
    net.active = false;
    net.role = 0;
    net.code = "";
    net.pendingFx = [];
    net.lastP2Payload = "";
    net.startKey = "";
    net.lastPeerMsgAt = 0;
    net.peerLeftAt = 0;
    roomStatusBox.classList.add("hidden");
  }

  function handleRoomMessage(event, data) {
    if (event === "peer_left") {
      net.peerLeftAt = performance.now();
    } else {
      net.lastPeerMsgAt = performance.now();
      net.peerLeftAt = 0;
    }
    if (event === "start") {
      // Duplicate-start guard: the server can deliver "start" more than once
      // for the same match (join push + SSE connect push, or an SSE
      // auto-reconnect on a phone). Restarting on every copy resets the
      // round mid-fight, so ignore repeats for the match already running.
      const startKey = `${net.code}|${data.p1Char}|${data.p2Char}`;
      if (match && net.startKey === startKey && !battleScreen.classList.contains("hidden")) {
        return;
      }
      net.startKey = startKey;
      selectedPlayer = data.p1Char;
      selectedOpponent = data.p2Char;
      if (data.stage && (STAGE_ORDER.includes(data.stage) || data.stage === "dreamworld")) selectedStage = data.stage;
      if (typeof data.hazards === "boolean") hazardsEnabled = data.hazards;
      gameMode = "online";
      roomStatusText.textContent = "Opponent joined! Starting...";
      startNewMatch();
    } else if (event === "p2_input") {
      if (net.role !== 1) return;
      if (data.inputs) Object.assign(inputs[2], data.inputs);
      if (data.pressed) {
        for (const [k, v] of Object.entries(data.pressed)) {
          if (v && k in pressed[2]) pressed[2][k] = true;
        }
      }
    } else if (event === "state") {
      if (net.role !== 2) return;
      applyRemoteState(data);
    } else if (event === "rematch") {
      if (!match) return;
      resultModal.classList.add("hidden");
      match.p1Wins = 0;
      match.p2Wins = 0;
      match.round = 1;
      match.lastFinisher = null;
      setupRound();
    } else if (event === "taunt") {
      if (!match || !match.p1 || !match.p2) return;
      const who = Number(data.player) === 1 ? match.p1 : match.p2;
      spawnText(who.x, who.y - 160, data.text || "ゴゴゴ", "#fef08a", 24, true);
    } else if (event === "peer_left") {
      // A phone SSE drop (screen lock, app switch, network hiccup) also
      // fires peer_left, and EventSource auto-reconnects seconds later.
      // Give the peer a grace window to come back instead of instantly
      // abandoning the match; only leave if nobody has heard from them.
      // 30s (not a few seconds) so a player who closed/reopened the game
      // on their phone can rejoin by code before the host gives up and
      // deletes the room.
      if (net.role === 1) {
        inputs[2] = makeBlankInput();
        pressed[2] = makeBlankPressed();
      }
      if (!battleScreen.classList.contains("hidden")) {
        showBanner("DISCONNECTED", "OPPONENT LEFT — WAITING...", 30);
        const leftAt = net.peerLeftAt;
        setTimeout(() => {
          if (net.active && net.peerLeftAt === leftAt && performance.now() - net.lastPeerMsgAt > 30000) {
            returnToMenu();
          }
        }, 31000);
      } else {
        roomStatusText.textContent = "Opponent disconnected. Waiting...";
      }
    }
  }



  function connectRoomSSE(code, role) {
    if (net.es) net.es.close();
    if (net.pollInterval) clearInterval(net.pollInterval);
    net.pollInterval = null;
    net.active = true;
    net.role = role;
    net.code = code;
    net.lastPeerMsgAt = performance.now();
    net.peerLeftAt = 0;
    const connSeq = ++net._connSeq;

    // HTTP polling fallback: ONLY while the SSE connection is down.
    // (It used to poll every 150ms forever alongside SSE — hundreds of
    // wasted requests per match, all 404s on the Render server.)
    let isPolling = false;
    const seenMsgIds = new Set();
    const stopPolling = () => {
      if (connSeq !== net._connSeq) return;
      if (net.pollInterval) {
        clearInterval(net.pollInterval);
        net.pollInterval = null;
      }
    };
    const startPolling = () => {
      if (connSeq !== net._connSeq || !net.active || net.pollInterval) return;
      net.pollInterval = setInterval(async () => {
        if (!net.active || isPolling || !net.code || connSeq !== net._connSeq) return;
        isPolling = true;
        try {
          const res = await fetch(apiUrl(`/api/room/poll?code=${encodeURIComponent(net.code)}&player=${net.role}`), { cache: "no-store" });
          if (res.ok) {
            const data = await res.json();
            for (const msg of (data.messages || [])) {
              if (msg && msg.id && !seenMsgIds.has(msg.id)) {
                seenMsgIds.add(msg.id);
                if (seenMsgIds.size > 100) seenMsgIds.clear();
                handleRoomMessage(msg.event, msg.data);
              }
            }
          }
        } catch {
          /* ignore polling error */
        } finally {
          isPolling = false;
        }
      }, 150);
    };

    // 1. Primary EventSource (SSE) Connection (auto-reconnects on its own)
    try {
      const es = new EventSource(apiUrl(`/api/room/events?code=${encodeURIComponent(code)}&player=${role}`));
      net.es = es;
      es.onopen = stopPolling;
      es.onerror = startPolling;
      for (const evtName of ["start", "p2_input", "state", "rematch", "taunt", "peer_left", "peer_back"]) {
        es.addEventListener(evtName, (e) => {
          try { handleRoomMessage(evtName, JSON.parse(e.data)); } catch (err) {
            console.error("room event failed", evtName, err);
            if (evtName === "start" && battleScreen.classList.contains("hidden")) {
              roomStatusText.textContent = "Could not start the match - tap CREATE ROOM again.";
            }
          }
        });
      }
    } catch {
      /* fallback to HTTP polling */
      startPolling();
    }
  }

  function updateGame(dt) {
    if (!match || isPaused) return;

    // Guest (Player 2 Online) streams inputs to Host and animates local visual FX only
    if (gameMode === "online" && net.active && net.role === 2) {
      sendGuestInputsIfNeeded();
      if (match.shake > 0) match.shake = Math.max(0, match.shake - dt * 42);
      for (const g of match.ambientGo) {
        if (match.timeStopTimer <= 0) {
          g.y -= g.speed * dt;
          g.phase += dt * 2;
          if (g.y < 30) { g.y = GROUND_Y - 20; g.x = Math.random() * ARENA_W; }
        }
      }
      for (let i = match.particles.length - 1; i >= 0; i--) {
        const pt = match.particles[i];
        pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 600 * dt; pt.life -= dt;
        if (pt.life <= 0) match.particles.splice(i, 1);
      }
      for (let i = match.shockwaves.length - 1; i >= 0; i--) {
        const sw = match.shockwaves[i];
        sw.life -= dt;
        const t = 1 - Math.max(0, sw.life / sw.maxLife);
        sw.radius = 12 + (sw.maxRadius - 12) * (1 - Math.pow(1 - t, 3));
        if (sw.life <= 0) match.shockwaves.splice(i, 1);
      }
      for (let i = match.cracks.length - 1; i >= 0; i--) {
        match.cracks[i].life -= dt;
        if (match.cracks[i].life <= 0) match.cracks.splice(i, 1);
      }
      for (let i = match.floatingTexts.length - 1; i >= 0; i--) {
        const ft = match.floatingTexts[i];
        ft.y += ft.vy * dt; ft.life -= dt;
        if (ft.life <= 0) match.floatingTexts.splice(i, 1);
      }
      if (match.p1 && match.p2) {
        const midX = match.phase === "finisher" && match.finisher
          ? (match.finisher.winnerSide === 1 ? match.p2.x : match.p1.x)
          : (match.p1.x + match.p2.x) * 0.5;
        match.camX += (midX - match.camX) * Math.min(1, dt * 8);
      }
      return;
    }

    // Host broadcasts state snapshots at ~25Hz
    if (gameMode === "online" && net.active && net.role === 1) {
      net.syncTimer -= dt;
      if (net.syncTimer <= 0) {
        net.syncTimer = 0.04;
        pushHostSnapshot();
      }
    }

    if (match.bannerTimer > 0) {
      match.bannerTimer -= dt;
      if (match.bannerTimer <= 0) {
        bannerOverlay.classList.add("hidden");
      }
    }

    if (match.shake > 0) {
      match.shake = Math.max(0, match.shake - dt * 42);
    }

    // Ambient menacing katakana
    for (const g of match.ambientGo) {
      if (match.timeStopTimer <= 0) {
        g.y -= g.speed * dt;
        g.phase += dt * 2;
        if (g.y < 30) {
          g.y = GROUND_Y - 20;
          g.x = Math.random() * ARENA_W;
        }
      }
    }

    // Particles (with stone bounce & dust expansion)
    for (let i = match.particles.length - 1; i >= 0; i--) {
      const pt = match.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.kind === "dust") {
        pt.vx *= Math.pow(0.15, dt);
        pt.vy *= Math.pow(0.35, dt);
        pt.size += 22 * dt;
      } else {
        pt.vy += 680 * dt;
        if (pt.y > GROUND_Y) {
          pt.y = GROUND_Y;
          pt.vy *= -0.45;
          pt.vx *= 0.72;
        }
      }
      pt.life -= dt;
      if (pt.life <= 0) match.particles.splice(i, 1);
    }

    for (let i = match.shockwaves.length - 1; i >= 0; i--) {
      const sw = match.shockwaves[i];
      sw.life -= dt;
      const t = 1 - Math.max(0, sw.life / sw.maxLife);
      sw.radius = 12 + (sw.maxRadius - 12) * (1 - Math.pow(1 - t, 3));
      if (sw.life <= 0) match.shockwaves.splice(i, 1);
    }

    for (let i = (match.slashArcs || []).length - 1; i >= 0; i--) {
      match.slashArcs[i].life -= dt;
      if (match.slashArcs[i].life <= 0) match.slashArcs.splice(i, 1);
    }

    for (let i = match.cracks.length - 1; i >= 0; i--) {
      match.cracks[i].life -= dt;
      if (match.cracks[i].life <= 0) match.cracks.splice(i, 1);
    }

    // Smooth Dynamic Fighting-Game Camera
    if (match.p1 && match.p2) {
      const midX = (match.p1.x + match.p2.x) * 0.5;
      const span = Math.abs(match.p1.x - match.p2.x);
      const targetZoom = Math.max(1.0, Math.min(1.16, 1.2 - span / 1500));
      match.camX += (midX - match.camX) * Math.min(1, dt * 6);
      match.camZoom += (targetZoom - match.camZoom) * Math.min(1, dt * 4.5);
    }

    for (let i = match.floatingTexts.length - 1; i >= 0; i--) {
      const ft = match.floatingTexts[i];
      ft.y += ft.vy * dt;
      ft.life -= dt;
      if (ft.life <= 0) match.floatingTexts.splice(i, 1);
    }

    if (match.hitStop > 0) {
      match.hitStop -= dt;
      if (match.mangaFlash > 0) match.mangaFlash = Math.max(0, match.mangaFlash - dt);
      clearPressed();
      return;
    }
    if (match.mangaFlash > 0) match.mangaFlash = Math.max(0, match.mangaFlash - dt);

    if (match.phase === "intro") {
      match.phaseTimer -= dt;
      if (match.phaseTimer <= 0) {
        match.phase = "fight";
        if (introBanterBar) introBanterBar.classList.add("hidden");
        showBanner("ドドドド", "FIGHT!", 0.75);
        voice.speak(`Round ${match.round}! Fight!`, 0.85, 1.2);
        sfx.ultBurst();
      }
      clearPressed();
      return;
    }

    if (match.phase === "roundOver") {
      stepFighter(match.p1, match.p2, dt);
      stepFighter(match.p2, match.p1, dt);
      match.phaseTimer -= dt;
      if (match.phaseTimer <= 0) {
        if (gameMode === "survival" && survival.pendingNext) {
          survival.pendingNext = false;
          survival.wave += 1;
          survivalDiff = survivalDiffForWave(survival.wave);
          activeP2Char = pickSurvivalOpponent();
          match.p1Wins = 0;
          match.p2Wins = 0;
          match.round = 1;
          setupRound();
        } else {
          match.round += 1;
          setupRound();
        }
      }
      clearPressed();
      return;
    }

    if (match.phase === "finisher" && match.finisher) {
      const fin = match.finisher;
      const winner = fin.winnerSide === 1 ? match.p1 : match.p2;
      const loser = fin.winnerSide === 1 ? match.p2 : match.p1;
      fin.elapsed += dt;
      winner.animTime += dt * 1.6;
      loser.animTime += dt * 0.4;
      match.camX += (loser.x - match.camX) * Math.min(1, dt * 8);

      // Rapid buildup bursts before climax
      fin.subBurstTick -= dt;
      if (fin.elapsed > 0.35 && fin.elapsed < 1.4 && fin.subBurstTick <= 0) {
        fin.subBurstTick = 0.14;
        sfx.punch(false);
        match.shake = 7;
        loser.flashTimer = 0.08;
        spawnParticles(loser.x + (Math.random() - 0.5) * 40, loser.y - 75, fin.data.color1, 9, 260);
      }

      // Climax detonation!
      if (!fin.impactDone && fin.elapsed >= 1.4) {
        fin.impactDone = true;
        triggerImpactFlash(140);
        loser.hp = 0;
        loser.state = "ko";
        loser.vx = winner.facing * 420;
        loser.vy = fin.data.style === "barrage_sky_launch" ? -680 : -280;
        sfx.ko();
        match.shake = 26;
        spawnGroundCrack(loser.x, 220);
        spawnShockwave(loser.x, loser.y - 70, fin.data.color1, 210);
        spawnShockwave(loser.x, loser.y - 70, fin.data.color2, 150);
        spawnParticles(loser.x, loser.y - 70, fin.data.color1, 36, 460);
        spawnParticles(loser.x, loser.y - 70, fin.data.color2, 24, 380);
        spawnText(loser.x, loser.y - 135, fin.data.cry, fin.data.color2, 34);
        updateHud();
      }

      if (fin.impactDone) {
        stepFighter(loser, winner, dt * 0.65); // Dramatic slow-motion KO!
      }

      if (fin.elapsed >= fin.duration) {
        match.phase = "matchOver";
        match.phaseTimer = 0.1;
        match.finisher = null;
      }
      clearPressed();
      return;
    }

    if (match.phase === "matchOver") {
      stepFighter(match.p1, match.p2, dt);
      stepFighter(match.p2, match.p1, dt);
      match.phaseTimer -= dt;
      if (
        match.phaseTimer <= 0 &&
        resultModal.classList.contains("hidden") &&
        vnCutsceneOverlay.classList.contains("hidden")
      ) {
        if (gameMode === "story" && activeStoryChapter && match.p1Wins >= 2 && !match.defeatScenePlayed) {
          match.defeatScenePlayed = true;
          // Save Story Chapter completion IMMEDIATELY on victory (even if player refreshes during cutscene!)
          if (selectedStoryIdx + 1 > (storyClearedMap[activeStoryPart] || 0)) {
            storyClearedMap[activeStoryPart] = selectedStoryIdx + 1;
            saveStoryProgress();
          }
          playVisualNovelScene({
            ch: activeStoryChapter,
            mode: "defeat",
            onDone: () => showMatchResult(),
          });
        } else {
          showMatchResult();
        }
      }
      clearPressed();
      return;
    }

    // Active Fight Phase
    if (gameMode === "survival") survival.time += dt;
    if (match.timeStopTimer <= 0 && gameMode !== "practice") {
      match.timer -= dt;
      if (match.timer <= 0) {
        match.timer = 0;
        const winSide = match.p1.hp >= match.p2.hp ? 1 : 2;
        triggerRoundEnd(winSide);
      }
    }

    updateHumanInput(match.p1, match.p2, 1);
    if (gameMode === "2p" || gameMode === "online") {
      updateHumanInput(match.p2, match.p1, 2);
    } else if (gameMode !== "practice") {
      updateCPU(match.p2, match.p1, dt);
    }

    stepFighter(match.p1, match.p2, dt);
    stepFighter(match.p2, match.p1, dt);

    // Prevent fighter overlap
    const overlap = 58 - Math.abs(match.p1.x - match.p2.x);
    if (overlap > 0 && Math.abs(match.p1.y - match.p2.y) < 75) {
      const push = overlap * 0.5;
      if (match.p1.x <= match.p2.x) {
        match.p1.x -= push;
        match.p2.x += push;
      } else {
        match.p1.x += push;
        match.p2.x -= push;
      }
    }

    stepSpecialObjects(dt);
    updateHud();
    clearPressed();
  }

  function clearPressed() {
    for (const p of [1, 2]) {
      pressed[p].jump = false;
      pressed[p].standToggle = false;
      pressed[p].light = false;
      pressed[p].heavy = false;
      pressed[p].skill2 = false;
      pressed[p].special = false;
      pressed[p].skill4 = false;
      pressed[p].ult = false;
    }
  }

  // ===== REALISTIC 2.5D ANIME-CINEMATIC RENDERING =====
  function drawLimb(x1, y1, x2, y2, r1, r2, fillStyle, rimColor = "rgba(255,255,255,0.22)") {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    ctx.beginPath();
    ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
    ctx.lineTo(x2 + nx * r2, y2 + ny * r2);
    ctx.arc(x2, y2, r2, Math.atan2(ny, nx), Math.atan2(-ny, -nx));
    ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
    ctx.arc(x1, y1, r1, Math.atan2(-ny, -nx), Math.atan2(ny, nx));
    ctx.closePath();

    ctx.fillStyle = fillStyle;
    ctx.fill();

    // Subtle moonlight rim highlight along top/outer edge
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x1 + nx * (r1 * 0.72), y1 + ny * (r1 * 0.72));
    ctx.lineTo(x2 + nx * (r2 * 0.72), y2 + ny * (r2 * 0.72));
    ctx.stroke();

    // Dark comic-realism ink contour
    ctx.strokeStyle = "rgba(5, 3, 12, 0.78)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawStage() {
    const isTimeStop = match.timeStopTimer > 0;

    // 1. Photorealistic Selected JoJo Stage Image (Swaps to Death 13's Nightmare Carnival during Dream World!)
    const activeStageKey =
      match.dreamDomain && match.dreamDomain.timer > 0 ? "dreamworld" : match.stageId || "cairo";
    const curStageImg = getStageImage(activeStageKey);
    if (curStageImg && curStageImg.complete && curStageImg.naturalWidth > 0) {
      ctx.save();
      if (isTimeStop) {
        ctx.filter = "grayscale(1) contrast(1.35) brightness(0.88)";
      }
      const parallax = (match.camX - ARENA_W / 2) * 0.06;
      ctx.drawImage(curStageImg, -90 - parallax, -180, ARENA_W + 180, ARENA_H + 220);
      ctx.restore();
    } else {
      const sky = ctx.createLinearGradient(0, -180, 0, GROUND_Y);
      sky.addColorStop(0, isTimeStop ? "#090d1f" : "#0e0620");
      sky.addColorStop(1, isTimeStop ? "#1e293b" : "#3b0764");
      ctx.fillStyle = sky;
      ctx.fillRect(-90, -180, ARENA_W + 180, ARENA_H + 220);
    }

    // 2. Atmospheric Lighting Overlay + Ground Contact Darkening
    const groundGrad = ctx.createLinearGradient(0, GROUND_Y - 50, 0, ARENA_H);
    groundGrad.addColorStop(0, "rgba(6, 4, 15, 0)");
    groundGrad.addColorStop(0.55, "rgba(6, 4, 15, 0.32)");
    groundGrad.addColorStop(1, "rgba(6, 4, 15, 0.72)");
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, GROUND_Y - 50, ARENA_W, ARENA_H - (GROUND_Y - 50));

    // 3. Drifting Low Ground Mist across the Cobblestones
    ctx.save();
    const mistShift = (performance.now() * 0.018) % ARENA_W;
    const mistGrad = ctx.createLinearGradient(0, GROUND_Y - 45, 0, GROUND_Y + 25);
    mistGrad.addColorStop(0, "rgba(186, 230, 253, 0)");
    mistGrad.addColorStop(0.6, isTimeStop ? "rgba(56, 189, 248, 0.14)" : "rgba(196, 181, 253, 0.1)");
    mistGrad.addColorStop(1, "rgba(186, 230, 253, 0)");
    ctx.fillStyle = mistGrad;
    for (let i = 0; i < 3; i++) {
      const mx = ((i * 380 + mistShift) % (ARENA_W + 320)) - 160;
      ctx.beginPath();
      ctx.ellipse(mx, GROUND_Y - 6, 210, 24, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 4. Time Stop Celestial Clock & Expanding Freeze Ring
    if (isTimeStop) {
      ctx.save();
      ctx.translate(ARENA_W * 0.5, 165);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 92, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 76, 0, Math.PI * 2);
      ctx.stroke();
      // 12 clock ticks
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 78, Math.sin(a) * 78);
        ctx.lineTo(Math.cos(a) * 90, Math.sin(a) * 90);
        ctx.stroke();
      }
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -64);
      ctx.moveTo(0, 0);
      ctx.lineTo(44, 24);
      ctx.stroke();
      ctx.restore();

      if (match.timeStopRing < 1.55) {
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.arc(ARENA_W / 2, GROUND_Y - 110, match.timeStopRing * 480, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. Cracked Cobblestone Impact Decals
    for (const c of match.cracks) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.75, (c.life / c.maxLife) * 1.1);
      ctx.strokeStyle = "#090414";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const hw = c.width * 0.5;
      ctx.moveTo(c.x - hw, GROUND_Y + 4);
      ctx.lineTo(c.x - hw * 0.35, GROUND_Y + 9);
      ctx.lineTo(c.x, GROUND_Y + 2);
      ctx.lineTo(c.x + hw * 0.4, GROUND_Y + 11);
      ctx.lineTo(c.x + hw, GROUND_Y + 5);
      // Radial fracture branches
      ctx.moveTo(c.x, GROUND_Y + 2);
      ctx.lineTo(c.x - hw * 0.25, GROUND_Y + 22);
      ctx.moveTo(c.x, GROUND_Y + 2);
      ctx.lineTo(c.x + hw * 0.22, GROUND_Y + 20);
      ctx.stroke();
      ctx.restore();
    }

    // 6. Subtle Menacing Katakana in Background Atmosphere
    ctx.save();
    for (const g of match.ambientGo) {
      ctx.font = `900 ${Math.round(g.size)}px sans-serif`;
      ctx.fillStyle = isTimeStop ? "rgba(56, 189, 248, 0.16)" : "rgba(236, 72, 153, 0.14)";
      ctx.fillText(g.char, g.x + Math.sin(g.phase) * 8, g.y);
    }
    ctx.restore();
  }

  function drawStand(f) {
    if (f.standAlpha <= 0.04) return;
    ctx.save();
    const alpha = Math.min(0.92, f.standAlpha);
    ctx.globalAlpha = alpha;
    const dir = f.facing;
    const hover = Math.sin(f.animTime * 8) * 6;
    const sx = f.x - dir * 48;
    const sy = f.y - 118 + hover;

    // Layered Spectral Aura Glow
    const aura = ctx.createRadialGradient(sx, sy + 12, 10, sx, sy + 12, 86);
    aura.addColorStop(0, f.cfg.standPrimary);
    aura.addColorStop(0.55, "rgba(168, 85, 247, 0.22)");
    aura.addColorStop(1, "transparent");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(sx, sy + 12, 86, 0, Math.PI * 2);
    ctx.fill();

    // Spectral Lower Taper (ghostly torso fading into energy wisps)
    const torsoGrad = ctx.createLinearGradient(sx, sy - 30, sx, sy + 64);
    torsoGrad.addColorStop(0, f.cfg.standPrimary);
    torsoGrad.addColorStop(0.7, f.cfg.standSecondary);
    torsoGrad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = torsoGrad;
    ctx.beginPath();
    ctx.moveTo(sx - 26, sy - 18);
    ctx.lineTo(sx + 26, sy - 18);
    ctx.lineTo(sx + 15, sy + 24);
    ctx.lineTo(sx + 5, sy + 64);
    ctx.lineTo(sx - 5, sy + 64);
    ctx.lineTo(sx - 15, sy + 24);
    ctx.closePath();
    ctx.fill();

    // Muscular Shoulder Pauldrons & Pectoral Armor Lines
    ctx.fillStyle = f.cfg.standSecondary;
    ctx.beginPath();
    ctx.ellipse(sx - 24, sy - 14, 13, 11, -0.25, 0, Math.PI * 2);
    ctx.ellipse(sx + 24, sy - 14, 13, 11, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sx - 15, sy - 4);
    ctx.lineTo(sx, sy + 3);
    ctx.lineTo(sx + 15, sy - 4);
    ctx.stroke();

    // Sculpted Stand Head & Character-Specific Crest
    ctx.fillStyle = f.cfg.standPrimary;
    ctx.strokeStyle = f.cfg.standSecondary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(sx, sy - 36, 13, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (f.cfg.id === "kira") {
      // Killer Queen Cat Ears
      ctx.beginPath();
      ctx.moveTo(sx - 11, sy - 47);
      ctx.lineTo(sx - 16, sy - 64);
      ctx.lineTo(sx - 2, sy - 51);
      ctx.moveTo(sx + 11, sy - 47);
      ctx.lineTo(sx + 16, sy - 64);
      ctx.lineTo(sx + 2, sy - 51);
      ctx.fill();
      ctx.stroke();
    } else if (f.cfg.id === "polnareff") {
      // Silver Chariot Knight Helm Fin
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.moveTo(sx - 5, sy - 51);
      ctx.lineTo(sx + dir * 7, sy - 67);
      ctx.lineTo(sx + 9, sy - 50);
      ctx.closePath();
      ctx.fill();
    } else if (f.cfg.id === "dio") {
      // The World Triangular Crown
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.moveTo(sx - 14, sy - 44);
      ctx.lineTo(sx, sy - 65);
      ctx.lineTo(sx + 14, sy - 44);
      ctx.closePath();
      ctx.fill();
    } else if (f.cfg.id === "jotaro") {
      // Star Platinum Flowing Dark Mane
      ctx.fillStyle = "#1e1b4b";
      ctx.beginPath();
      ctx.moveTo(sx - 13, sy - 46);
      ctx.lineTo(sx - dir * 28, sy - 58);
      ctx.lineTo(sx - dir * 20, sy - 38);
      ctx.lineTo(sx + 12, sy - 48);
      ctx.closePath();
      ctx.fill();
    } else if (f.cfg.id === "diavolo") {
      // King Crimson Diamond Grid + Tiny Epitaph Forehead Face!
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx - 10, sy - 46); ctx.lineTo(sx + 10, sy - 26);
      ctx.moveTo(sx + 10, sy - 46); ctx.lineTo(sx - 10, sy - 26);
      ctx.stroke();
      ctx.fillStyle = "#fca5a5";
      ctx.beginPath();
      ctx.arc(sx + dir * 2, sy - 46, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (f.cfg.id === "joseph") {
      // Hermit Purple Crackling Violet Thorny Vines + Golden Hamon Sparks!
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(sx - 18, sy - 20 + i * 16);
        ctx.quadraticCurveTo(sx + dir * 18, sy - 32 + i * 16, sx + dir * 32, sy - 10 + i * 16);
        ctx.stroke();
      }
    }

    // Piercing Glowing Eyes
    ctx.fillStyle = "#fef08a";
    ctx.shadowColor = "#fef08a";
    ctx.shadowBlur = perfMode ? 0 : 10;
    ctx.fillRect(sx + dir * 3, sy - 40, 7, 3);
    ctx.shadowBlur = 0;

    // Barrage Afterimage Fists / Silver Chariot Rapier Streaks
    if (f.state === "barrage") {
      if (f.attackType === "rapier") {
        for (let i = 0; i < 8; i++) {
          const rx = f.x + dir * (58 + ((i * 34 + f.animTime * 740) % 145));
          const ry = f.y - 108 + ((i * 15) % 64);
          const bladeGrad = ctx.createLinearGradient(rx - dir * 84, ry, rx + dir * 24, ry);
          bladeGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
          bladeGrad.addColorStop(0.7, "#38bdf8");
          bladeGrad.addColorStop(1, "#ffffff");
          ctx.strokeStyle = bladeGrad;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(rx - dir * 84, ry);
          ctx.lineTo(rx + dir * 24, ry);
          ctx.stroke();
        }
      } else {
        for (let i = 0; i < 7; i++) {
          const fx = f.x + dir * (48 + ((i * 29 + f.animTime * 540) % 108));
          const fy = f.y - 106 + ((i * 17) % 62);
          const trail = ctx.createLinearGradient(fx - dir * 48, fy, fx + dir * 10, fy);
          trail.addColorStop(0, "rgba(255,255,255,0)");
          trail.addColorStop(1, i % 2 === 0 ? f.cfg.standPrimary : f.cfg.standSecondary);
          ctx.strokeStyle = trail;
          ctx.lineWidth = 13;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(fx - dir * 46, fy);
          ctx.lineTo(fx, fy);
          ctx.stroke();

          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(fx + dir * 4, fy, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (f.state === "attack") {
      const ext = f.attackType === "heavy" ? (f.cfg.id === "polnareff" ? 128 : 104) : 78;
      const fx = f.x + dir * ext;
      const fy = f.y - 84;
      if (f.cfg.id === "polnareff") {
        // Metallic Gleaming Rapier
        const blade = ctx.createLinearGradient(sx + dir * 20, sy, fx + dir * 28, fy);
        blade.addColorStop(0, "#94a3b8");
        blade.addColorStop(0.6, "#f8fafc");
        blade.addColorStop(1, "#38bdf8");
        ctx.strokeStyle = blade;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(sx + dir * 20, sy);
        ctx.lineTo(fx + dir * 28, fy);
        ctx.stroke();
      } else {
        // Articulated Stand Punching Arm + Shock Cone
        drawLimb(sx + dir * 20, sy - 6, fx, fy, 11, 9, f.cfg.standPrimary, "#fff");
        ctx.strokeStyle = "rgba(255,255,255,0.65)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(fx + dir * 6, fy, f.attackType === "heavy" ? 22 : 14, -1.1, 1.1);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function drawFighter(f) {
    // Use our crisp transparent JoJo Anime Sprite whenever loaded (even in 2D mode!)
    const isKarsUlt = f.cfg.id === "kars" && (f.karsUltTimer || 0) > 0;
    const spriteEntry = window.JoJoSprites ? window.JoJoSprites.get(f.cfg.id, isKarsUlt) : null;
    if (spriteEntry && spriteEntry.ready) {
      ctx.save();
      const dir = f.facing >= 0 ? 1 : -1;
      const x = f.x;
      const y = f.y;
      const t = f.animTime || 0;
      const heightAboveGround = Math.max(0, GROUND_Y - y);

      // Perspective ground shadow
      const shadowScale = Math.max(0.45, 1 - heightAboveGround / 280);
      const sg = ctx.createRadialGradient(x, GROUND_Y + 4, 4, x, GROUND_Y + 4, 48 * shadowScale);
      sg.addColorStop(0, "rgba(0,0,0,0.75)");
      sg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(x, GROUND_Y + 4, 48 * shadowScale, 12 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      const targetH = f.cfg.id === "jotaro" && f.standOn ? 172 : 162;
      const targetW = targetH * (spriteEntry.width / Math.max(1, spriteEntry.height));
      let lunge = 0;
      let tilt = 0;
      let bob = Math.sin(t * 5) * 2;

      if (f.state === "ko") {
        tilt = -dir * 1.42;
      } else if (f.state === "hitstun") {
        tilt = -dir * 0.24;
        lunge = -dir * 10;
      } else if (f.state === "walk") {
        bob = Math.abs(Math.sin(t * 15)) * -6;
        tilt = dir * 0.08;
      } else if (f.state === "attack" || f.state === "barrage") {
        lunge = dir * 24;
        tilt = dir * 0.12;
      }

      ctx.translate(x + lunge, y + bob);
      ctx.rotate(tilt);

      // Real Illustrated Anime Stand floating behind/surging in front (2D Mode!)
      const isCR = f.cfg.id === "polnareff" && (f.requiemTimer || 0) > 0;
      const isGER2 = f.cfg.id === "giorno" && (f.gerTimer || 0) > 0;
      const isMIH = f.cfg.id === "pucci" && (f.accelTimer || 0) > 0;
      const isCM = f.cfg.id === "pucci" && !isMIH && (f.cmoonTimer || 0) > 0;
      const sForm = isCR ? "requiem" : isGER2 ? "ger" : isMIH ? "mih" : isCM ? "cmoon" : false;
      const standEntry = window.JoJoSprites ? window.JoJoSprites.getStand(f.cfg.id, sForm) : null;
      const showStand2d = isCR || isGER2 || isMIH || isCM || f.standOn || f.standAlpha > 0.16 || f.state === "barrage" || f.state === "ult";
      if (standEntry && standEntry.ready && showStand2d) {
        ctx.save();
        const isAtk = f.state === "attack" || f.state === "barrage" || isCM;
        const sh = isCR || isGER2 || isMIH || f.state === "ult" ? 215 : 172;
        const sw = sh * (standEntry.width / Math.max(1, standEntry.height));
        const sx = isAtk && !isCR ? dir * 48 : -dir * 52;
        const sy = -targetH - 22 + Math.sin(t * 7) * 7;
        ctx.globalAlpha = Math.min(0.96, isCR || isMIH || isCM || f.standOn || isAtk ? 0.94 : f.standAlpha);
        ctx.translate(sx, sy + sh * 0.5);
        ctx.scale(dir, 1);
        ctx.drawImage(standEntry.canvas, -sw * 0.5, -sh * 0.5, sw, sh);
        ctx.restore();
      }

      // Glowing Anime Stand Aura behind fighter
      if (f.standOn || f.standAlpha > 0.25 || f.hairRage) {
        const ag = ctx.createRadialGradient(0, -targetH * 0.5, 10, 0, -targetH * 0.5, targetH * 0.65);
        ag.addColorStop(0, f.cfg.standPrimary);
        ag.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = ag;
        ctx.globalAlpha = f.standOn ? 0.6 : 0.35;
        ctx.beginPath();
        ctx.arc(0, -targetH * 0.5, targetH * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (f.flashTimer > 0) ctx.filter = "brightness(2.4)";
      else if (f.phaseTimer > 0) {
        ctx.globalAlpha = 0.45;
        ctx.filter = "hue-rotate(-20deg) saturate(2)";
      }

      ctx.scale(dir, 1);
      ctx.drawImage(spriteEntry.canvas, -targetW * 0.5, -targetH, targetW, targetH);
      ctx.restore();
      return;
    }

    drawStand(f);

    ctx.save();
    const isFrozen = match.timeStopTimer > 0 && match.timeStopOwner !== f.side;
    const dir = f.facing;
    const x = f.x;
    const y = f.y;
    const heightAboveGround = Math.max(0, GROUND_Y - y);

    // Realistic perspective ground shadow (shrinks & softens when airborne)
    const shadowScale = Math.max(0.45, 1 - heightAboveGround / 280);
    const shadowGrad = ctx.createRadialGradient(x, GROUND_Y + 4, 4, x, GROUND_Y + 4, 44 * shadowScale);
    shadowGrad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
    shadowGrad.addColorStop(0.65, "rgba(0, 0, 0, 0.34)");
    shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(x, GROUND_Y + 4, 44 * shadowScale, 11 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(x, y);
    if (f.state === "ko") {
      ctx.rotate(-dir * 1.48);
      ctx.translate(0, 14);
    } else if (f.state === "hitstun") {
      ctx.rotate(-dir * 0.22);
    }

    if (f.flashTimer > 0) {
      ctx.filter = "brightness(2.3)";
    } else if (f.phaseTimer > 0) {
      ctx.globalAlpha = 0.42;
      ctx.filter = "hue-rotate(-20deg) saturate(2.2)";
    } else if (isFrozen) {
      ctx.filter = "saturate(0.18) contrast(1.18) brightness(1.1)";
    }

    // Dynamic Skeletal Pose Kinematics
    const t = f.animTime;
    const isWalking = f.state === "walk";
    const isAir = y < GROUND_Y - 2;
    const isAttacking = f.state === "attack" || f.state === "barrage";
    const breath = Math.sin(t * 4.5) * 2.2;
    const walkCycle = Math.sin(t * 15);
    const lean = isWalking ? dir * 7 : isAttacking ? dir * 11 : f.blocking ? -dir * 4 : dir * 3;

    const hipX = 0;
    const hipY = -58 + (isWalking ? Math.abs(walkCycle) * -4 : breath * 0.4);
    const shoulderX = hipX + lean;
    const shoulderY = hipY - 46 + breath * 0.5;
    const headX = shoulderX + dir * 2;
    const headY = shoulderY - 20;

    // Leg Joint Coordinates (Rear & Front)
    let rKneeX = hipX - dir * 10;
    let rKneeY = -30;
    let rFootX = hipX - dir * 18;
    let rFootY = -5;
    let fKneeX = hipX + dir * 16;
    let fKneeY = -30;
    let fFootX = hipX + dir * 20;
    let fFootY = -5;

    if (isAir) {
      rKneeX = hipX - dir * 12;
      rKneeY = -34;
      rFootX = hipX - dir * 20;
      rFootY = -18;
      fKneeX = hipX + dir * 22;
      fKneeY = -44;
      fFootX = hipX + dir * 12;
      fFootY = -20;
    } else if (isWalking) {
      rKneeX = hipX - walkCycle * 16;
      rKneeY = -30 - Math.max(0, -walkCycle) * 7;
      rFootX = hipX - walkCycle * 24;
      rFootY = -5 - Math.max(0, -walkCycle) * 10;
      fKneeX = hipX + walkCycle * 16;
      fKneeY = -30 - Math.max(0, walkCycle) * 7;
      fFootX = hipX + walkCycle * 24;
      fFootY = -5 - Math.max(0, walkCycle) * 10;
    } else if (f.state === "attack" && f.attackType === "light" && f.comboStep === 2) {
      // High snap kick on 3rd light hit!
      fKneeX = hipX + dir * 28;
      fKneeY = hipY - 12;
      fFootX = hipX + dir * 56;
      fFootY = hipY - 26;
    }

    const pantsColor = f.cfg.id === "dio" ? "#1e1b2e" : f.cfg.bodyColor;
    const bootColor = "#0f172a";

    // Flowing Long Coat Tail / Cape (behind body)
    if (f.cfg.id === "jotaro" || f.cfg.id === "josuke" || f.cfg.id === "dio" || f.cfg.id === "joseph") {
      const sway = -f.vx * 0.045 + Math.sin(t * 7) * 5;
      ctx.fillStyle = f.cfg.bodyColor;
      ctx.strokeStyle = f.cfg.accentColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hipX - dir * 12, hipY - 8);
      ctx.quadraticCurveTo(hipX - dir * 32 + sway, hipY + 18, hipX - dir * 38 + sway * 1.4, -10);
      ctx.lineTo(hipX - dir * 6 + sway * 0.6, -14);
      ctx.lineTo(hipX + dir * 4, hipY + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Back Arm
    let bElbowX = shoulderX - dir * 14;
    let bElbowY = shoulderY + 18;
    let bHandX = shoulderX + dir * 4;
    let bHandY = shoulderY + 10;
    if (f.blocking) {
      bElbowX = shoulderX + dir * 12;
      bElbowY = shoulderY + 12;
      bHandX = shoulderX + dir * 20;
      bHandY = shoulderY - 12;
    } else if (isAttacking && f.comboStep === 1) {
      bElbowX = shoulderX + dir * 24;
      bElbowY = shoulderY + 2;
      bHandX = shoulderX + dir * 52;
      bHandY = shoulderY - 4;
    }
    const armSkin = f.cfg.id === "polnareff" ? f.cfg.skinColor : f.cfg.bodyColor;
    drawLimb(shoulderX - dir * 8, shoulderY + 2, bElbowX, bElbowY, 7.5, 6.2, armSkin);
    drawLimb(bElbowX, bElbowY, bHandX, bHandY, 6, 5.2, armSkin);

    // Rear Leg & Boot
    drawLimb(hipX - dir * 6, hipY, rKneeX, rKneeY, 9.5, 7.5, pantsColor);
    drawLimb(rKneeX, rKneeY, rFootX, rFootY, 7.2, 5.8, pantsColor);
    ctx.fillStyle = bootColor;
    ctx.beginPath();
    ctx.ellipse(rFootX + dir * 5, rFootY + 2, 11, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Front Leg & Boot
    drawLimb(hipX + dir * 6, hipY, fKneeX, fKneeY, 9.8, 7.6, pantsColor);
    drawLimb(fKneeX, fKneeY, fFootX, fFootY, 7.4, 5.8, pantsColor);
    ctx.fillStyle = bootColor;
    ctx.beginPath();
    ctx.ellipse(fFootX + dir * 5, fFootY + 2, 11.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted Muscular Torso with 3D Shading
    const torsoGrad = ctx.createLinearGradient(shoulderX - 18, shoulderY, shoulderX + 18, hipY);
    torsoGrad.addColorStop(0, f.cfg.bodyColor);
    torsoGrad.addColorStop(1, "#090612");
    ctx.fillStyle = torsoGrad;
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(shoulderX - 19, shoulderY - 4);
    ctx.lineTo(shoulderX + 19, shoulderY - 4);
    ctx.lineTo(hipX + 13, hipY + 4);
    ctx.lineTo(hipX - 13, hipY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Iconic Outfit Details (Chain, Tie, Heart Cutout, Collar)
    if (f.cfg.id === "jotaro") {
      // Gold chain across high collar
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(shoulderX + dir * 2, shoulderY + 2);
      ctx.quadraticCurveTo(shoulderX + dir * 10, shoulderY + 12, shoulderX + dir * 16, shoulderY + 4);
      ctx.stroke();
    } else if (f.cfg.id === "kira") {
      // White shirt V + emerald skull tie
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.moveTo(shoulderX - 6, shoulderY - 2);
      ctx.lineTo(shoulderX + 6, shoulderY - 2);
      ctx.lineTo(shoulderX + dir * 2, shoulderY + 18);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#22c55e";
      ctx.fillRect(shoulderX + dir * 1 - 2, shoulderY + 2, 4.5, 24);
    } else if (f.cfg.id === "giorno") {
      // Iconic heart chest cutout & gold trim
      ctx.fillStyle = f.cfg.skinColor;
      ctx.beginPath();
      ctx.arc(shoulderX + dir * 4, shoulderY + 12, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (f.cfg.id === "dio") {
      // Dark sculpted undershirt + green heart belt
      ctx.fillStyle = "#111827";
      ctx.fillRect(shoulderX - 7, shoulderY, 14, 34);
      ctx.fillStyle = "#22c55e";
      ctx.beginPath();
      ctx.arc(hipX + dir * 3, hipY - 2, 5.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (f.cfg.id === "josuke") {
      // Gold gakuran buttons & pink collar trim
      ctx.fillStyle = "#facc15";
      ctx.fillRect(shoulderX + dir * 4, shoulderY + 8, 3.5, 3.5);
      ctx.fillRect(shoulderX + dir * 4, shoulderY + 20, 3.5, 3.5);
      ctx.fillStyle = "#f472b6";
      ctx.fillRect(shoulderX - 10, shoulderY - 4, 20, 4);
    } else if (f.cfg.id === "polnareff") {
      // Silver heart earring + collar sheen
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.arc(headX - dir * 8, headY + 6, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (f.cfg.id === "diavolo") {
      // Crimson fishnet lattice pattern across chest
      ctx.strokeStyle = "rgba(236, 72, 153, 0.7)";
      ctx.lineWidth = 1.4;
      for (let i = -10; i <= 10; i += 7) {
        ctx.beginPath();
        ctx.moveTo(shoulderX + i, shoulderY);
        ctx.lineTo(hipX - i * 0.6, hipY);
        ctx.stroke();
      }
    } else if (f.cfg.id === "joseph") {
      // Crackling violet Hermit Purple vine wrapped around chest/arm + Hamon gold spark
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(shoulderX - 14, shoulderY + 6);
      ctx.quadraticCurveTo(shoulderX + dir * 8, shoulderY + 20, hipX + 12, hipY - 4);
      ctx.stroke();
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(shoulderX + dir * 10, shoulderY + 14, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Neck & Sculpted Anime Head/Jawline
    drawLimb(shoulderX, shoulderY - 2, headX, headY + 10, 6.5, 5.5, f.cfg.skinColor, "rgba(255,255,255,0.18)");
    const headGrad = ctx.createRadialGradient(headX + dir * 5, headY - 4, 3, headX, headY, 17);
    headGrad.addColorStop(0, f.cfg.skinColor);
    headGrad.addColorStop(1, "#a8775a");
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.ellipse(headX, headY, 13.5, 15.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(10, 6, 18, 0.7)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Sharp Anime Eyes, Brow & Determined Expression
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(headX + dir * 3, headY - 4, 7.5, 2.5);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(headX + dir * 4, headY - 1, 6, 3);
    ctx.fillStyle = f.cfg.standPrimary;
    ctx.fillRect(headX + dir * 6, headY - 1, 3, 3);

    // Character-Specific Detailed Hair / Cap with Moonlight Rim Sheen
    ctx.fillStyle = f.cfg.hairColor;
    if (f.cfg.id === "jotaro") {
      ctx.fillStyle = "#111827";
      ctx.beginPath();
      ctx.roundRect(headX - 15, headY - 20, 30, 14, 4);
      ctx.fill();
      ctx.fillRect(headX + (dir > 0 ? 3 : -25), headY - 10, 22, 5);
      // Torn back hair blending into cap + gold star emblem
      ctx.fillStyle = "#facc15";
      ctx.fillRect(headX + dir * 5 - 3, headY - 17, 6, 6);
    } else if (f.cfg.id === "josuke") {
      const pomp = ctx.createLinearGradient(headX - 16, headY - 26, headX + 18, headY - 10);
      pomp.addColorStop(0, "#1e1b4b");
      pomp.addColorStop(0.5, "#312e81");
      pomp.addColorStop(1, "#0f172a");
      ctx.fillStyle = pomp;
      ctx.beginPath();
      ctx.ellipse(headX + dir * 9, headY - 16, 23, 10, dir * -0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(196, 181, 253, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(headX + dir * 9, headY - 18, 13, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else if (f.cfg.id === "giorno") {
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#a16207";
      ctx.lineWidth = 1.4;
      for (const ox of [-8, 0, 8]) {
        ctx.beginPath();
        ctx.arc(headX + ox, headY - 14 - (ox === 0 ? 2 : 0), 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (f.cfg.id === "kira") {
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.ellipse(headX - dir * 2, headY - 13, 16, 8.5, -dir * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (f.cfg.id === "polnareff") {
      const hairGrad = ctx.createLinearGradient(headX - 13, headY - 46, headX + 13, headY - 10);
      hairGrad.addColorStop(0, "#f8fafc");
      hairGrad.addColorStop(1, "#94a3b8");
      ctx.fillStyle = hairGrad;
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.5;
      ctx.fillRect(headX - 12, headY - 44, 24, 34);
      ctx.strokeRect(headX - 12, headY - 44, 24, 34);
    } else if (f.cfg.id === "diavolo") {
      // Long spotted pink cascading hair!
      ctx.fillStyle = "#f472b6";
      ctx.beginPath();
      ctx.moveTo(headX - 14, headY - 14);
      ctx.quadraticCurveTo(headX - dir * 26, headY + 12, headX - dir * 20, shoulderY + 28);
      ctx.lineTo(headX - dir * 4, shoulderY + 18);
      ctx.lineTo(headX + 14, headY - 12);
      ctx.closePath();
      ctx.fill();
      // Signature dark leopard spots in hair
      ctx.fillStyle = "#1e1b4b";
      ctx.beginPath();
      ctx.arc(headX - dir * 12, headY - 2, 2.5, 0, Math.PI * 2);
      ctx.arc(headX - dir * 16, headY + 14, 2.5, 0, Math.PI * 2);
      ctx.arc(headX - dir * 11, headY + 26, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (f.cfg.id === "joseph") {
      // Iconic Part 3 Explorer Fedora + rugged silver beard!
      ctx.fillStyle = "#d6d3d1";
      ctx.beginPath();
      ctx.arc(headX + dir * 2, headY + 10, 9, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = "#b45309";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 1.6;
      ctx.fillRect(headX - 22, headY - 13, 44, 5);
      ctx.beginPath();
      ctx.roundRect(headX - 13, headY - 27, 26, 15, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#7c2d12";
      ctx.fillRect(headX - 13, headY - 16, 26, 3.5);
    } else {
      // DIO spiky anime mane
      ctx.fillStyle = "#fde047";
      ctx.strokeStyle = "#a16207";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(headX - 16, headY - 6);
      ctx.lineTo(headX - 14, headY - 26);
      ctx.lineTo(headX - 3, headY - 17);
      ctx.lineTo(headX + 5, headY - 28);
      ctx.lineTo(headX + 13, headY - 16);
      ctx.lineTo(headX + 18, headY - 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Front Lead Arm & Gloved Fist
    let fElbowX = shoulderX + dir * 12;
    let fElbowY = shoulderY + 18;
    let fHandX = shoulderX + dir * 26;
    let fHandY = shoulderY + 8;

    if (f.blocking) {
      fElbowX = shoulderX + dir * 16;
      fElbowY = shoulderY + 10;
      fHandX = shoulderX + dir * 24;
      fHandY = shoulderY - 15;
    } else if (f.state === "barrage") {
      const punchJit = Math.sin(t * 48) * 14;
      fElbowX = shoulderX + dir * (22 + punchJit * 0.4);
      fElbowY = shoulderY + 6;
      fHandX = shoulderX + dir * (48 + punchJit);
      fHandY = shoulderY + 2;
    } else if (f.state === "attack") {
      const p = Math.min(1, f.attackElapsed / Math.max(0.08, f.attackDuration * 0.45));
      const reach = f.attackType === "heavy" ? 56 : 44;
      fElbowX = shoulderX + dir * (16 + p * 16);
      fElbowY = shoulderY + 6;
      fHandX = shoulderX + dir * (20 + p * reach);
      fHandY = shoulderY + (f.attackType === "heavy" ? -6 : 2);
    }

    drawLimb(shoulderX + dir * 6, shoulderY + 3, fElbowX, fElbowY, 7.8, 6.5, armSkin);
    drawLimb(fElbowX, fElbowY, fHandX, fHandY, 6.2, 5.5, armSkin);

    // Sculpted Fist / Glove
    ctx.fillStyle = f.cfg.id === "dio" || f.cfg.id === "jotaro" ? "#1e1b4b" : f.cfg.skinColor;
    ctx.beginPath();
    ctx.arc(fHandX, fHandY, 6.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.7)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Motion-Blur Strike Arc on Heavy Attack
    if (f.state === "attack" && f.attackType === "heavy" && f.attackElapsed > 0.08 && f.attackElapsed < 0.28) {
      ctx.strokeStyle = f.cfg.standSecondary;
      ctx.lineWidth = 6;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(shoulderX + dir * 18, shoulderY + 4, 58, dir > 0 ? -1.0 : Math.PI - 0.8, dir > 0 ? 0.8 : Math.PI + 1.0);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Giorno Life Reflector Shield / Josuke Hair Rage Aura / Star Finger / Eye Laser / Vine Whip
    if (f.counterTimer > 0) {
      ctx.save();
      ctx.strokeStyle = "#4ade80";
      ctx.fillStyle = "rgba(250, 204, 21, 0.24)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, shoulderY + 12, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (f.epitaphTimer > 0) {
      ctx.save();
      ctx.strokeStyle = "#ef4444";
      ctx.fillStyle = "rgba(220, 38, 38, 0.25)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, shoulderY + 10, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (f.hairRage) {
      ctx.save();
      const rg = ctx.createRadialGradient(0, shoulderY + 8, 8, 0, shoulderY + 8, 62);
      rg.addColorStop(0, "rgba(244, 114, 182, 0.32)");
      rg.addColorStop(1, "rgba(244, 114, 182, 0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, shoulderY + 8, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (f.beamFx) {
      ctx.save();
      const bx1 = dir * 24;
      const by1 = f.beamFx.kind === "eyelaser" ? headY - 2 : shoulderY + 4;
      const bx2 = dir * f.beamFx.reach;
      ctx.lineCap = "round";
      if (f.beamFx.kind === "starfinger") {
        ctx.strokeStyle = "#a855f7";
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(bx1, by1); ctx.lineTo(bx2, by1); ctx.stroke();
        ctx.strokeStyle = "#e0f2fe";
        ctx.lineWidth = 5;
        ctx.stroke();
      } else if (f.beamFx.kind === "eyelaser") {
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 9;
        ctx.beginPath(); ctx.moveTo(bx1, by1); ctx.lineTo(bx2, by1 + 10); ctx.stroke();
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (f.beamFx.kind === "vine" || f.beamFx.kind === "hermit") {
        ctx.strokeStyle = f.beamFx.kind === "hermit" ? "#a855f7" : "#4ade80";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(bx1, by1);
        ctx.quadraticCurveTo(bx1 + dir * 120, by1 - 22, bx2, by1);
        ctx.stroke();
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Translucent Hexagonal Stand Guard Barrier
    if (f.blocking) {
      ctx.save();
      const gGrad = ctx.createRadialGradient(dir * 32, shoulderY + 4, 4, dir * 32, shoulderY + 4, 42);
      gGrad.addColorStop(0, "rgba(56, 189, 248, 0.35)");
      gGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = gGrad;
      ctx.beginPath();
      ctx.arc(dir * 32, shoulderY + 4, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#7dd3fc";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(dir * 26, shoulderY + 4, 38, dir > 0 ? -0.95 : Math.PI - 0.95, dir > 0 ? 0.95 : Math.PI + 0.95);
      ctx.stroke();
      ctx.restore();
    }

    // Frozen Time Stop Stacked Damage Counter
    if (isFrozen && f.frozenDamage > 0) {
      ctx.filter = "none";
      ctx.fillStyle = "#38bdf8";
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 4;
      ctx.font = "900 18px sans-serif";
      ctx.textAlign = "center";
      ctx.strokeText(`FROZEN +${f.frozenDamage}`, 0, -165);
      ctx.fillText(`FROZEN +${f.frozenDamage}`, 0, -165);
    }

    ctx.restore();
  }

  function drawSpecialsAndFX() {
    // Road Roller
    if (match.roadRoller) {
      const rr = match.roadRoller;
      ctx.save();
      ctx.translate(rr.x, rr.y);
      ctx.fillStyle = "#eab308";
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 4;
      ctx.fillRect(-95, -55, 190, 72);
      ctx.strokeRect(-95, -55, 190, 72);
      // Heavy Roller Drum
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.arc(-58, 22, 34, 0, Math.PI * 2);
      ctx.arc(58, 22, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#111827";
      ctx.font = "900 20px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("ROAD ROLLER", 0, -12);
      ctx.restore();
    }

    // Requiem Golden Beam
    if (match.requiemBeam) {
      const rb = match.requiemBeam;
      ctx.save();
      const grad = ctx.createLinearGradient(rb.x, GROUND_Y - 75, rb.targetX, GROUND_Y - 75);
      grad.addColorStop(0, "rgba(250, 204, 21, 0.95)");
      grad.addColorStop(1, "rgba(236, 72, 153, 0.9)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 34 + Math.sin(performance.now() * 0.05) * 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(rb.x, GROUND_Y - 75);
      ctx.lineTo(rb.targetX, GROUND_Y - 75);
      ctx.stroke();

      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.restore();
    }

    // Kira Bites The Dust Blast
    if (match.bitesBlast) {
      const bb = match.bitesBlast;
      ctx.save();
      const grad = ctx.createRadialGradient(bb.x, bb.y, 10, bb.x, bb.y, bb.radius);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      grad.addColorStop(0.45, "rgba(244, 114, 182, 0.78)");
      grad.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bb.x, bb.y, bb.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Polnareff Chariot Phantoms
    for (const cp of match.chariotPhantoms) {
      if (cp.delay > 0) continue;
      ctx.save();
      ctx.globalAlpha = Math.max(0.2, cp.life / 0.65);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(cp.x - cp.dir * 120, GROUND_Y - 78);
      ctx.lineTo(cp.x + cp.dir * 45, GROUND_Y - 78);
      ctx.stroke();

      // Ghostly Silver Chariot Silhouette
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.arc(cp.x, GROUND_Y - 96, 13, 0, Math.PI * 2);
      ctx.fillRect(cp.x - 14, GROUND_Y - 82, 28, 42);
      ctx.fill();
      ctx.restore();
    }

    // Projectiles
    for (const p of match.projectiles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      if (p.kind === "knife") {
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        const dir = p.vx >= 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(dir * 18, 0);
        ctx.lineTo(-dir * 12, -5);
        ctx.lineTo(-dir * 12, 5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (p.kind === "sha") {
        // Sheer Heart Attack Homing Tank!
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-20, -14, 40, 26, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(0, -4, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(-3, -6, 2, 2);
        ctx.fillRect(1, -6, 2, 2);
      } else if (p.kind === "bearing") {
        ctx.fillStyle = "#fde047";
        ctx.shadowColor = "#facc15";
        ctx.shadowBlur = perfMode ? 0 : 12;
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "rapier_shot") {
        const dir = p.vx >= 0 ? 1 : -1;
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-dir * 42, 0);
        ctx.lineTo(dir * 34, 0);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else if (p.kind === "bombcoin") {
        const pulse = 1 + Math.sin(performance.now() * 0.025) * 0.2;
        ctx.fillStyle = "#facc15";
        ctx.strokeStyle = "#ec4899";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 11 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (p.kind === "dream_balloon") {
        // Haunted Carnival Clown Balloon!
        ctx.fillStyle = p.color || "#e879f9";
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 18, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Creepy clown grin
        ctx.fillStyle = "#090414";
        ctx.beginPath();
        ctx.arc(-6, -5, 3, 0, Math.PI * 2);
        ctx.arc(6, -5, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#090414";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 3, 8, 0.15, Math.PI - 0.15);
        ctx.stroke();
        // Balloon string
        ctx.strokeStyle = "#facc15";
        ctx.beginPath();
        ctx.moveTo(0, 22);
        ctx.quadraticCurveTo(8, 34, -4, 46);
        ctx.stroke();
      } else if (p.kind === "dream_scythe") {
        // Spinning Nightmare Crescent Reaper Scythe!
        const spin = performance.now() * 0.028 * (p.vx >= 0 ? 1 : -1);
        ctx.rotate(spin);
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-22, 0);
        ctx.lineTo(22, 0);
        ctx.stroke();
        ctx.fillStyle = "#e879f9";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(10, 0, 26, -1.25, 1.15);
        ctx.arc(2, 0, 17, 1.15, -1.25, true);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (p.kind === "bubble") {
        ctx.fillStyle = "rgba(186, 230, 253, 0.35)";
        ctx.strokeStyle = "#f472b6";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (p.kind === "clacker") {
        const spin = performance.now() * 0.025;
        ctx.rotate(spin);
        ctx.strokeStyle = "#a855f7";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke();
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(-14, 0, 7, 0, Math.PI * 2);
        ctx.arc(14, 0, 7, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "blood" || p.kind === "hamon") {
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = perfMode ? 0 : 10;
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "rockpillar") {
        ctx.fillStyle = "#64748b";
        ctx.strokeStyle = "#f472b6";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-36, 0);
        ctx.lineTo(-22, -135);
        ctx.lineTo(0, -155);
        ctx.lineTo(24, -130);
        ctx.lineTo(36, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = perfMode ? 0 : 16;
        ctx.beginPath();
        ctx.arc(0, 0, p.kind === "diamond" ? 24 : 17, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Impact Shockwave Rings
    for (const sw of match.shockwaves) {
      ctx.save();
      const a = Math.max(0, sw.life / sw.maxLife);
      ctx.globalAlpha = a * 0.85;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 4 * a + 1;
      ctx.beginPath();
      ctx.ellipse(sw.x, sw.y, sw.radius, sw.radius * 0.65, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Realistic Particles (Soft Dust Clouds + Glowing Sparks)
    for (const pt of match.particles) {
      ctx.save();
      const a = Math.max(0, pt.life / pt.maxLife);
      ctx.globalAlpha = a;
      ctx.fillStyle = pt.color;
      if (pt.kind === "dust") {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.shadowColor = pt.color;
        ctx.shadowBlur = perfMode ? 0 : 8;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawTimeSkipGhost();

    // Floating Comic Words
    for (const ft of match.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.font = `italic 900 ${ft.size}px "Trebuchet MS", sans-serif`;
      ctx.textAlign = "center";
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#090414";
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    // Combo Counters
    for (const f of [match.p1, match.p2]) {
      if (f.comboCount >= 2 && f.comboDisplayTimer > 0) {
        ctx.save();
        const cx = f.side === 1 ? 110 : ARENA_W - 110;
        ctx.font = 'italic 900 32px "Trebuchet MS", sans-serif';
        ctx.textAlign = "center";
        ctx.lineWidth = 6;
        ctx.strokeStyle = "#000";
        const label = `${f.comboCount} HITS!`;
        ctx.strokeText(label, cx, 98);
        ctx.fillStyle = f.cfg.standPrimary;
        ctx.fillText(label, cx, 98);
        ctx.font = '900 13px sans-serif';
        ctx.fillStyle = "#facc15";
        const r2d = f.comboCount >= 10 ? "GOLDEN EXPERIENCE!!" : f.comboCount >= 7 ? "MENACING!!" : f.comboCount >= 4 ? "GURETO DAZE!!" : "STAND COMBO!";
        ctx.fillText(r2d, cx, 118);
        ctx.restore();
      }
    }
  }

  function drawFinisherCutsceneWorld() {
    const fin = match.finisher;
    if (!fin) return;
    const winner = fin.winnerSide === 1 ? match.p1 : match.p2;
    const loser = fin.winnerSide === 1 ? match.p2 : match.p1;
    const t = fin.elapsed;
    const p = Math.min(1, t / 1.4);
    const lx = loser.x;
    const ly = loser.y - 75;
    const c1 = fin.data.color1;
    const c2 = fin.data.color2;

    ctx.save();

    // Dramatic spotlight + manga speed lines radiating from loser (lighter tint in 3D so orbit shines!)
    ctx.fillStyle = `rgba(6, 2, 16, ${Math.min(use3D ? 0.22 : 0.62, t * 0.6)})`;
    ctx.fillRect(-100, -180, ARENA_W + 200, ARENA_H + 260);

    ctx.strokeStyle = c1;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 2;
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2 + t * 0.7;
      ctx.beginPath();
      ctx.moveTo(lx + Math.cos(a) * 95, ly + Math.sin(a) * 95);
      ctx.lineTo(lx + Math.cos(a) * 580, ly + Math.sin(a) * 580);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const style = fin.data.style;
    if (style === "timestop_shatter") {
      // Frozen clock shatter fracture web around loser
      ctx.strokeStyle = c2;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(lx, ly, 40 + p * 85, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + Math.cos(a) * (40 + p * 170), ly + Math.sin(a) * (40 + p * 170));
        ctx.stroke();
      }
    } else if (style === "road_roller_crush") {
      const rrY = p < 1 ? -140 + p * (GROUND_Y - 52 + 140) : GROUND_Y - 52;
      ctx.translate(lx, rrY);
      ctx.fillStyle = c1;
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 5;
      ctx.fillRect(-115, -62, 230, 82);
      ctx.strokeRect(-115, -62, 230, 82);
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.arc(-68, 24, 38, 0, Math.PI * 2);
      ctx.arc(68, 24, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#090414";
      ctx.font = "900 22px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("ROAD ROLLER!!", 0, -14);
    } else if (style === "angelo_rock_fuse") {
      // Rising jagged stone monolith encasing loser
      const h = p * 165;
      ctx.fillStyle = "#475569";
      ctx.strokeStyle = c1;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(lx - 58, GROUND_Y);
      ctx.lineTo(lx - 42, GROUND_Y - h);
      ctx.lineTo(lx, GROUND_Y - h - 28);
      ctx.lineTo(lx + 44, GROUND_Y - h + 6);
      ctx.lineTo(lx + 58, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === "infinite_death_loop") {
      // Concentric golden Requiem rings + echoing phantom afterimages
      for (let i = 1; i <= 5; i++) {
        ctx.strokeStyle = i % 2 === 0 ? c1 : c2;
        ctx.globalAlpha = 0.75 - i * 0.12;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(lx - winner.facing * i * 26 * p, ly, 26 + i * 20, 66 + i * 16, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (style === "coin_vaporize") {
      // Glowing Killer Queen detonation sphere & skull pulse
      const rad = p < 1 ? 25 + p * 115 : 140 + (t - 1.4) * 260;
      const g = ctx.createRadialGradient(lx, ly, 8, lx, ly, rad);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.4, c1);
      g.addColorStop(0.75, c2);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lx, ly, rad, 0, Math.PI * 2);
      ctx.fill();
    } else if (style === "chariot_x_slash") {
      // Screen-wide gleaming multi-angle silver rapier cross-slashes!
      ctx.lineCap = "round";
      for (let i = 0; i < 6; i++) {
        const ang = -0.8 + i * 0.55;
        const len = 80 + p * 260;
        ctx.strokeStyle = i % 2 === 0 ? "#ffffff" : c1;
        ctx.lineWidth = 7 - i * 0.6;
        ctx.beginPath();
        ctx.moveTo(lx - Math.cos(ang) * len, ly - Math.sin(ang) * len);
        ctx.lineTo(lx + Math.cos(ang) * len, ly + Math.sin(ang) * len);
        ctx.stroke();
      }
    } else if (style === "knife_clock_cage") {
      // 12 suspended blades surrounding loser then converging!
      const rad = p < 0.9 ? 175 - p * 40 : Math.max(8, 140 - (t - 1.25) * 620);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + t * 0.8;
        const bx = lx + Math.cos(a) * rad;
        const by = ly + Math.sin(a) * rad;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(a + Math.PI);
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = c1;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(18, 0);
        ctx.lineTo(-14, -5);
        ctx.lineTo(-14, 5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    } else if (style === "diamond_barrier_slam") {
      // Twin shimmering crystal walls crushing inward
      const gap = Math.max(12, 190 * (1 - p));
      ctx.fillStyle = c1;
      ctx.strokeStyle = c2;
      ctx.lineWidth = 4;
      ctx.globalAlpha = 0.82;
      ctx.fillRect(lx - gap - 44, GROUND_Y - 190, 44, 190);
      ctx.strokeRect(lx - gap - 44, GROUND_Y - 190, 44, 190);
      ctx.fillRect(lx + gap, GROUND_Y - 190, 44, 190);
      ctx.strokeRect(lx + gap, GROUND_Y - 190, 44, 190);
    } else if (style === "crimson_erase") {
      // King Crimson Shattered Crimson Reality Geometric Panels + Donut Impact!
      ctx.strokeStyle = c1;
      ctx.lineWidth = 3.5;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + p * 0.4;
        const r = 35 + p * 185;
        ctx.fillStyle = i % 2 === 0 ? "rgba(220, 38, 38, 0.22)" : "rgba(248, 250, 252, 0.12)";
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + Math.cos(a) * r, ly + Math.sin(a) * r);
        ctx.lineTo(lx + Math.cos(a + 0.5) * r * 1.15, ly + Math.sin(a + 0.5) * r * 1.15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(lx, ly, 16 + p * 26, 0, Math.PI * 2);
      ctx.fill();
    } else if (style === "hamon_vine_storm") {
      // Hermit Purple Violet Vine Cage + Golden Hamon Lightning Pillar!
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 5;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.ellipse(lx, ly, 45 + (i % 2) * 18, 20 + i * 11, (i - 2.5) * 0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
      const beamW = 24 + p * 110;
      const hg = ctx.createLinearGradient(lx - beamW, 0, lx + beamW, 0);
      hg.addColorStop(0, "rgba(250,204,21,0)");
      hg.addColorStop(0.5, "#fef08a");
      hg.addColorStop(1, "rgba(250,204,21,0)");
      ctx.fillStyle = hg;
      ctx.fillRect(lx - beamW, -180, beamW * 2, GROUND_Y + 210);
    } else if (style === "hellfire_ankh") {
      // Avdol's Colossal Blazing Hellfire Ankh Inferno Pillar!
      const beamW = 42 + p * 145;
      const fg = ctx.createLinearGradient(lx - beamW, 0, lx + beamW, 0);
      fg.addColorStop(0, "rgba(249,115,22,0)");
      fg.addColorStop(0.25, "#dc2626");
      fg.addColorStop(0.5, "#fef08a");
      fg.addColorStop(0.75, "#f97316");
      fg.addColorStop(1, "rgba(249,115,22,0)");
      ctx.fillStyle = fg;
      ctx.fillRect(lx - beamW, -180, beamW * 2, GROUND_Y + 210);
      // Glowing Ankh Cross Overlay
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(lx, ly - 48, 28, 0, Math.PI * 2);
      ctx.moveTo(lx, ly - 20); ctx.lineTo(lx, ly + 65);
      ctx.moveTo(lx - 42, ly + 8); ctx.lineTo(lx + 42, ly + 8);
      ctx.stroke();
    } else if (style === "emerald_web_storm") {
      // Kakyoin's 20-Meter Radius Emerald Web & Converging Emerald Shards!
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 3;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(lx + Math.cos(a) * 320, ly + Math.sin(a) * 260);
        ctx.lineTo(lx + Math.cos(a + 2.1) * 320, ly + Math.sin(a + 2.1) * 260);
        ctx.stroke();
      }
      const rad = Math.max(12, 220 * (1 - p));
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + t * 1.4;
        ctx.fillStyle = i % 2 === 0 ? "#4ade80" : "#fef08a";
        ctx.beginPath();
        ctx.arc(lx + Math.cos(a) * rad, ly + Math.sin(a) * rad, 11, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (style === "glacier_shatter") {
      // Pet Shop Horus Jagged Glacial Ice Prison!
      ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 4;
      const gh = p * 195;
      ctx.beginPath();
      ctx.moveTo(lx - 72, GROUND_Y);
      ctx.lineTo(lx - 45, GROUND_Y - gh);
      ctx.lineTo(lx, GROUND_Y - gh - 45);
      ctx.lineTo(lx + 48, GROUND_Y - gh + 10);
      ctx.lineTo(lx + 72, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === "magnetic_crush") {
      // Mariah Bastet Twin Electrified Steel Girders Slamming Inward!
      const gap = Math.max(10, 210 * (1 - p));
      ctx.fillStyle = "#475569";
      ctx.strokeStyle = "#ec4899";
      ctx.lineWidth = 4;
      ctx.fillRect(lx - gap - 62, GROUND_Y - 175, 62, 175);
      ctx.strokeRect(lx - gap - 62, GROUND_Y - 175, 62, 175);
      ctx.fillRect(lx + gap, GROUND_Y - 175, 62, 175);
      ctx.strokeRect(lx + gap, GROUND_Y - 175, 62, 175);
    } else if (style === "solar_supernova") {
      // Arabia Fats THE SUN Blinding Solar Supernova Sphere!
      const sr = 35 + p * 185;
      const sg = ctx.createRadialGradient(lx, ly - 35, 12, lx, ly - 35, sr);
      sg.addColorStop(0, "#ffffff");
      sg.addColorStop(0.45, "#fef08a");
      sg.addColorStop(0.8, "#f97316");
      sg.addColorStop(1, "rgba(249,115,22,0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(lx, ly - 35, sr, 0, Math.PI * 2);
      ctx.fill();
    } else if (style === "universe_reset") {
      // Pucci Made in Heaven Blinding Golden Cosmic Singularity & Accelerating Time Rings!
      const rad = 28 + p * 185;
      const ug = ctx.createRadialGradient(lx, ly, 10, lx, ly, rad);
      ug.addColorStop(0, "#ffffff");
      ug.addColorStop(0.45, c1);
      ug.addColorStop(0.85, c2);
      ug.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = ug;
      ctx.beginPath();
      ctx.arc(lx, ly, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(lx, ly, 60 + i * 42, 24 + i * 16, t * (3.5 + i), 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (style === "string_cage_ora") {
      // Jolyne Stone Free Glowing Cyan String Web Cage + Rapid ORA Fists!
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 3.5;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + t * 0.6;
        ctx.beginPath();
        ctx.moveTo(lx + Math.cos(a) * 260, ly + Math.sin(a) * 190);
        ctx.lineTo(lx - Math.cos(a + 0.8) * 260, ly - Math.sin(a + 0.8) * 190);
        ctx.stroke();
      }
      for (let i = 0; i < 12; i++) {
        const fx = lx + Math.cos(i * 1.9 + t * 20) * 62;
        const fy = ly + Math.sin(i * 2.1 + t * 18) * 48;
        ctx.fillStyle = i % 2 === 0 ? "#22d3ee" : "#4ade80";
        ctx.beginPath();
        ctx.arc(fx, fy, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (style === "requiem_gold_nova") {
      // Descending divine pillar of golden light from the heavens!
      const beamW = 35 + p * 145;
      const g = ctx.createLinearGradient(lx - beamW, 0, lx + beamW, 0);
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(0.25, c1);
      g.addColorStop(0.5, "#ffffff");
      g.addColorStop(0.75, c2);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(lx - beamW, -180, beamW * 2, GROUND_Y + 210);
    } else {
      // barrage_sky_launch: 14 ultra-rapid Stand ghost fists
      for (let i = 0; i < 14; i++) {
        const fx = lx + Math.cos(i * 1.7 + t * 18) * 58;
        const fy = ly + Math.sin(i * 2.3 + t * 15) * 48;
        ctx.fillStyle = i % 2 === 0 ? c1 : c2;
        ctx.beginPath();
        ctx.arc(fx, fy, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function drawOverlayOnlyFX() {
    // Stage Hazard Visual Warnings (Mansion Pillar Target & Prison Searchlight Beam!)
    if (match.hazard) {
      ctx.save();
      if (match.hazard.kind === "pillar" && match.hazard.phase === "warn") {
        const pulse = 0.45 + Math.sin(performance.now() * 0.03) * 0.35;
        ctx.fillStyle = `rgba(239, 68, 68, ${pulse * 0.35})`;
        ctx.fillRect(match.hazard.x - 52, 0, 104, GROUND_Y);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 3;
        ctx.strokeRect(match.hazard.x - 52, GROUND_Y - 14, 104, 18);
      } else if (match.hazard.kind === "spotlight") {
        const sx = match.hazard.x;
        const lg = ctx.createLinearGradient(sx, 0, sx, GROUND_Y);
        lg.addColorStop(0, "rgba(250, 204, 21, 0.08)");
        lg.addColorStop(1, "rgba(34, 211, 238, 0.28)");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.moveTo(sx - 24, 0);
        ctx.lineTo(sx + 24, 0);
        ctx.lineTo(sx + 74, GROUND_Y);
        ctx.lineTo(sx - 74, GROUND_Y);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Sharp Anime Slash Arcs & Hit Starbursts over the 3D Arena!
    for (const sa of match.slashArcs || []) {
      ctx.save();
      const a = Math.max(0, sa.life / sa.maxLife);
      ctx.globalAlpha = a;
      ctx.translate(sa.x, sa.y);
      ctx.rotate(sa.angle);
      ctx.strokeStyle = sa.color;
      ctx.lineWidth = 7 * a + 1.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, sa.radius * (1.2 - a * 0.35), -1.1, 1.1);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.5 * a;
      ctx.stroke();
      ctx.restore();
    }

    // Crisp manga sparks, shockwaves, floating battle cries & combo counters over the 3D WebGL world!
    drawTimeSkipGhost();
    for (const sw of match.shockwaves) {
      ctx.save();
      const a = Math.max(0, sw.life / sw.maxLife);
      ctx.globalAlpha = a * 0.85;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 4 * a + 1;
      ctx.beginPath();
      ctx.ellipse(sw.x, sw.y, sw.radius, sw.radius * 0.65, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const pt of match.particles) {
      ctx.save();
      const a = Math.max(0, pt.life / pt.maxLife);
      ctx.globalAlpha = a * (pt.kind === "dust" ? 0.55 : 0.9);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const ft of match.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.font = `italic 900 ${ft.size}px "Trebuchet MS", sans-serif`;
      ctx.textAlign = "center";
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#090414";
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    for (const f of [match.p1, match.p2]) {
      if (f.comboCount >= 2 && f.comboDisplayTimer > 0) {
        ctx.save();
        const cx = f.side === 1 ? 110 : ARENA_W - 110;
        ctx.font = 'italic 900 32px "Trebuchet MS", sans-serif';
        ctx.textAlign = "center";
        ctx.lineWidth = 6;
        ctx.strokeStyle = "#000";
        const label = `${f.comboCount} HITS!`;
        ctx.strokeText(label, cx, 98);
        ctx.fillStyle = f.cfg.standPrimary;
        ctx.fillText(label, cx, 98);
        ctx.font = "900 13px sans-serif";
        ctx.fillStyle = "#facc15";
        const r3d =
          f.comboCount >= 14
            ? "SS · BIZARRE GOD!!"
            : f.comboCount >= 10
            ? "S · GOLDEN EXPERIENCE!!"
            : f.comboCount >= 7
            ? "A · STAR PLATINUM!!"
            : f.comboCount >= 4
            ? "B · GURETO DAZE!!"
            : "C · STAND COMBO!";
        ctx.fillText(r3d, cx, 118);
        ctx.restore();
      }
    }
  }

  function drawDreamDomainWorld() {
    const now = performance.now();

    // GOLD EXPERIENCE REQUIEM: Iconic "WHA— WHA— WHA—" Infinite Rewind Ghost Clones (BOTH 3D & 2D!)
    if (match.gerRewind) {
      const gr = match.gerRewind;
      const spEntry = window.JoJoSprites ? window.JoJoSprites.get(gr.charId) : null;
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const gx = gr.startX + (gr.endX - gr.startX) * t;
        const gy = gr.y - Math.sin(t * Math.PI) * 12;
        const alpha = 0.18 + (i === gr.stepShown ? 0.55 : t * 0.25);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(gx, gy);
        ctx.scale(gr.facing || 1, 1);
        if (spEntry && spEntry.ready && spEntry.canvas) {
          const th = 165;
          const tw = th * (spEntry.width / Math.max(1, spEntry.height));
          ctx.filter = i % 2 === 0 ? "hue-rotate(30deg) brightness(1.35) saturate(1.8)" : "hue-rotate(-30deg) brightness(1.2)";
          ctx.drawImage(spEntry.canvas, -tw * 0.5, -th, tw, th);
        } else {
          ctx.fillStyle = i % 2 === 0 ? "#facc15" : "#fb7185";
          ctx.fillRect(-26, -150, 52, 150);
        }
        ctx.restore();
      }
      ctx.restore();
    }

    // GOLD EXPERIENCE REQUIEM: Compressed Golden Pebble Laser + Rose-Gold Shock Rings (Works in 3D too!)
    if (match.requiemBeam && match.requiemBeam.isGER) {
      const rb = match.requiemBeam;
      ctx.save();
      const grad = ctx.createLinearGradient(rb.x, GROUND_Y - 82, rb.targetX, GROUND_Y - 82);
      grad.addColorStop(0, "rgba(250, 204, 21, 0.98)");
      grad.addColorStop(0.5, "rgba(251, 113, 133, 0.92)");
      grad.addColorStop(1, "rgba(74, 222, 128, 0.9)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 38 + Math.sin(now * 0.06) * 9;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(rb.x, GROUND_Y - 82);
      ctx.lineTo(rb.targetX, GROUND_Y - 82);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 11;
      ctx.stroke();
      // Concentric Golden Requiem Rings along the beam!
      for (let i = 1; i <= 4; i++) {
        const rx = rb.x + ((rb.targetX - rb.x) * i) / 5;
        ctx.strokeStyle = i % 2 === 0 ? "#facc15" : "#fb7185";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(rx, GROUND_Y - 82, 14, 48 + Math.sin(now * 0.03 + i) * 8, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Swirling Nightmare Mist along the arena floor during Death 13's Domain
    if (match.dreamDomain && match.dreamDomain.timer > 0) {
      ctx.save();
      const mistGrad = ctx.createLinearGradient(0, GROUND_Y - 95, 0, GROUND_Y + 25);
      mistGrad.addColorStop(0, "rgba(88, 28, 135, 0)");
      mistGrad.addColorStop(0.55, "rgba(168, 85, 247, 0.24)");
      mistGrad.addColorStop(1, "rgba(232, 121, 249, 0.42)");
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, GROUND_Y - 95, ARENA_W, 120);

      for (let i = 0; i < 6; i++) {
        const px = ((i * 220 + now * 0.055 * (i % 2 ? 1 : -1)) % ARENA_W + ARENA_W) % ARENA_W;
        const py = GROUND_Y - 12 - (i % 3) * 14;
        ctx.fillStyle = "rgba(192, 132, 252, 0.18)";
        ctx.beginPath();
        ctx.ellipse(px, py, 95, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // In 3D mode, also render Death 13's Clown Balloons & Spinning Scythes crisply on the 2D overlay!
      if (use3D && renderer3d && renderer3d.enabled) {
        for (const p of match.projectiles) {
          if (p.kind !== "dream_balloon" && p.kind !== "dream_scythe") continue;
          ctx.save();
          ctx.translate(p.x, p.y);
          if (p.kind === "dream_balloon") {
            ctx.fillStyle = p.color || "#e879f9";
            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.ellipse(0, 0, 18, 22, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#090414";
            ctx.beginPath();
            ctx.arc(-6, -5, 3, 0, Math.PI * 2);
            ctx.arc(6, -5, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#090414";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 3, 8, 0.15, Math.PI - 0.15);
            ctx.stroke();
          } else {
            ctx.rotate(now * 0.03 * (p.vx >= 0 ? 1 : -1));
            ctx.fillStyle = "#e879f9";
            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(8, 0, 26, -1.25, 1.15);
            ctx.arc(0, 0, 17, 1.15, -1.25, true);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
          ctx.restore();
        }
      }
      ctx.restore();
    }

    // Colossal Sky Guillotine Reaper Scythe Execution ([4] inside Dream Domain)!
    if (match.dreamGuillotine) {
      const dg = match.dreamGuillotine;
      const prog = 1 - Math.max(0, dg.timer / dg.maxTimer);
      ctx.save();
      // Nightmare Circus Spotlight locking onto target
      const spGrad = ctx.createLinearGradient(dg.x, 0, dg.x, GROUND_Y);
      spGrad.addColorStop(0, "rgba(250, 204, 21, 0.08)");
      spGrad.addColorStop(1, "rgba(232, 121, 249, 0.44)");
      ctx.fillStyle = spGrad;
      ctx.beginPath();
      ctx.moveTo(dg.x - 28, 0);
      ctx.lineTo(dg.x + 28, 0);
      ctx.lineTo(dg.x + 108, GROUND_Y);
      ctx.lineTo(dg.x - 108, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      // Giant Phantom Reaper Scythe dropping & cleaving downward!
      const dropY = prog < 0.58 ? -120 + (prog / 0.58) * (GROUND_Y + 40) : GROUND_Y - 80;
      const rot = prog < 0.58 ? -0.9 + (prog / 0.58) * 1.45 : 0.55;
      ctx.translate(dg.x, dropY);
      ctx.rotate(rot);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(0, -190);
      ctx.lineTo(0, 85);
      ctx.stroke();
      ctx.fillStyle = "#e879f9";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -90);
      ctx.quadraticCurveTo(155, -135, 165, 25);
      ctx.quadraticCurveTo(95, -55, 0, -45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawDreamDomainScreenOverlay(cw, ch) {
    if (!match.dreamDomain || match.dreamDomain.timer <= 0) return;
    const dd = match.dreamDomain;
    const now = performance.now();
    ctx.save();

    // 1. Subtle Floating "LALI-HO!!" / "ラリホー" Nightmare Glyphs (so the Dream World Carnival stage shines cleanly!)
    ctx.font = 'italic 900 18px "Trebuchet MS", sans-serif';
    ctx.fillStyle = "rgba(250, 204, 21, 0.34)";
    ctx.strokeStyle = "rgba(30, 6, 55, 0.55)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const lx = ((i * 0.27 * cw + now * 0.032) % (cw + 120)) - 60;
      const ly = ch * (0.22 + (i % 2) * 0.14) + Math.sin(now * 0.004 + i) * 12;
      const txt = i % 2 === 0 ? "LALI-HO!!" : "ラリホー";
      ctx.strokeText(txt, lx, ly);
      ctx.fillText(txt, lx, ly);
    }

    // 2. Active Dream World Timer Banner at top center (below HUD timer)
    const pct = Math.max(0, Math.min(1, dd.timer / dd.maxTimer));
    const bw = Math.min(265, cw * 0.38);
    const bx = (cw - bw) * 0.5;
    const by = 64;
    ctx.fillStyle = "rgba(15, 5, 34, 0.82)";
    ctx.strokeStyle = "#e879f9";
    ctx.lineWidth = 2;
    ctx.fillRect(bx, by, bw, 18);
    ctx.strokeRect(bx, by, bw, 18);
    const bg = ctx.createLinearGradient(bx, by, bx + bw, by);
    bg.addColorStop(0, "#a855f7");
    bg.addColorStop(1, "#facc15");
    ctx.fillStyle = bg;
    ctx.fillRect(bx + 2, by + 2, (bw - 4) * pct, 14);
    ctx.fillStyle = "#ffffff";
    ctx.font = '900 10px "Trebuchet MS", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(`🤡 DREAM WORLD · ${dd.timer.toFixed(1)}s · STAND SEALED`, cw * 0.5, by + 13);

    ctx.restore();
  }

  // Erased-position afterimage: the frames Diavolo skipped echo where he stood.
  function drawTimeSkipGhost() {
    if (!match || (match.timeSkipTimer || 0) <= 0) return;
    const a = Math.min(1, match.timeSkipTimer / (match.timeSkipMax || 0.55));
    const flick = 0.55 + 0.45 * Math.sin(performance.now() * 0.09);
    ctx.save();
    ctx.globalAlpha = 0.32 * a * flick;
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.ellipse(match.timeSkipX, match.timeSkipY - 62, 30, 62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.55 * a * flick;
    ctx.strokeStyle = "#fecaca";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(match.timeSkipX, match.timeSkipY - 118);
    ctx.lineTo(match.timeSkipX + 24, match.timeSkipY - 62);
    ctx.lineTo(match.timeSkipX, match.timeSkipY - 6);
    ctx.lineTo(match.timeSkipX - 24, match.timeSkipY - 62);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  function drawAnimeScreenFX(cw, ch) {
    const now = performance.now();
    ctx.save();
    // KING CRIMSON TIME ERASE: crimson torn-frame bands + letterbox tears.
    // Colour saturates and rips here - this is never the Time Stop grey.
    if ((match.timeSkipTimer || 0) > 0) {
      const ska = Math.min(1, match.timeSkipTimer / (match.timeSkipMax || 0.55));
      for (let i = 0; i < 5; i++) {
        const by = (((i * 37 + Math.floor(now / 60) * 13) % 100) / 100) * ch;
        const bh = 6 + ((i * 29) % 22);
        const bdx = (i % 2 === 0 ? -1 : 1) * (3 + ((i * 7) % 18)) * ska;
        ctx.save();
        ctx.globalAlpha = 0.32 * ska;
        ctx.fillStyle = i % 2 ? "#dc2626" : "#7f1d1d";
        ctx.fillRect(bdx, by, cw, bh);
        ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha = 0.5 * ska;
      ctx.fillStyle = "#450a0a";
      ctx.fillRect(0, 0, cw, 10 + 14 * ska);
      ctx.fillRect(0, ch - (10 + 14 * ska), cw, 10 + 14 * ska);
      ctx.restore();
    }



    // 1. TIME STOP EXPANDING NEGATIVE WAVE + GOLDEN ROMAN CLOCK DIAL!
    if (match.timeStopTimer > 0) {
      const r = Math.min(cw, ch) * (0.28 + Math.min(1.2, match.timeStopRing || 0) * 0.65);
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cw * 0.5, ch * 0.5, r, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating translucent golden Roman Clock overlay
      ctx.translate(cw * 0.5, ch * 0.48);
      ctx.globalAlpha = 0.18;
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 3;
      const cr = Math.min(cw, ch) * 0.34;
      ctx.beginPath();
      ctx.arc(0, 0, cr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(now * 0.0004);
      ctx.font = '900 16px "Georgia", serif';
      ctx.fillStyle = "#fef08a";
      ctx.textAlign = "center";
      const numerals = ["XII", "III", "VI", "IX"];
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 - Math.PI / 2;
        ctx.fillText(numerals[i], Math.cos(a) * (cr - 18), Math.sin(a) * (cr - 18) + 6);
      }
      ctx.restore();
    }

    // 2. PUCCI MADE IN HEAVEN LIGHT-SPEED HORIZONTAL STREAKS!
    if ((match.heavenAccel || 0) > 0) {
      ctx.save();
      ctx.strokeStyle = "rgba(254, 240, 138, 0.32)";
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 14; i++) {
        const y = ((i * 53 + now * 0.12) % ch);
        const x = ((i * 197 + now * 1.4) % (cw + 260)) - 130;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 150, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. POLNAREFF CHARIOT REQUIEM GOLDEN SOLAR ECLIPSE HALO!
    if ((match.requiemEclipse || 0) > 0) {
      ctx.save();
      const ex = cw * 0.5;
      const ey = ch * 0.24;
      const er = Math.min(cw, ch) * 0.13;
      const halo = ctx.createRadialGradient(ex, ey, er * 0.85, ex, ey, er * 2.4);
      halo.addColorStop(0, "rgba(250, 204, 21, 0.52)");
      halo.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(ex, ey, er * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(10, 4, 20, 0.72)";
      ctx.beginPath();
      ctx.arc(ex, ey, er * 0.88, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. KARS ULTIMATE LIFEFORM RADIANT GOLDEN SUNBEAMS & GIORNO GER GOLDEN REWIND HALO!
    const gerActive = (match.p1?.gerTimer || 0) > 0 || (match.p2?.gerTimer || 0) > 0 || Boolean(match.gerRewind);
    if (gerActive) {
      ctx.save();
      const gWash = ctx.createRadialGradient(cw * 0.5, ch * 0.45, cw * 0.1, cw * 0.5, ch * 0.5, cw * 0.65);
      gWash.addColorStop(0, "rgba(250, 204, 21, 0.06)");
      gWash.addColorStop(1, "rgba(190, 24, 93, 0.24)");
      ctx.fillStyle = gWash;
      ctx.fillRect(0, 0, cw, ch);
      if (match.gerRewind) {
        // Golden concentric time-rewind rings rippling inward!
        ctx.strokeStyle = "rgba(250, 204, 21, 0.35)";
        ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) {
          const rr = (((1 - ((now * 0.0012 + i * 0.33) % 1)) * Math.min(cw, ch)) * 0.65);
          ctx.beginPath();
          ctx.arc(cw * 0.5, ch * 0.5, rr, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    if ((match.p1?.karsUltTimer || 0) > 0 || (match.p2?.karsUltTimer || 0) > 0) {
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = "#fef08a";
      for (let i = 0; i < 4; i++) {
        const bx = cw * (0.15 + i * 0.24);
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + 65, 0);
        ctx.lineTo(bx - 45, ch);
        ctx.lineTo(bx - 110, ch);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. ANIME RADIAL MANGA ACTION SPEEDLINES (During Barrages, Ultimates & Impact Frames!)
    const activeAction =
      match.p1?.state === "barrage" ||
      match.p2?.state === "barrage" ||
      match.p1?.state === "ult" ||
      match.p2?.state === "ult" ||
      (match.mangaFlash || 0) > 0;
    if (activeAction) {
      ctx.save();
      ctx.translate(cw * 0.5, ch * 0.5);
      const count = 28;
      const outerR = Math.hypot(cw, ch) * 0.62;
      const innerR = Math.min(cw, ch) * 0.34;
      ctx.strokeStyle = (match.mangaFlash || 0) > 0 ? "rgba(250, 204, 21, 0.55)" : "rgba(255, 255, 255, 0.18)";
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + (now * 0.006 * (i % 2 ? 1 : -1));
        ctx.lineWidth = (i % 3 === 0 ? 3.5 : 1.5);
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
        ctx.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. HIGH-CONTRAST MANGA IMPACT FLASH FRAME (Guard Break / Parry / Clash / Counter / KO!)
    if ((match.mangaFlash || 0) > 0) {
      const a = Math.min(0.45, match.mangaFlash * 2.5);
      ctx.fillStyle = match.mangaFlash > 0.1 ? `rgba(255, 255, 255, ${a})` : `rgba(10, 4, 24, ${a * 0.7})`;
      ctx.fillRect(0, 0, cw, ch);
    }

    ctx.restore();
  }

  function render() {
    if (!match) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const tsGreyNow = match.timeStopTimer > 0;
    if (render._tsGrey !== tsGreyNow) {
      render._tsGrey = tsGreyNow;
      battleScreen.classList.toggle("time-stop-grey", tsGreyNow);
    }
    const kcSkipNow = (match.timeSkipTimer || 0) > 0;
    if (render._kcSkip !== kcSkipNow) {
      render._kcSkip = kcSkipNow;
      battleScreen.classList.toggle("time-skip-crimson", kcSkipNow);
    }

    if (use3D && renderer3d && renderer3d.enabled) {
      threeCanvas.style.display = "block";
      renderer3d.render(match);
      ctx.clearRect(0, 0, cw, ch);
    } else {
      if (threeCanvas) threeCanvas.style.display = "none";
      ctx.fillStyle = "#080412";
      ctx.fillRect(0, 0, cw, ch);
    }

    ctx.save();

    // Smart Fighting-Game Camera projection for 2D mode & transparent 2D comic overlay
    const span = match.p1 && match.p2 ? Math.abs(match.p1.x - match.p2.x) : 420;
    const neededW = match.phase === "finisher" ? 390 : Math.max(460, Math.min(ARENA_W, span + 260));
    const maxScaleForHeight = (ch / ARENA_H) * (match.phase === "finisher" ? 1.24 : 1.12);
    const idealScale = Math.min(maxScaleForHeight, cw / neededW);
    const minScale = Math.min(cw / ARENA_W, ch / ARENA_H);
    const targetScale = Math.max(minScale, idealScale);

    match.renderScale = match.renderScale
      ? match.renderScale + (targetScale - match.renderScale) * 0.12
      : targetScale;
    const scale = match.renderScale;

    const visibleWorldW = cw / scale;
    const minCamX = Math.min(ARENA_W * 0.5, visibleWorldW * 0.5);
    const maxCamX = Math.max(ARENA_W * 0.5, ARENA_W - visibleWorldW * 0.5);
    const clampedCamX = Math.max(minCamX, Math.min(maxCamX, match.camX || ARENA_W * 0.5));

    const offsetX = cw * 0.5 - clampedCamX * scale;
    const offsetY = ch - ARENA_H * scale;

    const sx = match.shake > 0 ? (Math.random() - 0.5) * match.shake * 2 : 0;
    const sy = match.shake > 0 ? (Math.random() - 0.5) * match.shake * 2 : 0;

    ctx.translate(offsetX + sx * scale, offsetY + sy * scale);
    ctx.scale(scale, scale);

    if (use3D && renderer3d && renderer3d.enabled) {
      if (match.phase === "finisher") drawFinisherCutsceneWorld();
      drawDreamDomainWorld();
      drawOverlayOnlyFX();
    } else {
      drawStage();
      if (match.phase === "finisher") drawFinisherCutsceneWorld();
      drawFighter(match.p1);
      drawFighter(match.p2);
      drawDreamDomainWorld();
      drawSpecialsAndFX();
    }

    ctx.restore();

    drawDreamDomainScreenOverlay(cw, ch);
    drawAnimeScreenFX(cw, ch);

    // Cinematic black letterbox bars during Dramatic Finisher!
    if (match.phase === "finisher") {
      const barH = Math.round(ch * 0.11);
      ctx.fillStyle = "#04020a";
      ctx.fillRect(0, 0, cw, barH);
      ctx.fillRect(0, ch - barH, cw, barH);
    }

    // Subtle Cinematic Vignette (cached per canvas size: building a fresh
    // full-screen gradient every frame is pure overhead on phones)
    const vigKey = cw + "x" + ch;
    if (!render._vig || render._vigKey !== vigKey) {
      const vig = ctx.createRadialGradient(cw * 0.5, ch * 0.5, cw * 0.25, cw * 0.5, ch * 0.5, cw * 0.72);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(4,2,10,0.42)");
      render._vig = vig;
      render._vigKey = vigKey;
    }
    ctx.fillStyle = render._vig;
    ctx.fillRect(0, 0, cw, ch);
  }

  function gameLoop(now) {
    // Schedule the next frame FIRST: if update/render throws on a phone GPU,
    // the loop must not die and freeze on a black canvas.
    animFrameId = requestAnimationFrame(gameLoop);
    try {
      const rawMs = lastTime ? Math.max(0, now - lastTime) : 16.7;
      const dt = Math.min(0.05, rawMs / 1000);
      lastTime = now;
      // Adaptive resolution: if frames stay slow over a 1.2s window, step the
      // render pixel ratio down (floor 1.0) so mid-range phones keep pace.
      // Reset to the device's starting cap at the start of every match.
      if (match) {
        if (!perfFrameWindowStart) { perfFrameWindowStart = now; perfFrameCount = 0; perfFrameAccumMs = 0; }
        perfFrameAccumMs += rawMs;
        perfFrameCount++;
        if (now - perfFrameWindowStart >= 1200) {
          const avgMs = perfFrameAccumMs / Math.max(1, perfFrameCount);
          perfFrameWindowStart = now; perfFrameCount = 0; perfFrameAccumMs = 0;
          if (!perfMode && avgMs > 27 && perfDprCap > 1) {
            perfDprCap = Math.max(1, +(perfDprCap - 0.25).toFixed(2));
            resizeCanvas();
          }
        }
      }
      updateGame(dt);
      render();
      if (vnState.active) renderVnFx(dt);
    } catch (err) {
      if (!gameLoop._errLogged) { gameLoop._errLogged = true; console.error("game loop error (continuing in 2D if 3D failed)", err); }
      if (use3D) { use3D = false; if (renderer3d) renderer3d.enabled = false; if (toggle3dBtn) toggle3dBtn.textContent = "2D"; }
    }
  }

  function syncOrientationLayout() {
    // On Android Chrome the visual viewport is the part actually visible
    // (toolbar/keyboard change it); innerWidth/Height can be transiently
    // wrong or even 0 during rotation, which used to leave the app unsized.
    const vv = window.visualViewport;
    const vw = vv ? Math.round(vv.width) : window.innerWidth;
    const vh = vv ? Math.round(vv.height) : window.innerHeight;
    if (!vw || !vh) return; // keep last good layout through transient 0-size events
    const portrait = window.matchMedia("(orientation: portrait)").matches;
    if (portrait) {
      // Portrait viewport -> force crisp centered 90deg landscape
      appEl.style.width = vh + "px";
      appEl.style.height = vw + "px";
      appEl.style.top = "50%";
      appEl.style.left = "50%";
      appEl.style.transform = "translate(-50%, -50%) rotate(90deg)";
    } else {
      // Native landscape viewport
      appEl.style.width = vw + "px";
      appEl.style.height = vh + "px";
      appEl.style.top = "0px";
      appEl.style.left = "0px";
      appEl.style.transform = "none";
    }
    resizeCanvas();
  }

  function resizeCanvas() {
    // Use clientWidth/clientHeight so CSS 90deg portrait->landscape rotation keeps true landscape pixels!
    const parent = canvas.parentElement;
    const w = parent ? parent.clientWidth : Math.max(window.innerWidth, window.innerHeight);
    const h = parent ? parent.clientHeight : Math.min(window.innerWidth, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, perfMode ? 1 : perfDprCap);
    canvas.width = Math.max(320, Math.floor(w * dpr));
    canvas.height = Math.max(200, Math.floor(h * dpr));
    if (renderer3d && renderer3d.enabled) {
      if (renderer3d.renderer && renderer3d.renderer.setPixelRatio) renderer3d.renderer.setPixelRatio(dpr);
      renderer3d.resize(Math.max(320, w), Math.max(200, h));
    }
    if (vnFxCanvas) {
      vnFxCanvas.width = Math.max(320, Math.floor(w * dpr));
      vnFxCanvas.height = Math.max(200, Math.floor(h * dpr));
    }
  }

  window.addEventListener("resize", syncOrientationLayout);
  window.addEventListener("orientationchange", () => {
    syncOrientationLayout();
    setTimeout(syncOrientationLayout, 120);
    setTimeout(syncOrientationLayout, 400);
    setTimeout(syncOrientationLayout, 800);
  });
  if (window.visualViewport) window.visualViewport.addEventListener("resize", syncOrientationLayout);
  if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
    new ResizeObserver(resizeCanvas).observe(canvas.parentElement);
  }

  // ===== ROCK-SOLID 4-FINGER MULTI-TOUCH + JOYSTICK + MOUSE CONTROLS (P1 + P2) =====
  const allCtrlBtns = [
    ...touchControls.querySelectorAll(".ctrl-btn"),
    ...p2TouchControls.querySelectorAll(".ctrl-btn"),
  ];
  const allJoysticks = [...document.querySelectorAll(".joystick")];
  const touchHeld = new Set();
  const joyHeld = new Set();
  const mouseHeld = new Set();
  const keyHeld = new Set();
  const activeJoyTouches = new Map(); // touchId -> { joyEl, knob, playerNum }
  let activeMouseJoy = null;

  function syncInputFromSources(playerNum, key) {
    const id = `${playerNum}:${key}`;
    const down = touchHeld.has(id) || joyHeld.has(id) || mouseHeld.has(id) || keyHeld.has(id);
    if (down && !inputs[playerNum][key] && key in pressed[playerNum]) {
      pressed[playerNum][key] = true;
    }
    inputs[playerNum][key] = down;
  }

  function setJoystickDirs(playerNum, dirs) {
    for (const k of ["left", "right", "jump", "block"]) {
      const id = `${playerNum}:${k}`;
      if (dirs[k]) joyHeld.add(id);
      else joyHeld.delete(id);
      syncInputFromSources(playerNum, k);
    }
  }

  function updateJoystickFromPoint(joyEl, knob, playerNum, clientX, clientY) {
    const rect = joyEl.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const sdx = clientX - cx;
    const sdy = clientY - cy;

    // Account for CSS 90deg clockwise rotation when viewport is portrait!
    const isRotated = window.innerHeight > window.innerWidth;
    const lx = isRotated ? sdy : sdx;
    const ly = isRotated ? -sdx : sdy;

    const maxR = Math.max(24, (joyEl.clientWidth || 96) * 0.34);
    const dist = Math.hypot(lx, ly);
    const scale = dist > maxR ? maxR / dist : 1;
    const kx = lx * scale;
    const ky = ly * scale;

    knob.style.transform = `translate(calc(-50% + ${kx.toFixed(1)}px), calc(-50% + ${ky.toFixed(1)}px))`;

    const deadX = maxR * 0.28;
    const jumpY = maxR * 0.52;
    const guardY = maxR * 0.62;

    setJoystickDirs(playerNum, {
      left: lx < -deadX,
      right: lx > deadX,
      jump: ly < -jumpY,
      block: ly > guardY && Math.abs(lx) < guardY * 0.9,
    });
  }

  function resetJoystick(joyEl, knob, playerNum) {
    joyEl.classList.remove("active");
    knob.style.transform = "translate(-50%, -50%)";
    setJoystickDirs(playerNum, { left: false, right: false, jump: false, block: false });
  }

  function resetAllJoysticks() {
    activeJoyTouches.clear();
    activeMouseJoy = null;
    for (const joyEl of allJoysticks) {
      const knob = joyEl.querySelector(".joy-knob");
      const playerNum = Number(joyEl.dataset.player || 1);
      if (knob) resetJoystick(joyEl, knob, playerNum);
    }
  }

  for (const joyEl of allJoysticks) {
    const knob = joyEl.querySelector(".joy-knob");
    const playerNum = Number(joyEl.dataset.player || 1);

    joyEl.addEventListener(
      "touchstart",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        sfx.ensure();
        const t = e.changedTouches[0];
        if (!t) return;
        activeJoyTouches.set(t.identifier, { joyEl, knob, playerNum });
        joyEl.classList.add("active");
        updateJoystickFromPoint(joyEl, knob, playerNum, t.clientX, t.clientY);
      },
      { passive: false }
    );

    joyEl.addEventListener("mousedown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      sfx.ensure();
      activeMouseJoy = { joyEl, knob, playerNum };
      joyEl.classList.add("active");
      updateJoystickFromPoint(joyEl, knob, playerNum, e.clientX, e.clientY);
    });
  }

  window.addEventListener(
    "touchmove",
    (e) => {
      if (activeJoyTouches.size === 0) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const info = activeJoyTouches.get(t.identifier);
        if (info) {
          e.preventDefault();
          updateJoystickFromPoint(info.joyEl, info.knob, info.playerNum, t.clientX, t.clientY);
        }
      }
    },
    { passive: false }
  );

  function releaseJoyTouches(e) {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      const info = activeJoyTouches.get(t.identifier);
      if (info) {
        activeJoyTouches.delete(t.identifier);
        resetJoystick(info.joyEl, info.knob, info.playerNum);
      }
    }
  }

  window.addEventListener("touchend", releaseJoyTouches);
  window.addEventListener("touchcancel", releaseJoyTouches);

  window.addEventListener("mousemove", (e) => {
    if (!activeMouseJoy) return;
    updateJoystickFromPoint(
      activeMouseJoy.joyEl,
      activeMouseJoy.knob,
      activeMouseJoy.playerNum,
      e.clientX,
      e.clientY
    );
  });

  function refreshAllControlButtons(activeSet) {
    for (const btn of allCtrlBtns) {
      const id = `${btn.dataset.player || 1}:${btn.dataset.key}`;
      btn.classList.toggle("pressed", activeSet.has(id) || mouseHeld.has(id));
    }
  }

  function handleTouchEvent(e) {
    // Only hijack touches when interacting with a control pad
    e.preventDefault();
    sfx.ensure();

    const nextHeld = new Set();
    const touches = e.touches || [];
    for (let i = 0; i < touches.length; i++) {
      const t = touches[i];
      if (activeJoyTouches.has(t.identifier)) continue;
      const el = document.elementFromPoint(t.clientX, t.clientY);
      const btn = el ? el.closest(".ctrl-btn") : null;
      if (btn) {
        const playerNum = Number(btn.dataset.player || 1);
        const key = btn.dataset.key;
        nextHeld.add(`${playerNum}:${key}`);
      }
    }

    // Release buttons no longer touched
    for (const id of [...touchHeld]) {
      if (!nextHeld.has(id)) {
        touchHeld.delete(id);
        const [p, k] = id.split(":");
        syncInputFromSources(Number(p), k);
      }
    }
    // Press newly touched buttons
    for (const id of nextHeld) {
      if (!touchHeld.has(id)) {
        touchHeld.add(id);
        const [p, k] = id.split(":");
        syncInputFromSources(Number(p), k);
      }
    }

    refreshAllControlButtons(touchHeld);
  }

  for (const pad of [touchControls, p2TouchControls]) {
    pad.addEventListener("touchstart", handleTouchEvent, { passive: false });
    pad.addEventListener("touchmove", handleTouchEvent, { passive: false });
    pad.addEventListener("touchend", handleTouchEvent, { passive: false });
    pad.addEventListener("touchcancel", handleTouchEvent, { passive: false });
  }

  // Mouse fallback for desktop click testing on P1 & P2 pads
  for (const btn of allCtrlBtns) {
    const playerNum = Number(btn.dataset.player || 1);
    const key = btn.dataset.key;
    const id = `${playerNum}:${key}`;

    btn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      sfx.ensure();
      mouseHeld.add(id);
      syncInputFromSources(playerNum, key);
      refreshAllControlButtons(touchHeld);
    });

    const releaseMouse = () => {
      if (!mouseHeld.has(id)) return;
      mouseHeld.delete(id);
      syncInputFromSources(playerNum, key);
      refreshAllControlButtons(touchHeld);
    };
    btn.addEventListener("mouseup", releaseMouse);
    btn.addEventListener("mouseleave", releaseMouse);
  }

  window.addEventListener("mouseup", () => {
    if (activeMouseJoy) {
      resetJoystick(activeMouseJoy.joyEl, activeMouseJoy.knob, activeMouseJoy.playerNum);
      activeMouseJoy = null;
    }
    if (mouseHeld.size === 0) return;
    for (const id of [...mouseHeld]) {
      mouseHeld.delete(id);
      const [p, k] = id.split(":");
      syncInputFromSources(Number(p), k);
    }
    refreshAllControlButtons(touchHeld);
  });

  // ===== KEYBOARD CONTROLS (JJS STYLE 1-4 + R/G/M1/BLOCK!) =====
  const KEY_MAP_1P = {
    ArrowLeft: [1, "left"],
    KeyA: [1, "left"],
    ArrowRight: [1, "right"],
    KeyD: [1, "right"],
    ArrowUp: [1, "jump"],
    KeyW: [1, "jump"],
    KeyJ: [1, "light"],
    KeyZ: [1, "light"],
    Digit1: [1, "heavy"],
    KeyK: [1, "heavy"],
    KeyX: [1, "heavy"],
    Digit2: [1, "skill2"],
    KeyH: [1, "skill2"],
    KeyV: [1, "skill2"],
    Digit3: [1, "special"],
    KeyU: [1, "special"],
    KeyC: [1, "special"],
    Digit4: [1, "skill4"],
    KeyN: [1, "skill4"],
    KeyL: [1, "block"],
    KeyS: [1, "block"],
    KeyF: [1, "block"],
    ArrowDown: [1, "block"],
    KeyR: [1, "standToggle"],
    KeyE: [1, "standToggle"],
    KeyG: [1, "ult"],
    KeyI: [1, "ult"],
    Space: [1, "ult"],
  };

  const KEY_MAP_2P = {
    // Player 1
    KeyA: [1, "left"],
    KeyD: [1, "right"],
    KeyW: [1, "jump"],
    KeyS: [1, "block"],
    KeyE: [1, "standToggle"],
    KeyF: [1, "light"],
    Digit1: [1, "heavy"],
    KeyG: [1, "heavy"],
    Digit2: [1, "skill2"],
    KeyH: [1, "skill2"],
    Digit3: [1, "special"],
    KeyR: [1, "special"],
    Digit4: [1, "skill4"],
    KeyT: [1, "ult"],
    // Player 2
    ArrowLeft: [2, "left"],
    ArrowRight: [2, "right"],
    ArrowUp: [2, "jump"],
    ArrowDown: [2, "block"],
    KeyL: [2, "block"],
    KeyO: [2, "standToggle"],
    Numpad3: [2, "standToggle"],
    KeyJ: [2, "light"],
    Numpad0: [2, "light"],
    Numpad1: [2, "heavy"],
    KeyK: [2, "heavy"],
    Numpad2: [2, "skill2"],
    KeyM: [2, "skill2"],
    Numpad4: [2, "special"],
    KeyU: [2, "special"],
    Numpad6: [2, "skill4"],
    KeyP: [2, "skill4"],
    KeyI: [2, "ult"],
    Numpad5: [2, "ult"],
  };

  function resolveKey(code) {
    return gameMode === "2p" ? KEY_MAP_2P[code] : KEY_MAP_1P[code];
  }

  window.addEventListener("keydown", (e) => {
    const mapped = resolveKey(e.code);
    if (!mapped) return;
    if (!battleScreen.classList.contains("hidden")) {
      e.preventDefault();
    }
    sfx.ensure();
    const id = `${mapped[0]}:${mapped[1]}`;
    keyHeld.add(id);
    syncInputFromSources(mapped[0], mapped[1]);
  });

  window.addEventListener("keyup", (e) => {
    const mapped = resolveKey(e.code);
    if (!mapped) return;
    const id = `${mapped[0]}:${mapped[1]}`;
    keyHeld.delete(id);
    syncInputFromSources(mapped[0], mapped[1]);
  });

  window.addEventListener("blur", () => {
    resetAllJoysticks();
    touchHeld.clear();
    joyHeld.clear();
    mouseHeld.clear();
    keyHeld.clear();
    inputs[1] = makeBlankInput();
    inputs[2] = makeBlankInput();
    clearPressed();
    refreshAllControlButtons(touchHeld);
  });

  // ===== BUTTON HOOKS =====
  startFightBtn.addEventListener("click", startNewMatch);

  // ===== FULL-SCREEN VISUAL NOVEL STANDING-CHARACTER & ANIME DEFEAT CUTSCENE ENGINE =====
  const vnState = {
    active: false,
    lines: [],
    idx: 0,
    typingTimer: null,
    autoTimer: null,
    autoPlay: false,
    fullLine: "",
    doneTyping: false,
    onDone: null,
    heroCfg: null,
    enemyCfg: null,
    mode: "intro",
    fx: {
      speedLines: 0,
      shake: 0,
      color: "#facc15",
      sparks: [],
      rings: [],
      katakana: Array.from({ length: 8 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        char: i % 2 === 0 ? "ゴ" : "ド",
        size: 24 + (i % 3) * 10,
        spd: 0.04 + Math.random() * 0.05,
      })),
    },
  };

  function spawnVnBurst(color, heavy = false) {
    vnState.fx.color = color;
    vnState.fx.speedLines = heavy ? 1.0 : 0.65;
    vnState.fx.shake = heavy ? 14 : 6;
    vnState.fx.rings.push({ r: 18, maxR: heavy ? 340 : 200, color, life: 0.45, maxLife: 0.45 });
    for (let i = 0; i < (heavy ? 32 : 16); i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 160 + Math.random() * (heavy ? 380 : 220);
      vnState.fx.sparks.push({
        x: 0.5,
        y: 0.45,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color: i % 2 === 0 ? color : "#fef08a",
        size: 3 + Math.random() * 5,
        life: 0.4 + Math.random() * 0.3,
        maxLife: 0.7,
      });
    }
    if (heavy && vnStageCamera) {
      vnStageCamera.classList.add("vn-flash");
      setTimeout(() => vnStageCamera && vnStageCamera.classList.remove("vn-flash"), 110);
    }
  }

  function renderVnFx(dt) {
    if (!vnFxCanvas || !vnFxCtx) return;
    const cw = vnFxCanvas.width;
    const ch = vnFxCanvas.height;
    const f = vnState.fx;

    vnFxCtx.clearRect(0, 0, cw, ch);

    if (f.shake > 0) {
      f.shake = Math.max(0, f.shake - dt * 36);
      if (vnStageCamera) {
        const sx = (Math.random() - 0.5) * f.shake;
        const sy = (Math.random() - 0.5) * f.shake;
        vnStageCamera.style.marginLeft = `${sx.toFixed(1)}px`;
        vnStageCamera.style.marginTop = `${sy.toFixed(1)}px`;
      }
    } else if (vnStageCamera && (vnStageCamera.style.marginLeft || vnStageCamera.style.marginTop)) {
      vnStageCamera.style.marginLeft = "";
      vnStageCamera.style.marginTop = "";
    }

    // Floating JoJo Menacing Katakana!
    vnFxCtx.save();
    for (const k of f.katakana) {
      k.y -= k.spd * dt;
      if (k.y < -0.05) { k.y = 1.05; k.x = Math.random(); }
      vnFxCtx.font = `900 ${Math.round(k.size * (ch / 380))}px sans-serif`;
      vnFxCtx.fillStyle = "rgba(236, 72, 153, 0.24)";
      vnFxCtx.fillText(k.char, k.x * cw, k.y * ch);
    }
    vnFxCtx.restore();

    // Dynamic Radiating Manga Speed-Lines on Action & Climax Beats!
    if (f.speedLines > 0.02) {
      f.speedLines = Math.max(0, f.speedLines - dt * 1.15);
      vnFxCtx.save();
      vnFxCtx.globalAlpha = f.speedLines * 0.65;
      vnFxCtx.strokeStyle = f.color;
      vnFxCtx.lineWidth = 3;
      const cx = cw * 0.5;
      const cy = ch * 0.44;
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 + f.speedLines * 0.6;
        vnFxCtx.beginPath();
        vnFxCtx.moveTo(cx + Math.cos(a) * (cw * 0.22), cy + Math.sin(a) * (ch * 0.22));
        vnFxCtx.lineTo(cx + Math.cos(a) * (cw * 0.72), cy + Math.sin(a) * (ch * 0.72));
        vnFxCtx.stroke();
      }
      vnFxCtx.restore();
    }

    // Expanding Shockwave Rings
    for (let i = f.rings.length - 1; i >= 0; i--) {
      const r = f.rings[i];
      r.life -= dt;
      if (r.life <= 0) { f.rings.splice(i, 1); continue; }
      const p = 1 - r.life / r.maxLife;
      vnFxCtx.save();
      vnFxCtx.globalAlpha = 1 - p;
      vnFxCtx.strokeStyle = r.color;
      vnFxCtx.lineWidth = 6 * (1 - p) + 1;
      vnFxCtx.beginPath();
      vnFxCtx.arc(cw * 0.5, ch * 0.44, r.r + (r.maxR - r.r) * p, 0, Math.PI * 2);
      vnFxCtx.stroke();
      vnFxCtx.restore();
    }

    // Flying Anime Sparks
    for (let i = f.sparks.length - 1; i >= 0; i--) {
      const s = f.sparks[i];
      s.life -= dt;
      if (s.life <= 0) { f.sparks.splice(i, 1); continue; }
      s.x += (s.vx * dt) / cw;
      s.y += (s.vy * dt) / ch;
      vnFxCtx.save();
      vnFxCtx.globalAlpha = Math.max(0, s.life / s.maxLife);
      vnFxCtx.fillStyle = s.color;
      vnFxCtx.beginPath();
      vnFxCtx.arc(s.x * cw, s.y * ch, s.size, 0, Math.PI * 2);
      vnFxCtx.fill();
      vnFxCtx.restore();
    }
  }

  function setTransparentSpriteImg(imgEl, spriteEntry, fallbackUrl) {
    if (spriteEntry && spriteEntry.ready && spriteEntry.canvas) {
      try {
        imgEl.src = spriteEntry.canvas.toDataURL("image/png");
        return;
      } catch {}
    }
    imgEl.src = fallbackUrl;
  }

  function finishVnScene() {
    if (vnState.typingTimer) clearInterval(vnState.typingTimer);
    if (vnState.autoTimer) clearTimeout(vnState.autoTimer);
    vnState.autoTimer = null;
    vnState.active = false;
    vnState.fx.sparks = [];
    vnState.fx.rings = [];
    vnState.fx.speedLines = 0;
    vnState.fx.shake = 0;
    if (vnStageCamera) {
      vnStageCamera.classList.remove("cam-hero", "cam-enemy", "cam-climax", "vn-sepia-freeze", "vn-flash");
      vnStageCamera.style.marginLeft = "";
      vnStageCamera.style.marginTop = "";
    }
    if (vnTbcStamp) vnTbcStamp.classList.add("hidden");
    vnCutsceneOverlay.classList.add("hidden");
    if (threeCanvas) threeCanvas.style.visibility = "visible";
    const cb = vnState.onDone;
    vnState.onDone = null;
    if (cb) cb();
  }

  function renderVnLine() {
    const line = vnState.lines[vnState.idx];
    if (!line) {
      finishVnScene();
      return;
    }

    const sp = line.s;
    vnSpeakerTag.className = "vn-speaker-tag" + (sp === "enemy" ? " enemy" : sp === "narrator" ? " narrator" : "");
    vnSpeakerTag.textContent =
      sp === "hero"
        ? `${vnState.heroCfg.name} · ${vnState.heroCfg.standName}`
        : sp === "enemy"
        ? `${vnState.enemyCfg.name} · ${vnState.enemyCfg.standName}`
        : "NARRATOR";

    vnHeroWrap.classList.toggle("speaking", sp === "hero");
    vnEnemyWrap.classList.toggle("speaking", sp === "enemy" && vnState.mode !== "defeat");
    vnEnemyWrap.classList.toggle("defeated", vnState.mode === "defeat");

    const isLast = vnState.idx === vnState.lines.length - 1;
    if (vnLineCounter) vnLineCounter.textContent = `${vnState.idx + 1}/${vnState.lines.length}`;
    if (vnPrevBtn) vnPrevBtn.disabled = vnState.idx <= 0;
    const lower = line.t.toLowerCase();
    const isTimeLine = lower.includes("za warudo") || lower.includes("stops time") || lower.includes("ninth second") || lower.includes("bites the dust");
    const isActionClimax =
      lower.includes("ora") ||
      lower.includes("dora") ||
      lower.includes("shatter") ||
      lower.includes("barrage") ||
      lower.includes("blast") ||
      lower.includes("smash") ||
      lower.includes("emerald splash") ||
      lower.includes("sunlight") ||
      lower.includes("rock") ||
      lower.includes("slice") ||
      (vnState.mode === "defeat" && vnState.idx === 0);

    // Dynamic Anime Camera Pan, Zoom, Stand Surge & Synced SFX!
    if (vnStageCamera) {
      vnStageCamera.classList.remove("cam-hero", "cam-enemy", "cam-climax", "vn-sepia-freeze");
      if (vnState.mode === "defeat" && isLast) {
        vnStageCamera.classList.add("cam-climax", "vn-sepia-freeze");
      } else if (isActionClimax || isTimeLine) {
        vnStageCamera.classList.add("cam-climax");
      } else if (sp === "hero") {
        vnStageCamera.classList.add("cam-hero");
      } else if (sp === "enemy") {
        vnStageCamera.classList.add("cam-enemy");
      }
    }

    if (vnHeroStand) {
      vnHeroStand.classList.toggle("surge", vnState.mode === "defeat" || (sp === "hero" && isActionClimax));
    }

    if (vnTbcStamp) {
      vnTbcStamp.classList.toggle("hidden", !(vnState.mode === "defeat" && isLast));
    }

    if (isTimeLine) {
      sfx.timeStop();
      spawnVnBurst("#38bdf8", true);
    } else if (isActionClimax) {
      sfx.punch(true);
      spawnVnBurst(vnState.heroCfg?.standPrimary || "#facc15", true);
    } else if (vnState.mode === "defeat" && isLast) {
      sfx.ultBurst();
      spawnVnBurst("#facc15", false);
    } else {
      sfx.whoosh();
    }

    vnNextHint.textContent = isLast
      ? vnState.mode === "intro"
        ? "TAP TO FIGHT! ⚔️"
        : "TO BE CONTINUED ➔"
      : "TAP TO CONTINUE ▸";

    // Typewriter animation along the bottom dialogue box + optional Auto-Play!
    if (vnState.typingTimer) clearInterval(vnState.typingTimer);
    if (vnState.autoTimer) clearTimeout(vnState.autoTimer);
    vnState.autoTimer = null;
    vnState.fullLine = line.t;
    vnState.doneTyping = false;
    vnDialogueText.textContent = "";
    let charIdx = 0;
    const scheduleAutoNext = () => {
      if (!vnState.active || !vnState.autoPlay) return;
      if (vnState.autoTimer) clearTimeout(vnState.autoTimer);
      vnState.autoTimer = setTimeout(() => {
        if (vnState.active && vnState.autoPlay) advanceVnLine();
      }, 2400);
    };
    vnState.typingTimer = setInterval(() => {
      charIdx += 2;
      if (charIdx >= vnState.fullLine.length) {
        vnDialogueText.textContent = vnState.fullLine;
        vnState.doneTyping = true;
        clearInterval(vnState.typingTimer);
        vnState.typingTimer = null;
        scheduleAutoNext();
      } else {
        vnDialogueText.textContent = vnState.fullLine.slice(0, charIdx);
      }
    }, 18);
  }

  function advanceVnLine() {
    if (!vnState.active) return;
    if (vnState.autoTimer) {
      clearTimeout(vnState.autoTimer);
      vnState.autoTimer = null;
    }
    if (!vnState.doneTyping) {
      if (vnState.typingTimer) clearInterval(vnState.typingTimer);
      vnState.typingTimer = null;
      vnDialogueText.textContent = vnState.fullLine;
      vnState.doneTyping = true;
      if (vnState.autoPlay) {
        vnState.autoTimer = setTimeout(() => {
          if (vnState.active && vnState.autoPlay) advanceVnLine();
        }, 2100);
      }
      return;
    }
    vnState.idx += 1;
    renderVnLine();
  }

  function playVisualNovelScene({ ch, mode, onDone }) {
    const hCfg = ROSTER[ch.hero] || ROSTER.jotaro;
    const eCfg = ROSTER[ch.enemy] || ROSTER.dio;
    const lines =
      mode === "defeat"
        ? ch.defeat && ch.defeat.length
          ? ch.defeat
          : [{ s: "hero", t: `${hCfg.winQuote}` }]
        : ch.intro && ch.intro.length
        ? ch.intro
        : [
            { s: "hero", t: ch.heroLine },
            { s: "enemy", t: ch.enemyLine },
          ];

    vnState.active = true;
    vnState.lines = lines;
    vnState.idx = 0;
    vnState.onDone = onDone;
    vnState.heroCfg = hCfg;
    vnState.enemyCfg = eCfg;
    vnState.mode = mode;

    vnBg.src = `assets/stages_opt/stage-${ch.stage || "cairo"}.jpg`;
    vnChMeta.textContent =
      mode === "defeat"
        ? `★ ANIME DEFEAT SCENE · CHAPTER ${ch.ch}`
        : `CHAPTER ${ch.ch} · ${(ch.location || "EGYPT").toUpperCase()}`;
    vnChTitle.textContent = ch.title;

    const useCg = mode === "defeat" && Boolean(ch.defeatCg);
    if (useCg) {
      vnCgImg.src = ch.defeatCg;
      vnCgImg.classList.remove("hidden");
      vnActors.classList.add("hidden");
    } else {
      vnCgImg.classList.add("hidden");
      vnActors.classList.remove("hidden");

      vnHeroImg.src = `assets/fighters_opt/${hCfg.id}.webp`;
      vnEnemyImg.src = `assets/fighters_opt/${eCfg.id}.webp`;

      const hStandUrl = window.JoJoSprites ? window.JoJoSprites.standUrl(hCfg.id) : null;
      if (hStandUrl) {
        vnHeroStand.src = hStandUrl;
        vnHeroStand.classList.remove("hidden");
      } else {
        vnHeroStand.classList.add("hidden");
      }

      const eStandUrl = window.JoJoSprites ? window.JoJoSprites.standUrl(eCfg.id) : null;
      if (mode !== "defeat" && eStandUrl) {
        vnEnemyStand.src = eStandUrl;
        vnEnemyStand.classList.remove("hidden");
      } else {
        vnEnemyStand.classList.add("hidden");
      }
    }

    if (threeCanvas) threeCanvas.style.visibility = "hidden";
    vnCutsceneOverlay.classList.remove("hidden");
    renderVnLine();
  }

  vnDialogueBox.addEventListener("click", (e) => {
    e.stopPropagation();
    advanceVnLine();
  });
  vnCutsceneOverlay.addEventListener("click", advanceVnLine);
  if (vnPrevBtn) {
    vnPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!vnState.active || vnState.idx <= 0) return;
      if (vnState.autoTimer) clearTimeout(vnState.autoTimer);
      vnState.idx -= 1;
      renderVnLine();
    });
  }
  if (vnAutoBtn) {
    vnAutoBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      vnState.autoPlay = !vnState.autoPlay;
      vnAutoBtn.classList.toggle("auto-on", vnState.autoPlay);
      vnAutoBtn.textContent = vnState.autoPlay ? "AUTO ON" : "AUTO ▶";
      if (vnState.autoPlay && vnState.doneTyping) {
        vnState.autoTimer = setTimeout(() => {
          if (vnState.active && vnState.autoPlay) advanceVnLine();
        }, 1200);
      }
    });
  }
  vnSkipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    finishVnScene();
  });

  function launchStoryChapter(idx) {
    const chapters = getActiveStoryChapters();
    const ch = chapters[idx];
    if (!ch) return;
    selectedStoryIdx = idx;
    activeStoryChapter = ch;
    gameMode = "story";
    startNewMatch();

    // Play Full-Screen Standing-Character Visual Novel Pre-Fight Cutscene!
    isPaused = true;
    playVisualNovelScene({
      ch,
      mode: "intro",
      onDone: () => {
        isPaused = false;
      },
    });
  }

  startStoryChapterBtn.addEventListener("click", () => launchStoryChapter(selectedStoryIdx));

  // ===== BRAND-NEW MAIN HOME HUB NAVIGATION (PLAY / STORY MODE / ROOM) =====
  function openSubMenu(mode) {
    // Audio init must never swallow the tap: if creating/resuming an
    // AudioContext throws (some phone browsers/WebViews), navigation still runs.
    try { sfx.ensure(); } catch (e) { console.warn("audio init skipped", e); }
    gameMode = mode;
    homeHubScreen.classList.add("hidden");
    battleScreen.classList.add("hidden");
    menuScreen.classList.remove("hidden");
    for (const b of modeSelect.querySelectorAll(".pill")) {
      b.classList.toggle("active", b.dataset.mode === mode);
    }
    renderMenu();
  }

  // Hub button handlers are registered early (right after the gameMode
  // declaration below the roster data); see that note. Nothing to bind here.
  if (rosterSearchEl) {
    rosterSearchEl.addEventListener("input", () => {
      rosterSearchQuery = rosterSearchEl.value || "";
      renderMenu();
    });
  }
  backToHubBtn.addEventListener("click", () => {
    if (net.active) leaveOnlineRoom(true);
    menuScreen.classList.add("hidden");
    battleScreen.classList.add("hidden");
    homeHubScreen.classList.remove("hidden");
    updateHubStats();
  });

  if (storyPartSelect) {
    storyPartSelect.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn || !btn.dataset.spart) return;
      activeStoryPart = btn.dataset.spart;
      selectedStoryIdx = Math.min(storyClearedMap[activeStoryPart] || 0, getActiveStoryChapters().length - 1);
      renderStoryMenu();
    });
  }

  async function refreshOpenRooms() {
    if (!openRoomsList) return;
    try {
      const res = await fetch(apiUrl("/api/rooms"), { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const list = Array.isArray(data.rooms) ? data.rooms : [];
      openRoomsList.innerHTML = "";
      if (!list.length) {
        openRoomsList.innerHTML = '<span class="open-rooms-empty">No open rooms yet — tap + CREATE!</span>';
        return;
      }
      for (const r of list) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "open-room-pill";
        const hostName = (ROSTER[r.p1Char]?.name || r.p1Char || "P1").split(" ")[0].toUpperCase();
        btn.innerHTML = `<b>${r.code}</b> <span>${hostName}</span> <span>JOIN ▶</span>`;
        btn.addEventListener("click", () => {
          roomCodeInput.value = r.code;
          joinRoomBtn.click();
        });
        openRoomsList.appendChild(btn);
      }
    } catch {
      openRoomsList.innerHTML =
        '<span class="open-rooms-empty">Online server is asleep or offline — tap refresh in a bit.</span>';
    }
  }

  if (refreshRoomsBtn) {
    refreshRoomsBtn.addEventListener("click", () => refreshOpenRooms());
  }

  createRoomBtn.addEventListener("click", async () => {
    try { sfx.ensure(); } catch (e) { console.warn("audio init skipped", e); }
    leaveOnlineRoom(true);
    roomStatusBox.classList.remove("hidden");
    roomStatusText.textContent = "Creating room...";
    roomCodeDisplay.textContent = "....";
    try {
      const res = await fetch(apiUrl("/api/room/create"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          charId: resolveFighterId(selectedPlayer),
          stage: selectedStage,
          hazards: hazardsEnabled,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not create room");
      roomCodeDisplay.textContent = data.code;
      roomStatusText.textContent = "Waiting for P2 — Share Link or Code:";
      connectRoomSSE(data.code, 1);
      refreshOpenRooms();
    } catch (err) {
      roomStatusText.textContent = /fetch|network/i.test(err.message || "") ? SERVER_OFFLINE_MSG : err.message;
    }
  });

  joinRoomBtn.addEventListener("click", async () => {
    try { sfx.ensure(); } catch (e) { console.warn("audio init skipped", e); }
    const code = (roomCodeInput.value || "").trim().toUpperCase();
    if (code.length < 4) {
      roomStatusBox.classList.remove("hidden");
      roomStatusText.textContent = "Enter a 4-letter Room Code!";
      roomCodeDisplay.textContent = "----";
      return;
    }
    leaveOnlineRoom(true);
    roomStatusBox.classList.remove("hidden");
    roomStatusText.textContent = `Joining ${code}...`;
    roomCodeDisplay.textContent = code;
    try {
      const res = await fetch(apiUrl("/api/room/join"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, charId: resolveFighterId(selectedPlayer) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not join room");
      selectedPlayer = data.p1Char;
      selectedOpponent = data.p2Char;
      if (data.stage && (STAGE_ORDER.includes(data.stage) || data.stage === "dreamworld")) selectedStage = data.stage;
      if (typeof data.hazards === "boolean") hazardsEnabled = data.hazards;
      gameMode = "online";
      connectRoomSSE(data.code, 2);
      net.startKey = `${data.code}|${data.p1Char}|${data.p2Char}`;
      startNewMatch();
    } catch (err) {
      roomStatusText.textContent = /fetch|network/i.test(err.message || "") ? SERVER_OFFLINE_MSG : err.message;
    }
  });

  async function copyTextReliable(text) {
    // 1. Try modern Clipboard API
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      /* blocked in embedded iframe — fall through */
    }
    // 2. Fallback: execCommand('copy') via temporary textarea (works in most mobile iframes)
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0.01";
      ta.style.fontSize = "16px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) return true;
    } catch {
      /* fall through to manual copy prompt */
    }
    // 3. Final fallback: selectable browser prompt so user can always copy on Android
    try {
      window.prompt("Copy this to share:", text);
    } catch {
      /* ignore */
    }
    return false;
  }

  if (shareLinkBtn) {
    shareLinkBtn.addEventListener("click", async () => {
      if (!net.code) return;
      const inviteUrl = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(net.code)}`;
      try {
        if (navigator.share) {
          await navigator.share({
            title: "BIZARRE FIGHTER — Join My JoJo Match!",
            text: `Fight me in JoJo Stand Fighter! Room Code: ${net.code}`,
            url: inviteUrl,
          });
          return;
        }
      } catch {
        /* fallback to copy */
      }
      const copied = await copyTextReliable(inviteUrl);
      shareLinkBtn.textContent = copied ? "✓ COPIED" : "📤 LINK";
      roomStatusText.textContent = copied ? `Link copied! Code: ${net.code}` : inviteUrl;
      if (copied) setTimeout(() => (shareLinkBtn.textContent = "📤 LINK"), 1500);
    });
  }

  copyCodeBtn.addEventListener("click", async () => {
    const code = net.code || (roomCodeDisplay.textContent || "").trim();
    if (!code || code === "----" || code === "....") return;
    const copied = await copyTextReliable(code);
    copyCodeBtn.textContent = copied ? "✓" : "📋";
    roomStatusText.textContent = copied ? `Copied code ${code}!` : `Room code: ${code}`;
    if (copied) setTimeout(() => (copyCodeBtn.textContent = "📋"), 1500);
  });

  // Auto-open Room Lobby when someone opens an Invite URL like /?room=ABCD
  function checkInviteUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const roomParam = (params.get("room") || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
      if (roomParam.length === 4) {
        // Show the menu FIRST: there is no storyScreen element (story is a
        // panel inside the menu), and touching a missing screen here used
        // to throw, leaving every screen hidden = black invite-link page.
        menuScreen.classList.remove("hidden");
        homeHubScreen.classList.add("hidden");
        const onlineBtn = modeSelect.querySelector('[data-mode="online"]');
        if (onlineBtn) onlineBtn.click();
        roomCodeInput.value = roomParam;
        roomStatusBox.classList.remove("hidden");
        roomCodeDisplay.textContent = roomParam;
        roomStatusText.textContent = `Invited to Room ${roomParam}! Pick your Stand & tap JOIN!`;
      }
    } catch {
      /* ignore URL parse error */
    }
  }
  setTimeout(() => {
    refreshOpenRooms();
    checkInviteUrl();
  }, 150);
  setInterval(() => {
    if (!menuScreen.classList.contains("hidden") && gameMode === "online" && !net.active) {
      refreshOpenRooms();
    }
  }, 4500);

  if (pracMaxMeterBtn) {
    pracMaxMeterBtn.addEventListener("click", () => {
      if (!match || gameMode !== "practice") return;
      match.p1.stand = 100;
      match.p1.cds = [0, 0, 0, 0];
      match.p1.evasiveCd = 0;
      sfx.ultBurst();
      spawnText(match.p1.x, match.p1.y - 140, "⚡ MAX AWAKENING & CDs!", "#facc15", 21);
      updateHud();
    });
  }
  if (pracLowHpBtn) {
    pracLowHpBtn.addEventListener("click", () => {
      if (!match || gameMode !== "practice") return;
      match.p1.stand = 100;
      match.p2.hp = Math.max(10, Math.round(match.p2.maxHp * 0.18));
      sfx.ultBurst();
      spawnText(match.p2.x, match.p2.y - 140, "💀 FINISHER READY!", "#ef4444", 22);
      updateHud();
    });
  }
  if (pracResetBtn) {
    pracResetBtn.addEventListener("click", () => {
      if (!match || gameMode !== "practice") return;
      match.p1.x = 340;
      match.p1.y = GROUND_Y;
      match.p1.hp = match.p1.maxHp;
      match.p1.stand = 100;
      match.p1.cds = [0, 0, 0, 0];
      match.p2.x = ARENA_W - 340;
      match.p2.y = GROUND_Y;
      match.p2.hp = match.p2.maxHp;
      match.dreamDomain = null;
      match.timeStopTimer = 0;
      match.projectiles = [];
      match.comboDmgP1 = 0;
      if (pracComboDmgEl) pracComboDmgEl.textContent = "0";
      sfx.whoosh();
      updateHud();
    });
  }

  cancelRoomBtn.addEventListener("click", () => leaveOnlineRoom(true));

  async function toggleFullscreenLandscape() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        if (screen.orientation && screen.orientation.lock) {
          await screen.orientation.lock("landscape").catch(() => {});
        }
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Some embedded browsers block fullscreen API; CSS landscape rotation still works automatically!
    }
    setTimeout(resizeCanvas, 120);
  }

  function openMoveList() {
    if (!match || !match.p1) return;
    const myF = gameMode === "online" && net.role === 2 ? match.p2 : match.p1;
    const c = myF.cfg;
    if (gameMode !== "online") isPaused = true;
    movesPortrait.src = `assets/thumbs/${c.id}.webp`;
    movesCharTitle.textContent = `${c.name} · ${c.standName}`;
    const spMod = getSpecialMod(c);
    const spCdTxt = spMod ? spMod.cd.toFixed(1) : "6.2";
    const spNote = !spMod ? "" : (spMod.dmg > 1 ? "+" + Math.round((spMod.dmg - 1) * 100) + "% special damage" : spMod.dmg < 1 ? Math.round((spMod.dmg - 1) * 100) + "% special damage" : "standard special damage") + (spMod.twistDesc ? " \u00b7 " + spMod.twistDesc : "");
    movesBody.innerHTML = `
      <div class="move-row"><b>M1 PUNCH (4-Hit Combo)</b>4-hit JJS chain ending in a launcher/slam to combo into [1]–[4]!</div>
      <div class="move-row"><b>[1] ${c.skill1Label} (3.4s CD)</b>${c.heavyDesc.split("/")[0].trim()}</div>
      <div class="move-row"><b>[2] ${c.skill2Label} (4.8s CD)</b>${(c.heavyDesc.split("/")[1] || c.skill2Label).trim()}</div>
      <div class="move-row"><b>[3 ★SPECIAL] ${getMove3ShortName(c)} (${spCdTxt}s CD)</b>${c.specialDesc}${spNote ? " \u2014 " + spNote : ""}</div>
      <div class="move-row"><b>[4] ${MOVE4_NAMES[c.id] || "HEAVY SLAM"} (7.2s CD)</b>Signature 4th Guard-Breaking heavy finisher!</div>
      ${getPassives(c).map((p) => `<div class="move-row"><b>\u2605 PASSIVE: ${p.name}</b>${p.desc || ""}</div>`).join("")}
      <div class="move-row"><b>★ G: AWAKENING (100%)</b>${c.ultDesc} (Becomes 💀 FINISHER on Match Point!)</div>
      <div class="move-row"><b>👻 R: STAND ON / OFF</b>+25% damage & reach while ON (⚡ HAMON for Jonathan & Caesar, 🗿 PILLAR POWER for Kars); recharges Awakening faster OFF.</div>
      <div class="move-row"><b>🛡️ BLOCK / PARRY / EVASIVE</b>Tap Block on hit = Parry · Block+Move = Stand Step · Block while hit = JJS Evasive!</div>
    `;
    movesModal.classList.remove("hidden");
  }

  movesBtn.addEventListener("click", openMoveList);
  closeMovesBtn.addEventListener("click", () => {
    movesModal.classList.add("hidden");
    isPaused = false;
  });

  bgmBtn.addEventListener("click", () => {
    bgm.enabled = !bgm.enabled;
    bgmBtn.textContent = bgm.enabled ? "🎵" : "🔇";
    if (bgm.enabled) bgm.start();
    else bgm.stop();
  });

  toggle3dBtn.textContent = use3D ? "3D" : "2D";
  toggle3dBtn.addEventListener("click", () => {
    if (!renderer3d || !renderer3d.enabled) return;
    use3D = !use3D;
    toggle3dBtn.textContent = use3D ? "3D" : "2D";
  });

  fullscreenMenuBtn.addEventListener("click", toggleFullscreenLandscape);
  if (fullscreenHubBtn) fullscreenHubBtn.addEventListener("click", toggleFullscreenLandscape);
  fullscreenHudBtn.addEventListener("click", toggleFullscreenLandscape);

  muteBtn.addEventListener("click", () => {
    sfx.muted = !sfx.muted;
    muteBtn.textContent = sfx.muted ? "🔇" : "🔊";
  });

  if (perfToggleBtn) perfToggleBtn.addEventListener("click", () => { perfMode = !perfMode; applyPerfMode(); });
  if (perfHudBtn) perfHudBtn.addEventListener("click", () => { perfMode = !perfMode; applyPerfMode(); });
  if (voiceToggleBtn) voiceToggleBtn.addEventListener("click", () => setVoiceEnabled(!voice.enabled));
  if (voiceHudBtn) voiceHudBtn.addEventListener("click", () => setVoiceEnabled(!voice.enabled));

  function returnToMenu() {
    isPaused = false;
    battleScreen.classList.remove("time-stop-grey");
    render._tsGrey = false;
    movesModal.classList.add("hidden");
    if (vnState.typingTimer) clearInterval(vnState.typingTimer);
    vnState.active = false;
    if (vnCutsceneOverlay) vnCutsceneOverlay.classList.add("hidden");
    if (threeCanvas) threeCanvas.style.visibility = "visible";
    bgm.stop();
    resetAllJoysticks();
    if (net.active) leaveOnlineRoom(true);
    if (window.ONLINE_ONLY_MODE) {
      window.location.href = "/";
      return;
    }
    battleScreen.classList.add("hidden");
    resultModal.classList.add("hidden");
    menuScreen.classList.remove("hidden");
    renderMenu();
  }

  backMenuBtn.addEventListener("click", returnToMenu);
  resultMenuBtn.addEventListener("click", returnToMenu);

  rematchBtn.addEventListener("click", () => {
    if (gameMode === "online" && net.active) {
      fetch(apiUrl("/api/room/rematch"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: net.code, player: net.role }),
      }).catch(() => {});
      return;
    }
    resultModal.classList.add("hidden");
    if (gameMode === "survival") {
      resetSurvivalRun();
      activeP2Char = pickSurvivalOpponent();
      match.p1Wins = 0;
      match.p2Wins = 0;
      match.round = 1;
      match.lastFinisher = null;
      setupRound();
      return;
    }
    // Re-roll fresh fighters on Rematch if either side is set to 🎲 RANDOM!
    if (selectedPlayer === "random") activeP1Char = resolveFighterId("random");
    if (selectedOpponent === "random" && gameMode !== "arcade") {
      activeP2Char = resolveFighterId("random", gameMode === "2p" ? null : activeP1Char);
    }
    match.p1Wins = 0;
    match.p2Wins = 0;
    match.round = 1;
    match.lastFinisher = null;
    setupRound();
  });

  nextStageBtn.addEventListener("click", () => {
    resultModal.classList.add("hidden");
    if (gameMode === "story") {
      launchStoryChapter(selectedStoryIdx + 1);
      return;
    }
    arcadeStageIdx += 1;
    activeP2Char = arcadeQueue[arcadeStageIdx];
    match.p1Wins = 0;
    match.p2Wins = 0;
    match.round = 1;
    setupRound();
  });

  // Expose roster metadata & online taunt helper for dedicated Multiplayer Website
  window.JOJO_SEND_TAUNT = (text) => {
    if (!net.active || !net.code) return;
    fetch(apiUrl("/api/room/taunt"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: net.code, player: net.role, text }),
    }).catch(() => {});
  };

  // Boot Menu & Sync Landscape Layout + Optional Direct Online Room Auto-Connect!
  syncOrientationLayout();
  const urlParams = new URLSearchParams(window.location.search);
  const autoRoom = (urlParams.get("onlineRoom") || "").trim().toUpperCase();
  if (autoRoom) {
    window.ONLINE_ONLY_MODE = true;
    const role = Number(urlParams.get("role") || 1);
    selectedPlayer = urlParams.get("p1") || "jotaro";
    selectedOpponent = urlParams.get("p2") || "dio";
    selectedStage = urlParams.get("stage") || "cairo";
    const p1Nick = urlParams.get("p1Name") || "P1";
    const p2Nick = urlParams.get("p2Name") || "P2";
    gameMode = "online";
    if (homeHubScreen) homeHubScreen.classList.add("hidden");
    menuScreen.classList.add("hidden");
    connectRoomSSE(autoRoom, role);
    net.startKey = `${autoRoom}|${selectedPlayer}|${selectedOpponent}`;
    startNewMatch();
    if (p1NameEl) p1NameEl.textContent = `${p1Nick} · ${match.p1.cfg.name}`;
    if (p2NameEl) p2NameEl.textContent = `${p2Nick} · ${match.p2.cfg.name}`;
  } else {
    updateHubStats();
    renderMenu();
    loadProgressFromServer();
  }
})();
