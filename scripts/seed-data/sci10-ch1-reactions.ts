import { buildSeedEntry, type SeedTestEntry } from "./types";

const sci10Ch1Topic1 = buildSeedEntry(
  {
    id: "sci10-c1-t1",
    slug: "class-10-science-c1-chemical-equations-balancing",
    title: "Chemical Reactions: Observations, Equations & Balancing",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering signs of a chemical reaction, word equations, skeletal vs balanced equations, law of conservation of mass, and state symbols.",
    topics: [
      "Signs of a Chemical Reaction",
      "Magnesium Ribbon & Lead Nitrate Activities",
      "Skeletal vs Balanced Equations",
      "Hit-and-Trial Balancing",
      "Physical States & Reaction Conditions",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 1", "Balancing Equations", "Topic Test"],
  },
  [
    {
      text: "Why should a magnesium ribbon be cleaned with sandpaper before burning in air?",
      options: [
        "To make it shiny for appearance",
        "To remove the protective layer of basic magnesium oxide/carbonate formed on its surface",
        "To increase its weight",
        "To cool it down",
      ],
      correct: "B",
      topic: "Magnesium Ribbon & Lead Nitrate Activities",
      explanation:
        "Magnesium reacts with oxygen/moisture in air to form a layer of magnesium oxide on its surface; rubbing with sandpaper removes it so the ribbon burns easily.",
    },
    {
      text: "When magnesium ribbon is burnt in air, it burns with a dazzling white flame and forms a white powder of:",
      options: [
        "Magnesium hydroxide",
        "Magnesium oxide (MgO)",
        "Magnesium carbonate",
        "Magnesium nitrate",
      ],
      correct: "B",
      topic: "Magnesium Ribbon & Lead Nitrate Activities",
      explanation:
        "2Mg(s) + O2(g) -> 2MgO(s) (white powder).",
    },
    {
      text: "When potassium iodide (KI) solution is added to lead nitrate [Pb(NO3)2] solution, what is observed?",
      options: [
        "A white precipitate of KNO3",
        "A yellow precipitate of lead iodide (PbI2)",
        "Evolution of brown fumes",
        "No reaction",
      ],
      correct: "B",
      topic: "Magnesium Ribbon & Lead Nitrate Activities",
      explanation:
        "Pb(NO3)2(aq) + 2KI(aq) -> PbI2(s) (yellow precipitate) + 2KNO3(aq).",
    },
    {
      text: "Which of the following observations helps determine that a chemical reaction has taken place?",
      options: [
        "Change in state or colour",
        "Evolution of a gas",
        "Change in temperature",
        "All of the above",
      ],
      correct: "D",
      topic: "Signs of a Chemical Reaction",
      explanation:
        "Change in state, change in colour, evolution of a gas, and change in temperature are all indicators of a chemical reaction.",
    },
    {
      text: "When dilute sulphuric acid is added to zinc granules in a conical flask, what happens?",
      options: [
        "Oxygen gas is evolved and flask becomes cold",
        "Hydrogen gas is evolved and the flask becomes warm (exothermic)",
        "Chlorine gas is evolved",
        "No gas is evolved",
      ],
      correct: "B",
      topic: "Signs of a Chemical Reaction",
      explanation:
        "Zn(s) + H2SO4(aq) -> ZnSO4(aq) + H2(g) + heat.",
    },
    {
      text: "An unbalanced chemical equation (such as Mg + O2 -> MgO) is called a:",
      options: [
        "Word equation",
        "Skeletal chemical equation",
        "Ionic equation",
        "Balanced equation",
      ],
      correct: "B",
      topic: "Skeletal vs Balanced Equations",
      explanation:
        "An unbalanced equation showing only the formulae of reactants and products is called a skeletal chemical equation.",
    },
    {
      text: "Chemical equations must be balanced to satisfy the:",
      options: [
        "Law of constant proportions",
        "Law of conservation of mass",
        "Avogadro's law",
        "Law of multiple proportions",
      ],
      correct: "B",
      topic: "Skeletal vs Balanced Equations",
      explanation:
        "Matter can neither be created nor destroyed in a chemical reaction, so the number of atoms of each element must be equal on both sides.",
    },
    {
      text: "In the balanced equation a Fe(s) + b H2O(g) -> Fe3O4(s) + c H2(g), what are the values of a, b, and c?",
      options: [
        "a = 3, b = 4, c = 4",
        "a = 2, b = 3, c = 3",
        "a = 3, b = 2, c = 2",
        "a = 1, b = 4, c = 4",
      ],
      correct: "A",
      topic: "Hit-and-Trial Balancing",
      explanation:
        "3Fe(s) + 4H2O(g) -> Fe3O4(s) + 4H2(g).",
    },
    {
      text: "In the equation 3Fe(s) + 4H2O(g) -> Fe3O4(s) + 4H2(g), why is (g) written after H2O?",
      options: [
        "Water is a liquid at room temperature",
        "To indicate that water is used in the form of steam",
        "Water is dissolved in acid",
        "It is a printing error",
      ],
      correct: "B",
      topic: "Physical States & Reaction Conditions",
      explanation:
        "The symbol (g) with H2O indicates that water is used in the gaseous form (steam).",
    },
    {
      text: "What does the symbol '(aq)' represent in a chemical equation?",
      options: [
        "A solid precipitate",
        "A substance dissolved in water (aqueous solution)",
        "A pure liquid",
        "A gas",
      ],
      correct: "B",
      topic: "Physical States & Reaction Conditions",
      explanation:
        "The word aqueous (aq) is written if the reactant or product is present as a solution in water.",
    },
    {
      text: "In the synthesis of methanol from CO(g) and 2H2(g), what pressure condition is written above the arrow in NCERT?",
      options: ["1 atm", "100 atm", "340 atm", "760 atm"],
      correct: "C",
      topic: "Physical States & Reaction Conditions",
      explanation:
        "CO(g) + 2H2(g) --(340 atm)--> CH3OH(l).",
    },
    {
      text: "What are the balanced coefficients for: _ HNO3 + _ Ca(OH)2 -> _ Ca(NO3)2 + _ H2O?",
      options: [
        "1, 1, 1, 1",
        "2, 1, 1, 2",
        "2, 2, 1, 2",
        "1, 2, 1, 2",
      ],
      correct: "B",
      topic: "Hit-and-Trial Balancing",
      explanation:
        "2HNO3 + Ca(OH)2 -> Ca(NO3)2 + 2H2O.",
    },
    {
      text: "Which is the correct balanced equation for: Barium chloride + Aluminium sulphate -> Barium sulphate + Aluminium chloride?",
      options: [
        "BaCl2 + Al2(SO4)3 -> BaSO4 + AlCl3",
        "3BaCl2 + Al2(SO4)3 -> 3BaSO4 + 2AlCl3",
        "2BaCl2 + Al2(SO4)3 -> 2BaSO4 + 2AlCl3",
        "3BaCl2 + 2Al2(SO4)3 -> 3BaSO4 + 4AlCl3",
      ],
      correct: "B",
      topic: "Hit-and-Trial Balancing",
      explanation:
        "3BaCl2 + Al2(SO4)3 -> 3BaSO4 + 2AlCl3 balances 3 Ba, 6 Cl, 2 Al, and 3 SO4 groups.",
    },
    {
      text: "While balancing a chemical equation, why must we NEVER alter the subscripts inside a chemical formula (e.g., changing H2O to H2O4)?",
      options: [
        "It makes the equation too long",
        "Altering subscripts changes the chemical identity of the substance itself",
        "Subscripts cannot be multiplied",
        "It violates state symbols",
      ],
      correct: "B",
      topic: "Hit-and-Trial Balancing",
      explanation:
        "We can only change stoichiometric coefficients in front of formulae, never the subscripts inside the formula boxes.",
    },
    {
      text: "In the photosynthesis equation 6CO2(aq) + 12H2O(l) -> C6H12O6(aq) + 6O2(aq) + 6H2O(l), what conditions are written above and below the arrow?",
      options: [
        "Heat and Pressure",
        "Sunlight and Chlorophyll",
        "340 atm and Catalyst",
        "Electricity",
      ],
      correct: "B",
      topic: "Physical States & Reaction Conditions",
      explanation:
        "Sunlight (above) and Chlorophyll (below) are required for photosynthesis.",
    },
  ]
);

const sci10Ch1Topic2 = buildSeedEntry(
  {
    id: "sci10-c1-t2",
    slug: "class-10-science-c1-types-of-chemical-reactions",
    title: "Types of Chemical Reactions: Combination, Decomposition & Displacement",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering combination & exothermic reactions, thermal/electrolytic/photolytic decomposition, endothermic reactions, displacement, and double displacement.",
    topics: [
      "Combination & Exothermic Reactions",
      "Thermal Decomposition (FeSO4, CaCO3, Pb(NO3)2)",
      "Electrolytic & Photolytic Decomposition",
      "Displacement Reactions",
      "Double Displacement & Precipitation",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 1", "Types of Reactions", "Topic Test"],
  },
  [
    {
      text: "Quick lime (CaO) reacts vigorously with water to produce slaked lime [Ca(OH)2] and heat. This is an example of:",
      options: [
        "Endothermic decomposition reaction",
        "Combination and exothermic reaction",
        "Double displacement reaction",
        "Photolytic reaction",
      ],
      correct: "B",
      topic: "Combination & Exothermic Reactions",
      explanation:
        "Two reactants (CaO + H2O) combine to form a single product Ca(OH)2 with release of heat.",
    },
    {
      text: "During whitewashing, a solution of slaked lime [Ca(OH)2] reacts slowly with CO2 in air to give a shiny finish on walls due to the formation of:",
      options: [
        "Calcium oxide (CaO)",
        "Calcium carbonate (CaCO3)",
        "Calcium chloride (CaCl2)",
        "Calcium bicarbonate",
      ],
      correct: "B",
      topic: "Combination & Exothermic Reactions",
      explanation:
        "Ca(OH)2(aq) + CO2(g) -> CaCO3(s) + H2O(l). Marble also has the formula CaCO3.",
    },
    {
      text: "Why is respiration considered an exothermic process?",
      options: [
        "It absorbs heat from surroundings",
        "Glucose combines with oxygen in cells to form CO2, H2O, and releases energy",
        "It requires sunlight",
        "It breaks down water",
      ],
      correct: "B",
      topic: "Combination & Exothermic Reactions",
      explanation:
        "C6H12O6(aq) + 6O2(aq) -> 6CO2(aq) + 6H2O(l) + energy.",
    },
    {
      text: "When green ferrous sulphate crystals (FeSO4.7H2O) are heated strongly in a boiling tube, the products formed are:",
      options: [
        "FeO, SO2 and H2O",
        "Ferric oxide (Fe2O3), sulphur dioxide (SO2) and sulphur trioxide (SO3)",
        "FeS and O2",
        "Fe(OH)3 and H2SO4",
      ],
      correct: "B",
      topic: "Thermal Decomposition (FeSO4, CaCO3, Pb(NO3)2)",
      explanation:
        "2FeSO4(s) --(Heat)--> Fe2O3(s) + SO2(g) + SO3(g) (characteristic smell of burning sulphur).",
    },
    {
      text: "Heating lead nitrate [Pb(NO3)2] powder in a boiling tube produces brown fumes of:",
      options: [
        "Oxygen (O2)",
        "Nitrogen dioxide (NO2)",
        "Nitrous oxide (N2O)",
        "Lead oxide (PbO)",
      ],
      correct: "B",
      topic: "Thermal Decomposition (FeSO4, CaCO3, Pb(NO3)2)",
      explanation:
        "2Pb(NO3)2(s) --(Heat)--> 2PbO(s) + 4NO2(g) (brown fumes) + O2(g).",
    },
    {
      text: "During electrolysis of acidified water, why is the volume of gas collected in one test tube double the volume collected in the other?",
      options: [
        "Oxygen is twice as heavy as hydrogen",
        "Water (H2O) contains hydrogen and oxygen in 2:1 ratio by volume; H2 is double the volume of O2",
        "CO2 dissolves in water",
        "Sulphuric acid decomposes to H2",
      ],
      correct: "B",
      topic: "Electrolytic & Photolytic Decomposition",
      explanation:
        "2H2O(l) -> 2H2(g) + O2(g); 2 volumes of H2 are collected at the cathode for every 1 volume of O2 at the anode.",
    },
    {
      text: "White silver chloride (AgCl) turns grey in sunlight due to:",
      options: [
        "Oxidation to Ag2O",
        "Photolytic decomposition into silver metal (grey) and chlorine gas",
        "Absorption of moisture",
        "Reaction with nitrogen",
      ],
      correct: "B",
      topic: "Electrolytic & Photolytic Decomposition",
      explanation:
        "2AgCl(s) --(Sunlight)--> 2Ag(s) + Cl2(g). Both AgCl and AgBr are used in black-and-white photography.",
    },
    {
      text: "When 2 g of barium hydroxide is mixed with 1 g of ammonium chloride in a test tube, the bottom of the test tube feels cold. This reaction is:",
      options: [
        "Exothermic",
        "Endothermic (absorbs heat energy)",
        "Combustion",
        "Neutralisation",
      ],
      correct: "B",
      topic: "Electrolytic & Photolytic Decomposition",
      explanation:
        "Reactions in which energy is absorbed from the surroundings are called endothermic reactions.",
    },
    {
      text: "When clean iron nails are dipped in blue copper sulphate solution for 20 minutes, what is observed?",
      options: [
        "Solution turns dark blue and nails remain silver",
        "Iron nails become brownish (copper deposit) and blue colour of CuSO4 fades to pale green (FeSO4)",
        "No reaction occurs",
        "Hydrogen gas is evolved",
      ],
      correct: "B",
      topic: "Displacement Reactions",
      explanation:
        "Fe(s) + CuSO4(aq) -> FeSO4(aq) + Cu(s). Iron is more reactive than copper and displaces it.",
    },
    {
      text: "The reaction Fe2O3 + 2Al -> Al2O3 + 2Fe is an example of a:",
      options: [
        "Combination reaction",
        "Double displacement reaction",
        "Decomposition reaction",
        "Displacement reaction",
      ],
      correct: "D",
      topic: "Displacement Reactions",
      explanation:
        "Aluminium displaces iron from iron(III) oxide; this is a single displacement reaction.",
    },
    {
      text: "When sodium sulphate (Na2SO4) solution is mixed with barium chloride (BaCl2) solution, a white precipitate is formed. Name the precipitate:",
      options: [
        "Sodium chloride (NaCl)",
        "Barium sulphate (BaSO4)",
        "Barium sulphide (BaS)",
        "Sodium sulphite",
      ],
      correct: "B",
      topic: "Double Displacement & Precipitation",
      explanation:
        "Na2SO4(aq) + BaCl2(aq) -> BaSO4(s) (white precipitate) + 2NaCl(aq).",
    },
    {
      text: "Reactions in which there is an exchange of ions between the reactants are called:",
      options: [
        "Combination reactions",
        "Decomposition reactions",
        "Double displacement reactions",
        "Thermal reactions",
      ],
      correct: "C",
      topic: "Double Displacement & Precipitation",
      explanation:
        "Double displacement reactions involve exchange of ions (e.g., Ba2+ and SO4^2- forming BaSO4).",
    },
    {
      text: "In the refining of silver, recovery of silver from silver nitrate solution involves displacement by copper metal. Which balanced equation represents this?",
      options: [
        "Cu + AgNO3 -> CuNO3 + Ag",
        "Cu(s) + 2AgNO3(aq) -> Cu(NO3)2(aq) + 2Ag(s)",
        "2Cu + AgNO3 -> Cu2NO3 + Ag",
        "Ag + Cu(NO3)2 -> AgNO3 + Cu",
      ],
      correct: "B",
      topic: "Displacement Reactions",
      explanation:
        "Copper displaces silver from AgNO3 solution to form Cu(NO3)2 and pure silver.",
    },
    {
      text: "Which of the following is an example of thermal decomposition used in the manufacture of cement?",
      options: [
        "2AgBr -> 2Ag + Br2",
        "CaCO3(s) --(Heat)--> CaO(s) + CO2(g)",
        "2H2O -> 2H2 + O2",
        "C + O2 -> CO2",
      ],
      correct: "B",
      topic: "Thermal Decomposition (FeSO4, CaCO3, Pb(NO3)2)",
      explanation:
        "Limestone (CaCO3) decomposes on heating to quick lime (CaO), which is used in cement manufacture.",
    },
    {
      text: "Why are decomposition reactions called the opposite of combination reactions?",
      options: [
        "They always occur in dark",
        "In combination, two or more substances combine to form one product; in decomposition, a single reactant breaks down into two or more simpler products",
        "Decomposition is always exothermic",
        "Both produce the same gas",
      ],
      correct: "B",
      topic: "Thermal Decomposition (FeSO4, CaCO3, Pb(NO3)2)",
      explanation:
        "Combination forms one product from multiple reactants, whereas decomposition breaks one reactant into multiple products.",
    },
  ]
);

const sci10Ch1Topic3 = buildSeedEntry(
  {
    id: "sci10-c1-t3",
    slug: "class-10-science-c1-redox-corrosion-rancidity",
    title: "Chemical Reactions: Redox, Corrosion & Rancidity",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering oxidation & reduction in terms of oxygen/hydrogen, identifying oxidised/reduced substances, corrosion of Fe/Cu/Ag, and rancidity.",
    topics: [
      "Oxidation & Reduction Concepts",
      "Identifying Oxidised & Reduced Species",
      "Redox Reactions (CuO, ZnO, MnO2, PbO)",
      "Corrosion in Everyday Life",
      "Rancidity & Prevention",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 1", "Redox", "Corrosion", "Rancidity"],
  },
  [
    {
      text: "A shiny brown element 'X' on heating in air becomes black in colour. Identify 'X' and the black compound formed:",
      options: [
        "X = Iron, Black compound = Fe3O4",
        "X = Copper (Cu), Black compound = Copper(II) oxide (CuO)",
        "X = Silver, Black compound = Ag2O",
        "X = Zinc, Black compound = ZnO",
      ],
      correct: "B",
      topic: "Oxidation & Reduction Concepts",
      explanation:
        "2Cu + O2 --(Heat)--> 2CuO (black copper(II) oxide).",
    },
    {
      text: "When hydrogen gas is passed over heated black copper(II) oxide (CuO), the black coating turns brown because:",
      options: [
        "CuO is oxidised to Cu",
        "CuO is reduced to brown copper (Cu) and H2 is oxidised to H2O",
        "H2 is reduced",
        "Water oxidises copper",
      ],
      correct: "B",
      topic: "Redox Reactions (CuO, ZnO, MnO2, PbO)",
      explanation:
        "CuO(s) + H2(g) --(Heat)--> Cu(s) + H2O(l). CuO loses oxygen (reduced) and H2 gains oxygen (oxidised).",
    },
    {
      text: "In terms of oxygen and hydrogen, a substance is said to be OXIDISED if it:",
      options: [
        "Gains oxygen or loses hydrogen",
        "Loses oxygen or gains hydrogen",
        "Gains both oxygen and hydrogen",
        "Loses both oxygen and hydrogen",
      ],
      correct: "A",
      topic: "Oxidation & Reduction Concepts",
      explanation:
        "Oxidation is gain of oxygen or loss of hydrogen; reduction is loss of oxygen or gain of hydrogen.",
    },
    {
      text: "In the reaction MnO2 + 4HCl -> MnCl2 + 2H2O + Cl2, which substance is oxidised and which is reduced?",
      options: [
        "MnO2 is oxidised; HCl is reduced",
        "HCl is oxidised to Cl2; MnO2 is reduced to MnCl2",
        "H2O is oxidised; Cl2 is reduced",
        "Both are oxidised",
      ],
      correct: "B",
      topic: "Identifying Oxidised & Reduced Species",
      explanation:
        "HCl loses hydrogen to form Cl2 (oxidised), while MnO2 loses oxygen to form MnCl2 (reduced).",
    },
    {
      text: "In the reaction ZnO + C -> Zn + CO:",
      options: [
        "Carbon is oxidised to CO and ZnO is reduced to Zn",
        "ZnO is oxidised and C is reduced",
        "Zn is oxidised",
        "CO is reduced",
      ],
      correct: "A",
      topic: "Identifying Oxidised & Reduced Species",
      explanation:
        "C gains oxygen (oxidised to CO); ZnO loses oxygen (reduced to Zn).",
    },
    {
      text: "Which of the statements about the reaction 2PbO(s) + C(s) -> 2Pb(s) + CO2(g) are INCORRECT?\n(a) Lead is getting reduced. (b) Carbon dioxide is getting oxidised. (c) Carbon is getting oxidised. (d) Lead oxide is getting reduced.",
      options: [
        "(a) and (b)",
        "(a) and (c)",
        "(a), (b) and (c)",
        "All",
      ],
      correct: "A",
      topic: "Identifying Oxidised & Reduced Species",
      explanation:
        "Lead oxide (PbO) is getting reduced (not lead) and Carbon (C) is getting oxidised (not CO2). Thus (a) and (b) are incorrect.",
    },
    {
      text: "In the reaction 4Na(s) + O2(g) -> 2Na2O(s), which substance is oxidised?",
      options: ["O2", "Na", "Na2O", "None"],
      correct: "B",
      topic: "Identifying Oxidised & Reduced Species",
      explanation:
        "Sodium (Na) gains oxygen to form Na2O, so Na is oxidised (and O2 is reduced).",
    },
    {
      text: "When a magnesium ribbon burns in air to form magnesium oxide (MgO), magnesium is:",
      options: ["Reduced", "Oxidised", "Decomposed", "Precipitated"],
      correct: "B",
      topic: "Oxidation & Reduction Concepts",
      explanation:
        "Magnesium gains oxygen to form MgO, so it is oxidised.",
    },
    {
      text: "What are the colours of the corrosion coatings formed on Silver and Copper respectively when exposed to air?",
      options: [
        "Green on silver, black on copper",
        "Black coating on silver, green coating on copper",
        "Reddish-brown on both",
        "White on silver, blue on copper",
      ],
      correct: "B",
      topic: "Corrosion in Everyday Life",
      explanation:
        "Silver develops a black coating (silver sulphide), copper develops a green coating (basic copper carbonate), and iron develops reddish-brown rust.",
    },
    {
      text: "Corrosion of iron is commonly known as:",
      options: ["Rancidity", "Rusting", "Galvanisation", "Tarnishing"],
      correct: "B",
      topic: "Corrosion in Everyday Life",
      explanation:
        "Iron articles get coated with a reddish-brown powder when left in moist air, commonly called rusting of iron.",
    },
    {
      text: "Why do we apply paint on iron articles?",
      options: [
        "To make them heavier",
        "To cut off contact with air and moisture, preventing rusting (corrosion)",
        "To increase electrical conductivity",
        "To make them melt easily",
      ],
      correct: "B",
      topic: "Corrosion in Everyday Life",
      explanation:
        "Paint forms a protective barrier preventing oxygen and moisture from reaching the iron surface.",
    },
    {
      text: "When fats and oils are oxidised, their smell and taste change. This phenomenon is called:",
      options: ["Corrosion", "Rancidity", "Fermentation", "Saponification"],
      correct: "B",
      topic: "Rancidity & Prevention",
      explanation:
        "Oxidation of fats and oils makes food rancid (rancidity).",
    },
    {
      text: "Why do chips manufacturers flush bags of chips with nitrogen gas?",
      options: [
        "To make the bag look bigger only",
        "Nitrogen is unreactive and prevents the fats/oils in chips from getting oxidised (rancid)",
        "Nitrogen adds flavour",
        "To keep chips moist",
      ],
      correct: "B",
      topic: "Rancidity & Prevention",
      explanation:
        "Nitrogen creates an inert atmosphere that prevents oxidation of oils/fats.",
    },
    {
      text: "Substances added to foods containing fats and oils to prevent oxidation are called:",
      options: ["Oxidising agents", "Antioxidants", "Catalysts", "Preservatives only"],
      correct: "B",
      topic: "Rancidity & Prevention",
      explanation:
        "Antioxidants (along with airtight containers) slow down oxidation and prevent rancidity.",
    },
    {
      text: "Which of the following is NOT an effect of oxidation in everyday life?",
      options: [
        "Rusting of iron bridges",
        "Rancidity of butter left open",
        "Melting of ice at room temperature",
        "Blackening of silver jewellery",
      ],
      correct: "C",
      topic: "Corrosion in Everyday Life",
      explanation:
        "Melting of ice is a physical change, whereas rusting, rancidity, and silver tarnishing are oxidation processes.",
    },
  ]
);

const sci10Ch1Chapter = buildSeedEntry(
  {
    id: "sci10-c1-ch",
    slug: "class-10-science-c1-complete-chapter-test",
    title: "Chapter 1 Complete Test: Chemical Reactions and Equations",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Class 10 Chapter 1 test covering balancing equations, all reaction types, activities, redox, corrosion, and rancidity.",
    topics: [
      "Chemical Equations & Balancing",
      "Combination & Decomposition",
      "Displacement & Double Displacement",
      "Redox Reactions",
      "Corrosion & Rancidity",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 1", "Chapter Test", "Chemical Reactions"],
  },
  [
    {
      text: "What happens when dilute hydrochloric acid is added to iron filings?",
      options: [
        "Hydrogen gas and iron chloride are produced",
        "Chlorine gas and iron hydroxide are produced",
        "No reaction takes place",
        "Iron salt and water are produced",
      ],
      correct: "A",
      topic: "Chemical Equations & Balancing",
      explanation:
        "Fe(s) + 2HCl(aq) -> FeCl2(aq) + H2(g).",
    },
    {
      text: "Which balanced equation represents: Sodium + Water -> Sodium hydroxide + Hydrogen?",
      options: [
        "Na + H2O -> NaOH + H2",
        "2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)",
        "2Na + H2O -> Na2O + H2",
        "Na + 2H2O -> Na(OH)2 + H2",
      ],
      correct: "B",
      topic: "Chemical Equations & Balancing",
      explanation:
        "2Na + 2H2O -> 2NaOH + H2.",
    },
    {
      text: "Which balanced equation represents: Calcium hydroxide + Carbon dioxide -> Calcium carbonate + Water?",
      options: [
        "Ca(OH)2 + CO2 -> CaCO3 + H2O",
        "Ca(OH)2 + 2CO2 -> Ca(HCO3)2 + H2O",
        "CaO + CO2 -> CaCO3",
        "Ca(OH)2 + CO -> CaCO3 + H2",
      ],
      correct: "A",
      topic: "Chemical Equations & Balancing",
      explanation:
        "Ca(OH)2(aq) + CO2(g) -> CaCO3(s) + H2O(l) is already balanced.",
    },
    {
      text: "Balance: _ BaCl2 + _ K2SO4 -> _ BaSO4 + _ KCl",
      options: [
        "1, 1, 1, 2",
        "2, 1, 2, 2",
        "1, 2, 1, 2",
        "1, 1, 1, 1",
      ],
      correct: "A",
      topic: "Chemical Equations & Balancing",
      explanation:
        "BaCl2 + K2SO4 -> BaSO4 + 2KCl.",
    },
    {
      text: "A solution of substance 'X' is used for whitewashing. Name 'X' and its formula:",
      options: [
        "Calcium carbonate, CaCO3",
        "Calcium oxide (quick lime), CaO",
        "Sodium hydroxide, NaOH",
        "Magnesium oxide, MgO",
      ],
      correct: "B",
      topic: "Combination & Decomposition",
      explanation:
        "Substance X is quick lime (CaO), which reacts with water to form slaked lime [Ca(OH)2] used for whitewashing.",
    },
    {
      text: "Which of the following is an exothermic reaction?",
      options: [
        "Decomposition of vegetable matter into compost",
        "Electrolysis of water",
        "Photolysis of AgBr",
        "Heating CaCO3",
      ],
      correct: "A",
      topic: "Combination & Decomposition",
      explanation:
        "Decomposition of vegetable matter into compost, burning of natural gas, and respiration are exothermic reactions.",
    },
    {
      text: "What type of reaction is: ZnCO3(s) -> ZnO(s) + CO2(g)?",
      options: [
        "Combination",
        "Thermal decomposition",
        "Displacement",
        "Double displacement",
      ],
      correct: "B",
      topic: "Combination & Decomposition",
      explanation:
        "A single reactant (ZnCO3) breaks down into two simpler products (ZnO + CO2) on heating.",
    },
    {
      text: "What type of reaction is: H2(g) + Cl2(g) -> 2HCl(g)?",
      options: [
        "Combination reaction",
        "Decomposition reaction",
        "Displacement reaction",
        "Double displacement reaction",
      ],
      correct: "A",
      topic: "Combination & Decomposition",
      explanation:
        "Two elements combine to form a single compound, HCl.",
    },
    {
      text: "Which reaction is used in black-and-white photography?",
      options: [
        "2FeSO4 -> Fe2O3 + SO2 + SO3",
        "2AgBr(s) --(Sunlight)--> 2Ag(s) + Br2(g)",
        "CaO + H2O -> Ca(OH)2",
        "Zn + CuSO4 -> ZnSO4 + Cu",
      ],
      correct: "B",
      topic: "Combination & Decomposition",
      explanation:
        "Photolytic decomposition of AgBr (and AgCl) in sunlight is used in black-and-white photography.",
    },
    {
      text: "In Activity 1.7 (electrolysis of water), a few drops of dilute H2SO4 are added to water in the plastic mug to:",
      options: [
        "Colour the water",
        "Increase electrical conductivity of water",
        "Absorb oxygen",
        "Cool the electrodes",
      ],
      correct: "B",
      topic: "Combination & Decomposition",
      explanation:
        "Pure water is a poor conductor of electricity; adding dilute H2SO4 provides ions to conduct current.",
    },
    {
      text: "Which gas burns with a 'pop' sound when a burning candle is brought near the mouth of the test tube in Activity 1.7?",
      options: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen dioxide"],
      correct: "B",
      topic: "Combination & Decomposition",
      explanation:
        "Hydrogen gas burns with a characteristic pop sound; oxygen makes the flame burn more brightly.",
    },
    {
      text: "What type of reaction is: KBr(aq) + BaI2(aq) -> 2KI(aq) + BaBr2(s) (balanced: 2KBr + BaI2 -> 2KI + BaBr2)?",
      options: [
        "Combination",
        "Decomposition",
        "Double displacement (precipitation)",
        "Displacement",
      ],
      correct: "C",
      topic: "Displacement & Double Displacement",
      explanation:
        "Ions are exchanged between KBr and BaI2, forming solid BaBr2.",
    },
    {
      text: "What type of reaction is: Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)?",
      options: [
        "Combination",
        "Displacement reaction",
        "Double displacement",
        "Decomposition",
      ],
      correct: "B",
      topic: "Displacement & Double Displacement",
      explanation:
        "Magnesium displaces hydrogen from hydrochloric acid.",
    },
    {
      text: "In the Group Activity (page 16), adding ammonium nitrate to water in beaker B makes the temperature drop. This means dissolving ammonium nitrate in water is:",
      options: ["Exothermic", "Endothermic", "Combustion", "Redox"],
      correct: "B",
      topic: "Combination & Decomposition",
      explanation:
        "A drop in temperature indicates heat is absorbed from the solution (endothermic).",
    },
    {
      text: "When anhydrous copper sulphate is added to water, heat is released and the solution turns blue. This process is:",
      options: ["Endothermic", "Exothermic", "Photolytic", "Electrolytic"],
      correct: "B",
      topic: "Combination & Decomposition",
      explanation:
        "Hydration of anhydrous CuSO4 releases heat (exothermic).",
    },
    {
      text: "In the reaction 2Al + 3CuCl2 -> 2AlCl3 + 3Cu, aluminium is more reactive than:",
      options: ["Sodium", "Copper", "Magnesium", "Potassium"],
      correct: "B",
      topic: "Displacement & Double Displacement",
      explanation:
        "Aluminium displaces copper from copper chloride solution.",
    },
    {
      text: "In the reaction CuO(s) + H2(g) -> Cu(s) + H2O(l), identify the oxidised and reduced substances:",
      options: [
        "H2 is oxidised; CuO is reduced",
        "CuO is oxidised; H2 is reduced",
        "Cu is oxidised; H2O is reduced",
        "Both are reduced",
      ],
      correct: "A",
      topic: "Redox Reactions",
      explanation:
        "H2 gains oxygen (oxidised to H2O) and CuO loses oxygen (reduced to Cu).",
    },
    {
      text: "Which of the following is NOT a redox reaction?",
      options: [
        "CuO + H2 -> Cu + H2O",
        "ZnO + C -> Zn + CO",
        "Na2SO4 + BaCl2 -> BaSO4 + 2NaCl",
        "MnO2 + 4HCl -> MnCl2 + 2H2O + Cl2",
      ],
      correct: "C",
      topic: "Redox Reactions",
      explanation:
        "Double displacement precipitation (Na2SO4 + BaCl2 -> BaSO4 + 2NaCl) involves no gain/loss of oxygen/hydrogen or change in oxidation state.",
    },
    {
      text: "In Activity 1.5, when ferrous sulphate crystals are heated, why should the mouth of the boiling tube NOT point towards your neighbours or yourself?",
      options: [
        "To avoid splashing and inhaling toxic SO2 and SO3 gases",
        "To keep the tube cold",
        "Because hydrogen explodes",
        "To prevent light from entering",
      ],
      correct: "A",
      topic: "Combination & Decomposition",
      explanation:
        "SO2 and SO3 gases have a suffocating odour and are harmful; gases should be wafted gently towards the nose.",
    },
    {
      text: "Which gas is evolved when lead nitrate is heated, along with brown NO2 fumes?",
      options: ["Hydrogen", "Oxygen", "Nitrogen", "Carbon dioxide"],
      correct: "B",
      topic: "Combination & Decomposition",
      explanation:
        "2Pb(NO3)2 -> 2PbO + 4NO2 + O2.",
    },
    {
      text: "How many molecules of water of crystallisation are present in green ferrous sulphate crystals before heating?",
      options: ["2", "5", "7", "10"],
      correct: "C",
      topic: "Combination & Decomposition",
      explanation:
        "Ferrous sulphate crystals have formula FeSO4.7H2O; they lose water on heating and change colour before decomposing.",
    },
    {
      text: "Which of the following prevents rancidity of oil and fat-containing foods?",
      options: [
        "Adding antioxidants",
        "Keeping food in airtight containers",
        "Flushing packets with nitrogen gas",
        "All of the above",
      ],
      correct: "D",
      topic: "Corrosion & Rancidity",
      explanation:
        "All three methods slow down or prevent oxidation of fats and oils.",
    },
    {
      text: "What is the formula of the brown flaky substance formed on iron during rusting?",
      options: ["FeO", "FeSO4", "Hydrated iron(III) oxide (rust)", "FeCl3"],
      correct: "C",
      topic: "Corrosion & Rancidity",
      explanation:
        "Iron corrodes in moist air to form a reddish-brown flaky coating of rust.",
    },
    {
      text: "In a chemical equation, the reactants are written on the _____ and products on the _____.",
      options: [
        "RHS; LHS",
        "LHS; RHS",
        "Above arrow; Below arrow",
        "In brackets; Outside brackets",
      ],
      correct: "B",
      topic: "Chemical Equations & Balancing",
      explanation:
        "Reactants are on the left-hand side (LHS) and products are on the right-hand side (RHS).",
    },
    {
      text: "What is the balanced equation for burning of natural gas (methane)?",
      options: [
        "CH4 + O2 -> CO2 + H2O",
        "CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)",
        "2CH4 + 3O2 -> 2CO + 4H2O",
        "CH4 + 2O2 -> C + 2H2O",
      ],
      correct: "B",
      topic: "Chemical Equations & Balancing",
      explanation:
        "CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g) + heat.",
    },
  ]
);

export const SCI10_CH1_TESTS: SeedTestEntry[] = [
  sci10Ch1Topic1,
  sci10Ch1Topic2,
  sci10Ch1Topic3,
  sci10Ch1Chapter,
];
