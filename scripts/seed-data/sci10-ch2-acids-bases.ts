import { buildSeedEntry, type SeedTestEntry } from "./types";

const sci10Ch2Topic1 = buildSeedEntry(
  {
    id: "sci10-c2-t1",
    slug: "class-10-science-c2-indicators-chemical-properties",
    title: "Acids & Bases: Indicators & Chemical Properties",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering natural/synthetic/olfactory indicators, reactions with metals, carbonates, neutralisation, and metallic/non-metallic oxides.",
    topics: [
      "Natural, Synthetic & Olfactory Indicators",
      "Reaction with Metals",
      "Reaction with Carbonates & Hydrogencarbonates",
      "Neutralisation Reaction",
      "Metallic & Non-metallic Oxides",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 2", "Acids and Bases", "Indicators", "Topic Test"],
  },
  [
    {
      text: "Litmus solution is a purple dye extracted from _____, a plant belonging to the division _____.",
      options: [
        "Turmeric; Bryophyta",
        "Lichen; Thallophyta",
        "Red cabbage; Pteridophyta",
        "Hydrangea; Angiosperm",
      ],
      correct: "B",
      topic: "Natural, Synthetic & Olfactory Indicators",
      explanation:
        "Litmus is extracted from lichen (division Thallophyta). Its neutral colour is purple.",
    },
    {
      text: "A curry stain (containing turmeric) on a white cloth turns _____ when soap is scrubbed on it, and turns _____ again when washed with plenty of water.",
      options: [
        "Blue; Red",
        "Reddish-brown; Yellow",
        "Green; Purple",
        "Colourless; Pink",
      ],
      correct: "B",
      topic: "Natural, Synthetic & Olfactory Indicators",
      explanation:
        "Turmeric is a natural indicator that turns reddish-brown in basic medium (soap) and returns to yellow when soap is washed away.",
    },
    {
      text: "Which of the following are OLFACTORY indicators (whose odour changes in acidic or basic media)?",
      options: [
        "Litmus, turmeric and methyl orange",
        "Onion, vanilla essence and clove oil",
        "Phenolphthalein and red cabbage",
        "Hydrangea, Petunia and Geranium",
      ],
      correct: "B",
      topic: "Natural, Synthetic & Olfactory Indicators",
      explanation:
        "Onion, vanilla, and clove oil change their odour in acidic or basic media and are used as olfactory indicators.",
    },
    {
      text: "When two drops of phenolphthalein are added to dilute NaOH solution, the solution turns _____, and upon adding excess dilute HCl it becomes _____.",
      options: [
        "Red; Blue",
        "Pink; Colourless",
        "Yellow; Red",
        "Colourless; Pink",
      ],
      correct: "B",
      topic: "Natural, Synthetic & Olfactory Indicators",
      explanation:
        "Phenolphthalein is pink in basic medium (NaOH) and colourless in neutral/acidic medium.",
    },
    {
      text: "When zinc granules react with dilute sulphuric acid, which gas is evolved and how is it tested?",
      options: [
        "CO2 gas; turns lime water milky",
        "H2 gas; burns with a 'pop' sound when a burning candle is brought near",
        "O2 gas; relights a glowing splint",
        "SO2 gas; pungent smell",
      ],
      correct: "B",
      topic: "Reaction with Metals",
      explanation:
        "Zn + H2SO4 -> ZnSO4 + H2(g). Hydrogen gas bubbles through soap solution and burns with a pop sound.",
    },
    {
      text: "When granulated zinc is warmed with sodium hydroxide (NaOH) solution, hydrogen gas is evolved along with:",
      options: [
        "Sodium oxide (Na2O)",
        "Sodium zincate (Na2ZnO2)",
        "Zinc hydroxide",
        "Sodium hydride",
      ],
      correct: "B",
      topic: "Reaction with Metals",
      explanation:
        "2NaOH(aq) + Zn(s) -> Na2ZnO2(s) (sodium zincate) + H2(g).",
    },
    {
      text: "Why should curd and sour substances NOT be kept in brass and copper vessels?",
      options: [
        "They evaporate quickly",
        "Curd and sour substances contain acids that react with copper/brass to form toxic compounds",
        "Brass melts at room temperature",
        "They turn into base",
      ],
      correct: "B",
      topic: "Reaction with Metals",
      explanation:
        "Acids react with metals (copper and brass, an alloy of Cu and Zn) to produce harmful/toxic metal salts.",
    },
    {
      text: "When dilute HCl is added to sodium carbonate (Na2CO3) or sodium hydrogencarbonate (NaHCO3), the gas evolved turns lime water milky due to the formation of:",
      options: [
        "CaO",
        "White precipitate of CaCO3",
        "Ca(HCO3)2",
        "CaCl2",
      ],
      correct: "B",
      topic: "Reaction with Carbonates & Hydrogencarbonates",
      explanation:
        "CO2 turns lime water [Ca(OH)2] milky due to insoluble white CaCO3(s).",
    },
    {
      text: "What happens when EXCESS carbon dioxide is passed through milky lime water?",
      options: [
        "Milkiness becomes thicker",
        "Milkiness disappears due to formation of water-soluble calcium hydrogencarbonate [Ca(HCO3)2]",
        "It turns blue",
        "Oxygen gas is released",
      ],
      correct: "B",
      topic: "Reaction with Carbonates & Hydrogencarbonates",
      explanation:
        "CaCO3(s) + H2O(l) + CO2(g) -> Ca(HCO3)2(aq) (soluble in water).",
    },
    {
      text: "A solution reacts with crushed egg-shells to give a gas that turns lime-water milky. The solution contains:",
      options: ["NaCl", "HCl", "LiCl", "KCl"],
      correct: "B",
      topic: "Reaction with Carbonates & Hydrogencarbonates",
      explanation:
        "Egg-shells contain calcium carbonate (CaCO3), which reacts with HCl to liberate CO2 gas.",
    },
    {
      text: "When copper(II) oxide (CuO) reacts with dilute HCl in a beaker, the solution becomes blue-green due to the formation of:",
      options: [
        "Copper(II) hydroxide",
        "Copper(II) chloride (CuCl2)",
        "Copper sulphate",
        "Copper carbonate",
      ],
      correct: "B",
      topic: "Metallic & Non-metallic Oxides",
      explanation:
        "CuO + 2HCl -> CuCl2 (blue-green solution) + H2O.",
    },
    {
      text: "Metallic oxides are generally _____ in nature, whereas non-metallic oxides are _____ in nature.",
      options: [
        "Acidic; Basic",
        "Basic; Acidic",
        "Neutral; Amphoteric",
        "Amphoteric; Basic",
      ],
      correct: "B",
      topic: "Metallic & Non-metallic Oxides",
      explanation:
        "Metallic oxides react with acids like bases (basic oxides); non-metallic oxides like CO2 react with bases like acids (acidic oxides).",
    },
    {
      text: "Which equation represents a neutralisation reaction?",
      options: [
        "Zn + 2HCl -> ZnCl2 + H2",
        "NaOH(aq) + HCl(aq) -> NaCl(aq) + H2O(l)",
        "CaCO3 -> CaO + CO2",
        "2Na + 2H2O -> 2NaOH + H2",
      ],
      correct: "B",
      topic: "Neutralisation Reaction",
      explanation:
        "Base + Acid -> Salt + Water is a neutralisation reaction.",
    },
    {
      text: "You are given three test tubes containing distilled water, an acidic solution, and a basic solution, and ONLY red litmus paper. How can you identify all three?",
      options: [
        "Red litmus turns blue in base; then use that blue litmus to test the remaining two (acid turns it red, water shows no change)",
        "Taste all three",
        "Red litmus turns green in acid",
        "Cannot be identified with red litmus alone",
      ],
      correct: "A",
      topic: "Natural, Synthetic & Olfactory Indicators",
      explanation:
        "Dip red litmus in each: the one that turns it blue is basic. Then dip that blue litmus in the other two: acid turns it back to red, distilled water leaves it blue.",
    },
    {
      text: "Limestone, chalk and marble are different natural forms of:",
      options: [
        "Calcium oxide",
        "Calcium hydroxide",
        "Calcium carbonate (CaCO3)",
        "Calcium sulphate",
      ],
      correct: "C",
      topic: "Reaction with Carbonates & Hydrogencarbonates",
      explanation:
        "Limestone, chalk, and marble are all different forms of calcium carbonate (CaCO3).",
    },
  ]
);

const sci10Ch2Topic2 = buildSeedEntry(
  {
    id: "sci10-c2-t2",
    slug: "class-10-science-c2-ph-scale-everyday-life",
    title: "Acids & Bases: Ions in Water, pH Scale & Everyday pH",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering H+(aq)/H3O+ ions, glucose/alcohol conductivity, dry HCl gas, dilution safety, pH scale, and pH in digestion, tooth decay, soil & stings.",
    topics: [
      "H+ / H3O+ & OH– Ions in Water",
      "Dilution of Acids & Bases",
      "pH Scale & Strong vs Weak Acids",
      "Importance of pH in Everyday Life",
      "Naturally Occurring Acids (Table 2.3)",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 2", "pH Scale", "Everyday pH", "Topic Test"],
  },
  [
    {
      text: "Why do aqueous solutions of HCl and H2SO4 conduct electricity, while solutions of glucose and alcohol do NOT?",
      options: [
        "Glucose and alcohol do not contain hydrogen",
        "Acids dissociate in water to produce free H+(aq)/H3O+ ions that carry current, whereas glucose and alcohol do not ionise",
        "Glucose reacts with the bulb",
        "Alcohol evaporates immediately",
      ],
      correct: "B",
      topic: "H+ / H3O+ & OH– Ions in Water",
      explanation:
        "Even though glucose and alcohol contain hydrogen, they do not produce H+ ions in water, so they are neither acidic nor conductive.",
    },
    {
      text: "Why does dry HCl gas NOT change the colour of dry blue litmus paper?",
      options: [
        "HCl gas is basic",
        "Separation of H+ ions from HCl molecules cannot occur in the absence of water",
        "Dry litmus is waterproof",
        "HCl gas is neutral even in water",
      ],
      correct: "B",
      topic: "H+ / H3O+ & OH– Ions in Water",
      explanation:
        "Hydrogen ions are produced only in the presence of water (HCl + H2O -> H3O+ + Cl–). Moist litmus turns red, dry litmus does not.",
    },
    {
      text: "What is an 'alkali'?",
      options: [
        "Any acid soluble in water",
        "A base that dissolves in water",
        "Any insoluble metal oxide",
        "A neutral salt",
      ],
      correct: "B",
      topic: "H+ / H3O+ & OH– Ions in Water",
      explanation:
        "All bases do not dissolve in water; bases that are soluble in water (like NaOH, KOH) are called alkalis.",
    },
    {
      text: "While diluting a concentrated acid (like H2SO4 or HNO3), why must acid ALWAYS be added slowly to water with constant stirring (and never water to acid)?",
      options: [
        "To make it freeze",
        "Mixing acid and water is highly exothermic; adding water to concentrated acid can cause the mixture to splash out, cause burns, or break the glass container",
        "Water is denser than acid",
        "To prevent H2 gas explosion",
      ],
      correct: "B",
      topic: "Dilution of Acids & Bases",
      explanation:
        "Dissolution of concentrated acid in water is strongly exothermic; adding acid slowly to a large volume of water dissipates the heat safely.",
    },
    {
      text: "How is the concentration of hydronium ions (H3O+) per unit volume affected when an acid solution is diluted with water?",
      options: [
        "Increases",
        "Decreases",
        "Remains unchanged",
        "Becomes zero",
      ],
      correct: "B",
      topic: "Dilution of Acids & Bases",
      explanation:
        "Dilution decreases the concentration of H3O+ (or OH–) ions per unit volume.",
    },
    {
      text: "In 'pH', what does the letter 'p' stand for?",
      options: [
        "Power (from German 'potenz')",
        "Proton",
        "Pressure",
        "Percentage",
      ],
      correct: "A",
      topic: "pH Scale & Strong vs Weak Acids",
      explanation:
        "In pH, 'p' stands for 'potenz' in German, meaning power.",
    },
    {
      text: "A solution turns red litmus blue. Its pH is likely to be:",
      options: ["1", "4", "5", "10"],
      correct: "D",
      topic: "pH Scale & Strong vs Weak Acids",
      explanation:
        "Turning red litmus blue indicates a basic solution, which has pH > 7 (here 10).",
    },
    {
      text: "Equal lengths of magnesium ribbons are added to 1M HCl (tube A) and 1M CH3COOH (tube B). In which test tube does fizzing occur more vigorously and why?",
      options: [
        "Tube B, because acetic acid is stronger",
        "Tube A, because HCl is a strong acid and produces more H+ ions than weak acetic acid of the same concentration",
        "Equal fizzing in both",
        "No fizzing in either",
      ],
      correct: "B",
      topic: "pH Scale & Strong vs Weak Acids",
      explanation:
        "HCl ionises completely to produce a much higher concentration of H+ ions than weak CH3COOH.",
    },
    {
      text: "Our body works within a narrow pH range of _____, and rain water is called acid rain when its pH is less than _____.",
      options: [
        "5.0 to 6.0; 7.0",
        "7.0 to 7.8; 5.6",
        "6.5 to 7.5; 5.5",
        "7.5 to 8.5; 4.0",
      ],
      correct: "B",
      topic: "Importance of pH in Everyday Life",
      explanation:
        "Living organisms/human body works within pH 7.0–7.8; rainwater with pH < 5.6 is acid rain.",
    },
    {
      text: "Tooth decay starts when the pH of the mouth falls below:",
      options: ["7.0", "6.5", "5.5", "4.0"],
      correct: "C",
      topic: "Importance of pH in Everyday Life",
      explanation:
        "Tooth enamel (calcium hydroxyapatite) starts corroding when mouth pH drops below 5.5 due to bacterial acid from sugar/food.",
    },
    {
      text: "Which mild base (antacid) is commonly used to neutralise excess HCl produced in the stomach during indigestion?",
      options: [
        "Sodium hydroxide (NaOH)",
        "Magnesium hydroxide [Milk of magnesia, Mg(OH)2]",
        "Acetic acid",
        "Calcium chloride",
      ],
      correct: "B",
      topic: "Importance of pH in Everyday Life",
      explanation:
        "Antacids like Milk of magnesia [Mg(OH)2] or baking soda are mild bases that neutralise excess stomach acid.",
    },
    {
      text: "Which acid is injected by ant sting and stinging hair of nettle leaves (causing burning pain)?",
      options: [
        "Acetic acid",
        "Oxalic acid",
        "Methanoic acid (formic acid)",
        "Tartaric acid",
      ],
      correct: "C",
      topic: "Naturally Occurring Acids (Table 2.3)",
      explanation:
        "Both ant sting and nettle sting secrete methanoic acid; rubbing with baking soda or dock plant leaf (basic) gives relief.",
    },
    {
      text: "Match the natural source with its acid: Vinegar, Tamarind, Tomato, Sour milk (Curd).",
      options: [
        "Acetic, Tartaric, Oxalic, Lactic",
        "Citric, Lactic, Acetic, Oxalic",
        "Oxalic, Acetic, Tartaric, Citric",
        "Tartaric, Citric, Lactic, Methanoic",
      ],
      correct: "A",
      topic: "Naturally Occurring Acids (Table 2.3)",
      explanation:
        "Table 2.3: Vinegar = Acetic acid, Tamarind = Tartaric acid, Tomato = Oxalic acid, Curd = Lactic acid.",
    },
    {
      text: "Under what soil condition would a farmer treat the soil of his fields with quick lime (CaO), slaked lime [Ca(OH)2], or chalk (CaCO3)?",
      options: [
        "When the soil is too basic (alkaline)",
        "When the soil is too acidic",
        "When the soil is neutral",
        "To kill insects only",
      ],
      correct: "B",
      topic: "Importance of pH in Everyday Life",
      explanation:
        "CaO, Ca(OH)2, and CaCO3 are basic substances used to neutralise excessively acidic soil.",
    },
    {
      text: "The thick white and yellowish clouds in the atmosphere of planet Venus are made up of:",
      options: [
        "Hydrochloric acid",
        "Sulphuric acid",
        "Nitric acid",
        "Carbonic acid",
      ],
      correct: "B",
      topic: "Importance of pH in Everyday Life",
      explanation:
        "NCERT Do You Know: The atmosphere of Venus has thick clouds of sulphuric acid.",
    },
  ]
);

const sci10Ch2Topic3 = buildSeedEntry(
  {
    id: "sci10-c2-t3",
    slug: "class-10-science-c2-salts-chlor-alkali-plaster-of-paris",
    title: "Salts: pH of Salts, Chlor-Alkali, Baking/Washing Soda & PoP",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering family & pH of salts, chlor-alkali process, bleaching powder, baking soda/powder, washing soda, and water of crystallisation (CuSO4.5H2O, Gypsum, PoP).",
    topics: [
      "Family & pH of Salts",
      "Chlor-Alkali Process (NaOH, Cl2, H2)",
      "Bleaching Powder & Baking Soda",
      "Washing Soda & Uses",
      "Water of Crystallisation & Plaster of Paris",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 2", "Salts", "Chlor-Alkali", "Plaster of Paris"],
  },
  [
    {
      text: "A salt formed from a STRONG acid and a WEAK base (e.g., NH4Cl or AlCl3) has a pH value:",
      options: [
        "Equal to 7 (neutral)",
        "Less than 7 (acidic)",
        "Greater than 7 (basic)",
        "Equal to 14",
      ],
      correct: "B",
      topic: "Family & pH of Salts",
      explanation:
        "Strong acid + Strong base -> pH 7; Strong acid + Weak base -> pH < 7 (acidic); Strong base + Weak acid -> pH > 7 (basic).",
    },
    {
      text: "In the chlor-alkali process (electrolysis of aqueous NaCl / brine), which products are formed at the ANODE and CATHODE respectively?",
      options: [
        "H2 at anode; Cl2 at cathode",
        "Cl2 gas at anode; H2 gas at cathode (and NaOH near cathode)",
        "NaOH at anode; HCl at cathode",
        "O2 at anode; Na at cathode",
      ],
      correct: "B",
      topic: "Chlor-Alkali Process (NaOH, Cl2, H2)",
      explanation:
        "2NaCl(aq) + 2H2O(l) -> 2NaOH(aq) + Cl2(g) [anode] + H2(g) [cathode].",
    },
    {
      text: "Bleaching powder [represented as Ca(ClO)2] is manufactured by the action of chlorine gas on:",
      options: [
        "Limestone (CaCO3)",
        "Dry slaked lime [Ca(OH)2]",
        "Quick lime (CaO)",
        "Gypsum",
      ],
      correct: "B",
      topic: "Bleaching Powder & Baking Soda",
      explanation:
        "2Ca(OH)2 + 2Cl2 -> Ca(ClO)2 + CaCl2 + 2H2O.",
    },
    {
      text: "Which of the following is NOT a use of bleaching powder?",
      options: [
        "Bleaching cotton/linen in textile industry and wood pulp in paper factories",
        "Disinfecting drinking water",
        "Oxidising agent in chemical industries",
        "Removing permanent hardness of water",
      ],
      correct: "D",
      topic: "Bleaching Powder & Baking Soda",
      explanation:
        "Removing permanent hardness of water is a use of washing soda (Na2CO3.10H2O), not bleaching powder.",
    },
    {
      text: "Baking soda (NaHCO3) is produced using NaCl, H2O, CO2 and NH3. What happens when baking soda is heated during cooking?",
      options: [
        "2NaHCO3 --(Heat)--> Na2CO3 + H2O + CO2",
        "NaHCO3 --(Heat)--> NaOH + CO2",
        "2NaHCO3 --(Heat)--> Na2O + H2O + 2CO2",
        "No reaction occurs",
      ],
      correct: "A",
      topic: "Bleaching Powder & Baking Soda",
      explanation:
        "Heating NaHCO3 produces sodium carbonate, water, and CO2 gas.",
    },
    {
      text: "Baking powder is a mixture of:",
      options: [
        "Baking soda (NaHCO3) and washing soda",
        "Baking soda (NaHCO3) and a mild edible acid such as tartaric acid",
        "Sodium carbonate and HCl",
        "Calcium hydroxide and tartaric acid",
      ],
      correct: "B",
      topic: "Bleaching Powder & Baking Soda",
      explanation:
        "When baking powder is heated or mixed in water, tartaric acid provides H+ to react with NaHCO3, releasing CO2 that makes bread/cake soft and spongy.",
    },
    {
      text: "Which sodium compound is used in soda-acid fire extinguishers and as an antacid?",
      options: [
        "Sodium chloride (NaCl)",
        "Sodium hydrogencarbonate (NaHCO3)",
        "Sodium hydroxide (NaOH)",
        "Sodium sulphate (Na2SO4)",
      ],
      correct: "B",
      topic: "Bleaching Powder & Baking Soda",
      explanation:
        "NaHCO3 is a mild non-corrosive basic salt used in antacids and soda-acid fire extinguishers.",
    },
    {
      text: "What is the chemical formula of washing soda, and how is it obtained from sodium carbonate?",
      options: [
        "Na2CO3.2H2O; by heating",
        "Na2CO3.10H2O; by recrystallisation of sodium carbonate",
        "NaHCO3.10H2O; by electrolysis",
        "Na2CO3.5H2O; by oxidation",
      ],
      correct: "B",
      topic: "Washing Soda & Uses",
      explanation:
        "Na2CO3 + 10H2O -> Na2CO3.10H2O (recrystallisation of sodium carbonate).",
    },
    {
      text: "Which sodium compound is used in glass, soap, and paper industries, in the manufacture of borax, and for removing permanent hardness of water?",
      options: [
        "Sodium chloride",
        "Sodium carbonate / Washing soda (Na2CO3.10H2O)",
        "Sodium hydrogencarbonate",
        "Sodium nitrate",
      ],
      correct: "B",
      topic: "Washing Soda & Uses",
      explanation:
        "All four are listed in NCERT under Uses of washing soda.",
    },
    {
      text: "When blue copper sulphate crystals (CuSO4.5H2O) are heated in a dry boiling tube:",
      options: [
        "They melt into a blue liquid",
        "Water droplets appear on the tube and the salt turns white; adding water restores the blue colour",
        "They turn black permanently",
        "SO2 gas is evolved immediately",
      ],
      correct: "B",
      topic: "Water of Crystallisation & Plaster of Paris",
      explanation:
        "Heating removes the 5 molecules of water of crystallisation, leaving white anhydrous CuSO4; adding 2–3 drops of water restores the blue colour.",
    },
    {
      text: "What is the chemical formula of Gypsum, and what is formed when gypsum is heated at 373 K?",
      options: [
        "CaSO4.2H2O -> forms Plaster of Paris (CaSO4.1/2 H2O)",
        "CaSO4.5H2O -> forms CaO",
        "CaSO4.1/2 H2O -> forms Gypsum",
        "Na2CO3.10H2O -> forms Na2CO3",
      ],
      correct: "A",
      topic: "Water of Crystallisation & Plaster of Paris",
      explanation:
        "Heating gypsum (CaSO4.2H2O) at 373 K loses 1.5 H2O to form calcium sulphate hemihydrate (CaSO4.1/2 H2O), Plaster of Paris.",
    },
    {
      text: "In Plaster of Paris (CaSO4.1/2 H2O), why is 'half a water molecule' written as water of crystallisation?",
      options: [
        "Water molecules are split into H and O",
        "Two formula units of CaSO4 share one molecule of water",
        "It is an approximation",
        "Only half of the sample is hydrated",
      ],
      correct: "B",
      topic: "Water of Crystallisation & Plaster of Paris",
      explanation:
        "Two formula units of CaSO4 share one H2O molecule, represented per CaSO4 as CaSO4.1/2 H2O.",
    },
    {
      text: "Why should Plaster of Paris be stored in a moisture-proof container?",
      options: [
        "It evaporates in air",
        "In presence of moisture, Plaster of Paris absorbs water and sets into a hard solid mass (gypsum), becoming useless",
        "It catches fire",
        "It dissolves in air",
      ],
      correct: "B",
      topic: "Water of Crystallisation & Plaster of Paris",
      explanation:
        "CaSO4.1/2 H2O + 1.5 H2O -> CaSO4.2H2O (hard solid gypsum).",
    },
    {
      text: "What does 'rock salt' refer to?",
      options: [
        "Pure white table salt from sea water",
        "Deposits of solid salt (large crystals, often brown due to impurities) mined like coal from dried-up ancient seas",
        "Calcium carbonate rocks",
        "Gypsum crystals",
      ],
      correct: "B",
      topic: "Family & pH of Salts",
      explanation:
        "Beds of rock salt formed when ancient seas dried up; they are brown due to impurities and mined like coal.",
    },
    {
      text: "How many water molecules are present as water of crystallisation in one formula unit of hydrated copper sulphate?",
      options: ["2", "5", "7", "10"],
      correct: "B",
      topic: "Water of Crystallisation & Plaster of Paris",
      explanation:
        "Hydrated copper sulphate is CuSO4.5H2O (5 water molecules).",
    },
  ]
);

const sci10Ch2Chapter = buildSeedEntry(
  {
    id: "sci10-c2-ch",
    slug: "class-10-science-c2-complete-chapter-test",
    title: "Chapter 2 Complete Test: Acids, Bases and Salts",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Class 10 Chapter 2 test covering indicators, acid/base reactions, pH scale, everyday pH, salts, chlor-alkali, and water of crystallisation.",
    topics: [
      "Indicators & Properties",
      "Ions & Dilution",
      "pH Scale & Everyday Life",
      "Salts & Chlor-Alkali",
      "Water of Crystallisation",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 2", "Chapter Test", "Acids Bases Salts"],
  },
  [
    {
      text: "Which of the following flowers can be used as natural acid-base indicators?",
      options: [
        "Rose and Lily",
        "Hydrangea, Petunia and Geranium",
        "Sunflower and Marigold",
        "Jasmine and Lotus",
      ],
      correct: "B",
      topic: "Indicators & Properties",
      explanation:
        "Coloured petals of Hydrangea, Petunia, and Geranium act as natural acid-base indicators.",
    },
    {
      text: "10 mL of NaOH solution is completely neutralised by 8 mL of a given HCl solution. If we take 20 mL of the same NaOH solution, how much of the same HCl solution is required?",
      options: ["4 mL", "8 mL", "12 mL", "16 mL"],
      correct: "D",
      topic: "Indicators & Properties",
      explanation:
        "Doubling the volume of NaOH (from 10 mL to 20 mL) requires double the volume of HCl: 8 × 2 = 16 mL.",
    },
    {
      text: "Which type of medicine is used for treating indigestion?",
      options: ["Antibiotic", "Analgesic", "Antacid", "Antiseptic"],
      correct: "C",
      topic: "pH Scale & Everyday Life",
      explanation:
        "Antacids (mild bases like Mg(OH)2) neutralise excess stomach acid.",
    },
    {
      text: "Why does distilled water NOT conduct electricity, whereas rain water does?",
      options: [
        "Distilled water has no ions; rain water dissolves atmospheric gases (like CO2 forming carbonic acid) producing H+ and other ions",
        "Rain water is warmer",
        "Distilled water is basic",
        "Rain water contains pure H2O only",
      ],
      correct: "A",
      topic: "Ions & Dilution",
      explanation:
        "Pure distilled water lacks ions; rain water contains dissolved acidic gases/impurities that form ions.",
    },
    {
      text: "Five solutions A, B, C, D and E showed pH 4, 1, 11, 7 and 9 respectively. Which solution is strongly alkaline and which is strongly acidic?",
      options: [
        "Strongly alkaline: C (pH 11); Strongly acidic: B (pH 1)",
        "Strongly alkaline: E (pH 9); Strongly acidic: A (pH 4)",
        "Strongly alkaline: D (pH 7); Strongly acidic: B (pH 1)",
        "Strongly alkaline: B (pH 1); Strongly acidic: C (pH 11)",
      ],
      correct: "A",
      topic: "pH Scale & Everyday Life",
      explanation:
        "pH 11 is strongly alkaline, pH 9 weakly alkaline, pH 7 neutral, pH 4 weakly acidic, pH 1 strongly acidic.",
    },
    {
      text: "Arrange the above five pH values (4, 1, 11, 7, 9) in INCREASING order of hydrogen-ion [H+(aq)] concentration:",
      options: [
        "1 < 4 < 7 < 9 < 11",
        "11 < 9 < 7 < 4 < 1",
        "7 < 4 < 1 < 9 < 11",
        "11 < 7 < 9 < 4 < 1",
      ],
      correct: "B",
      topic: "pH Scale & Everyday Life",
      explanation:
        "Higher pH means lower H+ concentration; thus increasing [H+] order is pH 11 < 9 < 7 < 4 < 1.",
    },
    {
      text: "Fresh milk has a pH of 6. How does the pH change as it turns into curd?",
      options: [
        "pH increases above 7",
        "pH decreases (becomes more acidic) due to formation of lactic acid",
        "pH stays 6",
        "pH becomes 14",
      ],
      correct: "B",
      topic: "pH Scale & Everyday Life",
      explanation:
        "Lactobacillus converts lactose into lactic acid, lowering the pH below 6.",
    },
    {
      text: "A milkman adds a very small amount of baking soda to fresh milk to shift its pH from 6 to slightly alkaline. Why does this milk take a long time to set as curd?",
      options: [
        "Baking soda kills all bacteria",
        "The lactic acid produced first has to neutralise the added baking soda before the pH can drop enough to curdle milk",
        "Baking soda freezes the milk",
        "It increases water content",
      ],
      correct: "B",
      topic: "pH Scale & Everyday Life",
      explanation:
        "Adding baking soda prevents milk from turning sour quickly; setting curd takes longer because acid must first neutralise the alkali.",
    },
    {
      text: "Do basic solutions also contain H+(aq) ions? If yes, why are they basic?",
      options: [
        "No, basic solutions have zero H+ ions",
        "Yes, they have H+(aq) ions, but the concentration of OH–(aq) ions is much greater than H+(aq) ions",
        "Yes, and [H+] > [OH–]",
        "Only if heated",
      ],
      correct: "B",
      topic: "Ions & Dilution",
      explanation:
        "All aqueous solutions contain both H+ and OH– ions; in basic solutions [OH–] > [H+].",
    },
    {
      text: "What is the approximate pH of human blood / pure water, gastric juice, lemon juice, and milk of magnesia respectively (Fig. 2.7)?",
      options: [
        "7.4, 1.2, 2.2, 10",
        "1.2, 7.4, 10, 2.2",
        "10, 2.2, 1.2, 7.4",
        "7.0, 5.5, 4.0, 14",
      ],
      correct: "A",
      topic: "pH Scale & Everyday Life",
      explanation:
        "NCERT Fig 2.7: Gastric juice ~1.2, Lemon juice ~2.2, Pure water/blood ~7.4, Milk of magnesia ~10, NaOH ~14.",
    },
    {
      text: "Which acid is present in Lemon and Orange?",
      options: ["Tartaric acid", "Citric acid", "Oxalic acid", "Lactic acid"],
      correct: "B",
      topic: "pH Scale & Everyday Life",
      explanation:
        "Both oranges and lemons contain citric acid.",
    },
    {
      text: "What is the chemical composition of tooth enamel (the hardest substance in the human body)?",
      options: [
        "Calcium carbonate",
        "Calcium hydroxyapatite (crystalline form of calcium phosphate)",
        "Calcium oxide",
        "Magnesium hydroxide",
      ],
      correct: "B",
      topic: "pH Scale & Everyday Life",
      explanation:
        "Tooth enamel is made of calcium hydroxyapatite, a crystalline form of calcium phosphate.",
    },
    {
      text: "In Activity 2.9 (preparation of HCl gas from solid NaCl + conc. H2SO4), if the climate is very humid, the gas is passed through a guard tube containing:",
      options: [
        "Anhydrous calcium chloride (to dry the gas)",
        "Sodium hydroxide",
        "Copper sulphate",
        "Dilute HCl",
      ],
      correct: "A",
      topic: "Ions & Dilution",
      explanation:
        "Calcium chloride in a drying/guard tube absorbs moisture so dry HCl gas can be tested.",
    },
    {
      text: "Which of the following is NOT an acidic salt (pH < 7)?",
      options: [
        "Ammonium chloride (NH4Cl)",
        "Aluminium chloride (AlCl3)",
        "Sodium carbonate (Na2CO3)",
        "Copper sulphate (CuSO4)",
      ],
      correct: "C",
      topic: "Salts & Chlor-Alkali",
      explanation:
        "Na2CO3 is formed from strong base (NaOH) and weak acid (H2CO3), so it is a basic salt (pH > 7).",
    },
    {
      text: "In the chlor-alkali process, which product is used for water treatment, swimming pools, PVC, disinfectants, CFCs, and pesticides?",
      options: ["Hydrogen (H2)", "Chlorine (Cl2)", "Sodium hydroxide (NaOH)", "Brine"],
      correct: "B",
      topic: "Salts & Chlor-Alkali",
      explanation:
        "NCERT Fig 2.8 lists Cl2 for water treatment, swimming pools, PVC, disinfectants, CFCs, and pesticides.",
    },
    {
      text: "In the chlor-alkali process, which product is used for de-greasing metals, soaps and detergents, paper making, and artificial fibres?",
      options: ["Cl2", "H2", "NaOH", "NaCl"],
      correct: "C",
      topic: "Salts & Chlor-Alkali",
      explanation:
        "NaOH is used for de-greasing metals, soaps/detergents, paper making, and artificial fibres.",
    },
    {
      text: "What happens when a solution of sodium hydrogencarbonate (NaHCO3) is heated?",
      options: [
        "It gives sodium carbonate (Na2CO3), water, and carbon dioxide",
        "It gives sodium chloride",
        "It gives sodium hydroxide and H2",
        "Nothing happens",
      ],
      correct: "A",
      topic: "Salts & Chlor-Alkali",
      explanation:
        "2NaHCO3 --(Heat)--> Na2CO3 + H2O + CO2.",
    },
    {
      text: "What is the common name of Ca(ClO)2?",
      options: [
        "Baking soda",
        "Washing soda",
        "Bleaching powder",
        "Plaster of Paris",
      ],
      correct: "C",
      topic: "Salts & Chlor-Alkali",
      explanation:
        "Bleaching powder is represented as Ca(ClO)2.",
    },
    {
      text: "Which reaction represents the setting of Plaster of Paris with water?",
      options: [
        "CaSO4.2H2O -> CaSO4.1/2 H2O + 1.5 H2O",
        "CaSO4.1/2 H2O + 1.5 H2O -> CaSO4.2H2O (Gypsum)",
        "CaO + H2O -> Ca(OH)2",
        "Na2CO3 + 10H2O -> Na2CO3.10H2O",
      ],
      correct: "B",
      topic: "Water of Crystallisation",
      explanation:
        "Plaster of Paris reacts with 1.5 molecules of water to form hard gypsum (CaSO4.2H2O).",
    },
    {
      text: "In a soda-acid fire extinguisher (Fig. 2.10), which two chemicals react when the wash-bottle is tilted?",
      options: [
        "Sodium chloride and HCl",
        "Sodium hydrogencarbonate (NaHCO3) solution and dilute sulphuric acid (H2SO4)",
        "Calcium carbonate and NaOH",
        "Bleaching powder and water",
      ],
      correct: "B",
      topic: "Salts & Chlor-Alkali",
      explanation:
        "Dilute H2SO4 reacts with NaHCO3 to produce CO2 gas/discharge that extinguishes the fire.",
    },
    {
      text: "Which of the following pairs of salts belong to the family of 'sodium salts'?",
      options: [
        "NaCl and KCl",
        "NaCl and Na2SO4",
        "CaSO4 and MgSO4",
        "K2SO4 and NH4Cl",
      ],
      correct: "B",
      topic: "Salts & Chlor-Alkali",
      explanation:
        "Salts having the same positive radical (Na+) belong to the family of sodium salts.",
    },
    {
      text: "What happens when dilute HCl is added to aluminium powder or iron filings?",
      options: [
        "Chlorine gas is evolved",
        "Hydrogen gas is evolved along with the metal chloride salt",
        "CO2 gas is evolved",
        "No reaction occurs",
      ],
      correct: "B",
      topic: "Indicators & Properties",
      explanation:
        "Active metals react with dilute HCl to give metal chloride + H2 gas.",
    },
    {
      text: "When a base reacts with a non-metallic oxide (e.g., Ca(OH)2 + CO2), salt and water are formed. This proves that non-metallic oxides are:",
      options: ["Basic", "Acidic", "Neutral", "Amphoteric"],
      correct: "B",
      topic: "Indicators & Properties",
      explanation:
        "Reaction with a base to form salt and water mirrors an acid-base neutralisation, showing non-metallic oxides are acidic.",
    },
    {
      text: "Does '10H2O' in washing soda (Na2CO3.10H2O) make the crystals wet to touch?",
      options: [
        "Yes, it is a liquid paste",
        "No, it is fixed water of crystallisation bound inside the dry crystal lattice",
        "Only in summer",
        "Yes, it drips water",
      ],
      correct: "B",
      topic: "Water of Crystallisation",
      explanation:
        "Water of crystallisation is chemically bound in fixed proportion inside the crystal structure, so the crystals appear dry.",
    },
    {
      text: "When a person suffers from acidity after overeating, which home remedy should be suggested?",
      options: [
        "Lemon juice",
        "Vinegar",
        "Baking soda solution (mild base)",
        "Salt water",
      ],
      correct: "C",
      topic: "pH Scale & Everyday Life",
      explanation:
        "Baking soda is basic and neutralises excess stomach acid, whereas lemon juice and vinegar are acidic.",
    },
  ]
);

export const SCI10_CH2_TESTS: SeedTestEntry[] = [
  sci10Ch2Topic1,
  sci10Ch2Topic2,
  sci10Ch2Topic3,
  sci10Ch2Chapter,
];
