import { buildSeedEntry, type SeedTestEntry } from "./types";

const sci10Ch3Topic1 = buildSeedEntry(
  {
    id: "sci10-c3-t1",
    slug: "class-10-science-c3-physical-chemical-properties-metals",
    title: "Metals & Non-metals: Physical Exceptions & Chemical Reactions",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering malleability, ductility, conductivity, physical property exceptions (Hg, Ga, Cs, I2, Graphite, Na/K), amphoteric oxides, water/acid reactions, and Aqua Regia.",
    topics: [
      "Physical Properties & Exceptions",
      "Reaction with Oxygen & Amphoteric Oxides",
      "Anodising & Kerosene Storage",
      "Reaction with Water (Cold, Hot, Steam)",
      "Reaction with Acids & Aqua Regia",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 3", "Metals", "Non-metals", "Topic Test"],
  },
  [
    {
      text: "Which metal is the most malleable and ductile, such that a wire of about 2 km length can be drawn from just 1 gram of it?",
      options: ["Copper", "Aluminium", "Gold", "Silver"],
      correct: "C",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Gold is the most ductile metal (1 g -> ~2 km wire); gold and silver are the most malleable metals.",
    },
    {
      text: "Which two metals are the BEST conductors of heat, and which two are comparatively POOR conductors of heat?",
      options: [
        "Best: Iron and Zinc; Poor: Copper and Silver",
        "Best: Silver and Copper; Poor: Lead and Mercury",
        "Best: Aluminium and Lead; Poor: Gold and Silver",
        "Best: Sodium and Potassium; Poor: Copper and Iron",
      ],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Silver and copper are the best conductors of heat; lead and mercury are comparatively poor conductors of heat.",
    },
    {
      text: "Which pair of metals have such low melting points that they melt if kept on your palm?",
      options: [
        "Sodium and Potassium",
        "Gallium and Caesium",
        "Lead and Mercury",
        "Zinc and Tin",
      ],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Gallium and caesium have very low melting points and melt on the palm of the hand.",
    },
    {
      text: "Which of the following is an exception among non-metals because it is LUSTROUS?",
      options: ["Sulphur", "Iodine", "Phosphorus", "Carbon (coal)"],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Iodine is a non-metal that has a lustrous appearance; bromine is the only liquid non-metal.",
    },
    {
      text: "Alkali metals (lithium, sodium, potassium) are exceptions to general metallic hardness because:",
      options: [
        "They are liquids",
        "They are so soft they can be cut with a knife, and have low densities and low melting points",
        "They are non-lustrous",
        "They are non-conductors",
      ],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Alkali metals (Li, Na, K) are soft enough to cut with a knife.",
    },
    {
      text: "Metal oxides that show BOTH acidic as well as basic behaviour (reacting with both acids and bases to produce salts and water) are called:",
      options: [
        "Neutral oxides",
        "Amphoteric oxides (e.g., Al2O3 and ZnO)",
        "Peroxides",
        "Alkalis",
      ],
      correct: "B",
      topic: "Reaction with Oxygen & Amphoteric Oxides",
      explanation:
        "Aluminium oxide (Al2O3) and zinc oxide (ZnO) are amphoteric oxides: Al2O3 + 6HCl -> 2AlCl3 + 3H2O and Al2O3 + 2NaOH -> 2NaAlO2 + H2O.",
    },
    {
      text: "In the reaction Al2O3 + 2NaOH -> 2NaAlO2 + H2O, what is the name of the salt NaAlO2?",
      options: [
        "Sodium aluminium oxide",
        "Sodium aluminate",
        "Sodium hydroxide",
        "Aluminium hydroxide",
      ],
      correct: "B",
      topic: "Reaction with Oxygen & Amphoteric Oxides",
      explanation:
        "NaAlO2 is sodium aluminate.",
    },
    {
      text: "Why are potassium and sodium kept immersed in kerosene oil?",
      options: [
        "To keep them shiny",
        "They react so vigorously with oxygen and moisture in open air that they catch fire",
        "They dissolve in water slowly",
        "To increase their density",
      ],
      correct: "B",
      topic: "Anodising & Kerosene Storage",
      explanation:
        "Na and K react vigorously with air/moisture and catch fire if kept in the open.",
    },
    {
      text: "During anodising of aluminium to form a thick protective oxide layer, the clean aluminium article is made the _____ and is electrolysed with _____.",
      options: [
        "Cathode; dilute HCl",
        "Anode; dilute sulphuric acid (H2SO4)",
        "Anode; molten NaCl",
        "Cathode; copper sulphate",
      ],
      correct: "B",
      topic: "Anodising & Kerosene Storage",
      explanation:
        "During anodising, aluminium is made the anode in dilute H2SO4; O2 evolved at the anode forms a thick Al2O3 layer that can also be dyed.",
    },
    {
      text: "Which metal reacts with COLD water less violently (hydrogen does not catch fire) and starts floating because H2 bubbles stick to its surface?",
      options: ["Potassium", "Sodium", "Calcium", "Iron"],
      correct: "C",
      topic: "Reaction with Water (Cold, Hot, Steam)",
      explanation:
        "Ca(s) + 2H2O(l) -> Ca(OH)2(aq) + H2(g); calcium floats due to H2 bubbles sticking to its surface. Magnesium reacts with hot water and also floats.",
    },
    {
      text: "Which group of metals do NOT react with cold or hot water, but react with STEAM to form metal oxide and hydrogen?",
      options: [
        "Na, K, Ca",
        "Al, Fe, Zn",
        "Pb, Cu, Ag, Au",
        "Mg, Ca, Na",
      ],
      correct: "B",
      topic: "Reaction with Water (Cold, Hot, Steam)",
      explanation:
        "2Al + 3H2O(g) -> Al2O3 + 3H2; 3Fe + 4H2O(g) -> Fe3O4 + 4H2. Pb, Cu, Ag, Au do not react with water at all.",
    },
    {
      text: "Why is hydrogen gas NOT evolved when most metals react with nitric acid (HNO3)?",
      options: [
        "HNO3 has no hydrogen",
        "HNO3 is a strong oxidising agent; it oxidises the H2 produced to water and reduces itself to nitrogen oxides (N2O, NO, NO2)",
        "HNO3 is too weak an acid",
        "Metals do not react with HNO3",
      ],
      correct: "B",
      topic: "Reaction with Acids & Aqua Regia",
      explanation:
        "HNO3 oxidises H2 to H2O. Only Mg and Mn react with very dilute HNO3 to evolve H2 gas.",
    },
    {
      text: "What is the correct decreasing order of reactivity of Mg, Al, Zn, and Fe with dilute HCl?",
      options: [
        "Fe > Zn > Al > Mg",
        "Mg > Al > Zn > Fe",
        "Al > Mg > Zn > Fe",
        "Mg > Zn > Al > Fe",
      ],
      correct: "B",
      topic: "Reaction with Acids & Aqua Regia",
      explanation:
        "Activity 3.11 shows reactivity with dilute HCl decreases in the order Mg > Al > Zn > Fe (Cu does not react).",
    },
    {
      text: "Aqua regia ('royal water'), which can dissolve gold and platinum, is a freshly prepared mixture of:",
      options: [
        "Conc. HCl and conc. H2SO4 in 3:1 ratio",
        "Conc. HCl and conc. HNO3 in 3:1 ratio",
        "Conc. HNO3 and conc. HCl in 3:1 ratio",
        "Dilute HCl and HNO3 in 1:1 ratio",
      ],
      correct: "B",
      topic: "Reaction with Acids & Aqua Regia",
      explanation:
        "Aqua regia is 3 parts concentrated HCl : 1 part concentrated HNO3.",
    },
    {
      text: "Which non-metal conducts electricity despite non-metals generally being poor conductors?",
      options: ["Diamond", "Sulphur", "Graphite (allotrope of carbon)", "Iodine"],
      correct: "C",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Graphite is a good conductor of electricity; diamond is the hardest natural substance with very high m.p./b.p.",
    },
  ]
);

const sci10Ch3Topic2 = buildSeedEntry(
  {
    id: "sci10-c3-t2",
    slug: "class-10-science-c3-reactivity-series-ionic-compounds",
    title: "Metals & Non-metals: Reactivity Series & Ionic Compounds",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering displacement reactions, the Reactivity Series, electron transfer in NaCl/MgCl2/Na2O/MgO, and properties of ionic compounds.",
    topics: [
      "Displacement Reactions & Activity Series",
      "Reactivity Order Problems",
      "Formation of Ionic Compounds",
      "Properties of Ionic Compounds",
      "Conduction in Solid vs Molten/Aqueous State",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 3", "Reactivity Series", "Ionic Compounds", "Topic Test"],
  },
  [
    {
      text: "Which of the following pairs will give a displacement reaction?",
      options: [
        "NaCl solution and copper metal",
        "MgCl2 solution and aluminium metal",
        "FeSO4 solution and silver metal",
        "AgNO3 solution and copper metal",
      ],
      correct: "D",
      topic: "Displacement Reactions & Activity Series",
      explanation:
        "Copper is above silver in the reactivity series, so Cu displaces Ag from AgNO3 solution.",
    },
    {
      text: "In the Reactivity Series (Table 3.2), which metal is placed immediately ABOVE Hydrogen [H] and which immediately BELOW [H]?",
      options: [
        "Iron above [H]; Mercury below [H]",
        "Lead (Pb) above [H]; Copper (Cu) below [H]",
        "Zinc above [H]; Silver below [H]",
        "Copper above [H]; Lead below [H]",
      ],
      correct: "B",
      topic: "Displacement Reactions & Activity Series",
      explanation:
        "Activity series order: K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au.",
    },
    {
      text: "What would you observe when zinc is added to a solution of iron(II) sulphate (FeSO4)?",
      options: [
        "No reaction",
        "Green colour of FeSO4 fades and iron is deposited because Zn is more reactive than Fe",
        "Solution turns blue",
        "Hydrogen gas explodes",
      ],
      correct: "B",
      topic: "Displacement Reactions & Activity Series",
      explanation:
        "Zn(s) + FeSO4(aq) -> ZnSO4(aq) + Fe(s).",
    },
    {
      text: "Based on NCERT Q3 (page 46): Metal A displaces Cu from CuSO4 (no reaction with FeSO4); B displaces Fe from FeSO4 (no reaction with ZnSO4); C displaces Ag from AgNO3 only; D shows no reaction with any. Arrange A, B, C, D in DECREASING order of reactivity:",
      options: [
        "A > B > C > D",
        "B > A > C > D",
        "C > B > A > D",
        "B > C > A > D",
      ],
      correct: "B",
      topic: "Reactivity Order Problems",
      explanation:
        "B displaces Fe (most reactive among these, though less than Zn); A displaces Cu (below Fe, above Cu); C displaces Ag only; D displaces none. Order: B > A > C > D.",
    },
    {
      text: "Food cans are coated with tin and NOT with zinc because:",
      options: [
        "Zinc is costlier than tin",
        "Zinc has a higher melting point than tin",
        "Zinc is more reactive than tin (so it could react with food acids)",
        "Zinc is less reactive than tin",
      ],
      correct: "C",
      topic: "Displacement Reactions & Activity Series",
      explanation:
        "Zinc is more reactive than tin and can react with organic acids in food.",
    },
    {
      text: "An element reacts with oxygen to give a compound with a high melting point, which is also soluble in water. The element is likely to be:",
      options: ["Calcium", "Carbon", "Silicon", "Iron"],
      correct: "A",
      topic: "Formation of Ionic Compounds",
      explanation:
        "Calcium reacts with O2 to form CaO (ionic, m.p. 2850 K), which dissolves in water to form Ca(OH)2.",
    },
    {
      text: "In the formation of magnesium chloride (MgCl2) from Mg (2,8,2) and Cl (2,8,7), what are the cation and anion present?",
      options: [
        "Mg+ and Cl2–",
        "Mg2+ cation and two Cl– anions",
        "Mg2– and Cl+",
        "Mg+ and Cl–",
      ],
      correct: "B",
      topic: "Formation of Ionic Compounds",
      explanation:
        "Mg loses 2 electrons to form Mg2+ (2,8); each of two Cl atoms gains 1 electron to form two Cl– ions (2,8,8).",
    },
    {
      text: "Does solid sodium chloride (NaCl) exist as discrete neutral molecules?",
      options: [
        "Yes, covalent molecules",
        "No, it exists as aggregates of oppositely charged Na+ and Cl– ions held by strong electrostatic forces",
        "Only at high temperature",
        "Yes, in water",
      ],
      correct: "B",
      topic: "Formation of Ionic Compounds",
      explanation:
        "Ionic compounds exist as 3D crystal aggregates of oppositely charged ions, not discrete molecules.",
    },
    {
      text: "Why do ionic compounds have high melting and boiling points (e.g., NaCl melts at 1074 K, CaO at 2850 K)?",
      options: [
        "They have weak intermolecular forces",
        "A considerable amount of energy is required to break the strong inter-ionic electrostatic attraction",
        "They contain covalent bonds",
        "They are brittle",
      ],
      correct: "B",
      topic: "Properties of Ionic Compounds",
      explanation:
        "Strong electrostatic forces between cations and anions require large thermal energy to overcome.",
    },
    {
      text: "Ionic compounds are generally soluble in _____ and insoluble in _____.",
      options: [
        "Kerosene and petrol; Water",
        "Water; Solvents such as kerosene and petrol",
        "Both water and petrol",
        "Neither water nor petrol",
      ],
      correct: "B",
      topic: "Properties of Ionic Compounds",
      explanation:
        "Electrovalent (ionic) compounds dissolve in polar water and are insoluble in non-polar solvents like kerosene and petrol.",
    },
    {
      text: "Why do ionic compounds NOT conduct electricity in the SOLID state, yet conduct electricity in the MOLTEN state and AQUEOUS solution?",
      options: [
        "In the solid state, ions cannot move due to rigid structure; in molten or aqueous state, electrostatic forces are overcome and ions move freely",
        "Solid ionic compounds have no ions",
        "Electrons flow only in molten state",
        "Water reacts to make metals",
      ],
      correct: "A",
      topic: "Conduction in Solid vs Molten/Aqueous State",
      explanation:
        "Electrical conduction requires mobile charged particles (ions), which are fixed in solid state but free to move in molten/aqueous state.",
    },
    {
      text: "What happens to an ionic crystal when external pressure is applied?",
      options: [
        "It bends into thin sheets (malleable)",
        "It breaks into pieces (brittle)",
        "It stretches into a wire (ductile)",
        "It melts",
      ],
      correct: "B",
      topic: "Properties of Ionic Compounds",
      explanation:
        "Ionic solids are hard but generally brittle and shatter under pressure.",
    },
    {
      text: "Metallic oxides of zinc, magnesium and copper are heated with Zn, Mg and Cu. In which cases will displacement occur?",
      options: [
        "Mg displaces both ZnO and CuO; Zn displaces CuO only; Cu displaces none",
        "Cu displaces MgO",
        "Zn displaces MgO",
        "No displacement in any case",
      ],
      correct: "A",
      topic: "Reactivity Order Problems",
      explanation:
        "Reactivity order is Mg > Zn > Cu, so Mg reduces ZnO and CuO; Zn reduces CuO; Cu reduces none.",
    },
    {
      text: "Which element has electronic configuration (2, 8, 5) in K, L, M shells (Table 3.3)?",
      options: ["Nitrogen (7)", "Phosphorus (15)", "Sulphur (16)", "Aluminium (13)"],
      correct: "B",
      topic: "Formation of Ionic Compounds",
      explanation:
        "Atomic number 15 = Phosphorus (2, 8, 5), a non-metal.",
    },
    {
      text: "How are Na2O and MgO formed by electron transfer?",
      options: [
        "Sharing of electrons",
        "Two Na atoms each transfer 1 e– to O (forming 2Na+ and O2–); one Mg atom transfers 2 e– to O (forming Mg2+ and O2–)",
        "O transfers electrons to Na/Mg",
        "By heating in kerosene",
      ],
      correct: "B",
      topic: "Formation of Ionic Compounds",
      explanation:
        "Metals lose valence electrons to oxygen (2,6) so both achieve stable octets.",
    },
  ]
);

const sci10Ch3Topic3 = buildSeedEntry(
  {
    id: "sci10-c3-t3",
    slug: "class-10-science-c3-metallurgy-corrosion-alloys",
    title: "Metals & Non-metals: Metallurgy, Refining, Corrosion & Alloys",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering minerals/ores/gangue, roasting vs calcination, thermit reaction, electrolytic reduction & refining, rusting conditions, galvanisation, and alloys.",
    topics: [
      "Minerals, Ores & Gangue",
      "Roasting, Calcination & Thermit Reaction",
      "Electrolytic Reduction & Refining",
      "Corrosion & Rusting Conditions",
      "Prevention of Corrosion & Alloys",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 3", "Metallurgy", "Corrosion", "Alloys"],
  },
  [
    {
      text: "Naturally occurring elements or compounds in earth's crust are _____, those from which a metal can be profitably extracted are _____, and earthy impurities like sand/soil are _____.",
      options: [
        "Ores; Minerals; Slag",
        "Minerals; Ores; Gangue",
        "Gangue; Ores; Minerals",
        "Minerals; Gangue; Ores",
      ],
      correct: "B",
      topic: "Minerals, Ores & Gangue",
      explanation:
        "Minerals occur naturally; profitable minerals are ores; impurities like soil/sand are gangue.",
    },
    {
      text: "Cinnabar (HgS) is an ore of mercury. How is mercury extracted from cinnabar?",
      options: [
        "Electrolysis of molten HgS",
        "Heating in air (roasting) to HgO, which decomposes to Hg on further heating",
        "Reduction with carbon at 2000 K",
        "Thermit reaction with Al",
      ],
      correct: "B",
      topic: "Roasting, Calcination & Thermit Reaction",
      explanation:
        "2HgS + 3O2 -> 2HgO + 2SO2; 2HgO --(Heat)--> 2Hg + O2.",
    },
    {
      text: "What is the difference between ROASTING and CALCINATION?",
      options: [
        "Roasting heats carbonate ores in limited air; Calcination heats sulphide ores in excess air",
        "Roasting heats sulphide ores strongly in excess air; Calcination heats carbonate ores strongly in limited air",
        "Both are used only for oxides",
        "Roasting uses electricity; Calcination uses water",
      ],
      correct: "B",
      topic: "Roasting, Calcination & Thermit Reaction",
      explanation:
        "Roasting: 2ZnS + 3O2 -> 2ZnO + 2SO2 (excess air). Calcination: ZnCO3 -> ZnO + CO2 (limited air).",
    },
    {
      text: "Why are carbonate and sulphide ores usually converted into metal oxides prior to reduction?",
      options: [
        "Oxides are cheaper",
        "It is much easier to obtain a metal from its oxide than from its sulphide or carbonate",
        "Oxides are always liquids",
        "Carbonates cannot be heated",
      ],
      correct: "B",
      topic: "Roasting, Calcination & Thermit Reaction",
      explanation:
        "Reduction of metal oxides (with carbon or reactive metals) is much easier than direct reduction of sulphides or carbonates.",
    },
    {
      text: "The highly exothermic reaction of iron(III) oxide (Fe2O3) with aluminium powder, used to join railway tracks or cracked machine parts, is called:",
      options: [
        "Roasting",
        "Calcination",
        "Thermit reaction",
        "Anodising",
      ],
      correct: "C",
      topic: "Roasting, Calcination & Thermit Reaction",
      explanation:
        "Fe2O3(s) + 2Al(s) -> 2Fe(l) + Al2O3(s) + Heat (thermit reaction).",
    },
    {
      text: "Why can metals at the top of the activity series (Na, Mg, Ca, Al) NOT be obtained by heating their oxides with carbon?",
      options: [
        "Carbon is too expensive",
        "These metals have greater affinity for oxygen than carbon does",
        "Carbon forms alloys with them",
        "They melt before carbon",
      ],
      correct: "B",
      topic: "Electrolytic Reduction & Refining",
      explanation:
        "Highly reactive metals have stronger affinity for oxygen than carbon, so they must be extracted by electrolytic reduction of their molten chlorides/oxides.",
    },
    {
      text: "In the electrolytic refining of impure copper (M), what are taken as the Anode, Cathode, and Electrolyte?",
      options: [
        "Anode: Pure Cu; Cathode: Impure Cu; Electrolyte: NaCl",
        "Anode: Impure Cu; Cathode: Thin strip of pure Cu; Electrolyte: Acidified CuSO4 solution",
        "Anode: Graphite; Cathode: Impure Cu; Electrolyte: Water",
        "Anode: Zinc; Cathode: Copper; Electrolyte: H2SO4",
      ],
      correct: "B",
      topic: "Electrolytic Reduction & Refining",
      explanation:
        "In electrolytic refining, impure metal = anode, pure metal strip = cathode, and acidified metal salt solution = electrolyte. Insoluble impurities settle below the anode as anode mud.",
    },
    {
      text: "In Activity 3.14 (three test tubes with iron nails: A = air + water, B = boiled distilled water + oil layer, C = dry air + anhydrous CaCl2), in which test tube(s) do the nails rust?",
      options: [
        "Test tube A only",
        "Test tubes A and B",
        "Test tubes B and C",
        "All three",
      ],
      correct: "A",
      topic: "Corrosion & Rusting Conditions",
      explanation:
        "Both air (oxygen) and water (moisture) are necessary for iron to rust; B lacks air (oil blocks it) and C lacks moisture (CaCl2 absorbs it).",
    },
    {
      text: "Galvanisation protects steel and iron from rusting by coating them with a thin layer of:",
      options: ["Tin", "Chromium", "Zinc", "Copper"],
      correct: "C",
      topic: "Prevention of Corrosion & Alloys",
      explanation:
        "Galvanisation coats iron/steel with zinc; even if the coating breaks, zinc (being more reactive than iron) corrodes preferentially.",
    },
    {
      text: "Pure iron is very soft and stretches easily when hot. Mixing iron with _____ makes it hard and strong, and mixing with _____ gives stainless steel (which does not rust):",
      options: [
        "0.05% carbon; Nickel and Chromium",
        "Copper; Tin",
        "Lead; Zinc",
        "Aluminium; Magnesium",
      ],
      correct: "A",
      topic: "Prevention of Corrosion & Alloys",
      explanation:
        "~0.05% carbon makes iron hard and strong; alloying with Ni and Cr produces stainless steel.",
    },
    {
      text: "What is 22-carat gold commonly used for jewellery in India?",
      options: [
        "22% pure gold and 78% copper",
        "22 parts pure gold alloyed with 2 parts of either copper or silver",
        "Pure gold with no other metal",
        "22 parts silver and 2 parts gold",
      ],
      correct: "B",
      topic: "Prevention of Corrosion & Alloys",
      explanation:
        "Pure 24-carat gold is too soft for jewellery, so 22 parts gold is alloyed with 2 parts Cu or Ag.",
    },
    {
      text: "If one of the metals in an alloy is mercury (Hg), the alloy is called:",
      options: ["Brass", "Bronze", "Amalgam", "Solder"],
      correct: "C",
      topic: "Prevention of Corrosion & Alloys",
      explanation:
        "An alloy containing mercury is known as an amalgam.",
    },
    {
      text: "Match the alloys with their constituents: Brass, Bronze, Solder.",
      options: [
        "Brass: Cu+Zn; Bronze: Cu+Sn; Solder: Pb+Sn",
        "Brass: Cu+Sn; Bronze: Cu+Zn; Solder: Pb+Zn",
        "Brass: Fe+Ni; Bronze: Cu+Zn; Solder: Pb+Sn",
        "Brass: Cu+Pb; Bronze: Sn+Zn; Solder: Cu+Sn",
      ],
      correct: "A",
      topic: "Prevention of Corrosion & Alloys",
      explanation:
        "Brass = Cu + Zn; Bronze = Cu + Sn; Solder = Pb + Sn (low melting point, used for welding electrical wires).",
    },
    {
      text: "Which statement about the electrical conductivity and melting point of an alloy compared to its pure constituent metals is TRUE?",
      options: [
        "Both are higher than pure metals",
        "Both electrical conductivity and melting point of an alloy are less than that of pure metals",
        "Both remain identical",
        "Melting point is always higher",
      ],
      correct: "B",
      topic: "Prevention of Corrosion & Alloys",
      explanation:
        "NCERT explicitly notes that electrical conductivity and melting point of an alloy are less than that of pure metals.",
    },
    {
      text: "Why are tarnished copper vessels cleaned effectively with sour substances like lemon or tamarind juice?",
      options: [
        "They polish mechanically",
        "The organic acids in lemon/tamarind react with and dissolve the basic copper carbonate (green) layer, restoring shine",
        "They oxidise copper",
        "They coat copper with zinc",
      ],
      correct: "B",
      topic: "Corrosion & Rusting Conditions",
      explanation:
        "Basic copper carbonate is basic in nature and dissolves when neutralised by the weak acids in lemon or tamarind.",
    },
  ]
);

const sci10Ch3Chapter = buildSeedEntry(
  {
    id: "sci10-c3-ch",
    slug: "class-10-science-c3-complete-chapter-test",
    title: "Chapter 3 Complete Test: Metals and Non-metals",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Class 10 Chapter 3 test covering physical/chemical properties, reactivity series, ionic bonding, metallurgy, corrosion, and alloys.",
    topics: [
      "Physical Properties & Exceptions",
      "Chemical Reactions of Metals",
      "Reactivity Series & Ionic Compounds",
      "Metallurgy & Refining",
      "Corrosion & Alloys",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 3", "Chapter Test", "Metals Non-metals"],
  },
  [
    {
      text: "Give an example of a metal that is a LIQUID at room temperature:",
      options: ["Gallium", "Mercury", "Sodium", "Lead"],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Mercury is the only metal that exists as a liquid at room temperature.",
    },
    {
      text: "Pratyush heated sulphur powder on a spatula and collected the evolved gas (SO2) in a test tube. What is the action of this gas on (i) dry litmus paper and (ii) moist blue litmus paper?",
      options: [
        "(i) No change; (ii) Turns moist blue litmus red (acidic oxide)",
        "(i) Turns red; (ii) No change",
        "Turns moist red litmus blue",
        "No change in either",
      ],
      correct: "A",
      topic: "Physical Properties & Exceptions",
      explanation:
        "S + O2 -> SO2 (acidic non-metallic oxide). Dry SO2 has no action on dry litmus; with moisture it forms sulphurous acid and turns blue litmus red.",
    },
    {
      text: "A fake goldsmith dipped dull gold bangles in a solution; they sparkled like new but lost weight drastically. What solution did he use?",
      options: [
        "Dilute HCl",
        "Aqua regia (3:1 conc. HCl : conc. HNO3)",
        "Sodium hydroxide",
        "Concentrated H2SO4",
      ],
      correct: "B",
      topic: "Chemical Reactions of Metals",
      explanation:
        "Aqua regia dissolves the outer layer of gold, making the bangles look shiny while reducing their weight.",
    },
    {
      text: "Why is copper used to make hot water tanks and NOT steel (an alloy of iron)?",
      options: [
        "Copper is lighter",
        "Copper does not react with water or steam at all, whereas iron in steel reacts with steam",
        "Steel melts in hot water",
        "Copper is cheaper",
      ],
      correct: "B",
      topic: "Chemical Reactions of Metals",
      explanation:
        "Iron reacts with steam (3Fe + 4H2O -> Fe3O4 + 4H2), whereas copper does not react with cold water, hot water, or steam.",
    },
    {
      text: "Aluminium is a highly reactive metal, yet it is used to make utensils for cooking because:",
      options: [
        "It does not conduct heat",
        "It forms a thin, tough, protective layer of aluminium oxide (Al2O3) that prevents further corrosion, and is a good heat conductor",
        "It is non-reactive with oxygen",
        "It has the lowest melting point",
      ],
      correct: "B",
      topic: "Chemical Reactions of Metals",
      explanation:
        "The impervious Al2O3 film protects aluminium utensils from further oxidation/corrosion.",
    },
    {
      text: "Which two metals react with very dilute HNO3 to evolve hydrogen gas?",
      options: [
        "Copper and Silver",
        "Magnesium (Mg) and Manganese (Mn)",
        "Iron and Zinc",
        "Aluminium and Lead",
      ],
      correct: "B",
      topic: "Chemical Reactions of Metals",
      explanation:
        "Unlike other metals, Mg and Mn react with very dilute HNO3 to produce H2 gas.",
    },
    {
      text: "Which of the following pairs of metals are found in nature in the free (native) state?",
      options: [
        "Sodium and Potassium",
        "Gold and Platinum (and Silver/Copper)",
        "Calcium and Magnesium",
        "Zinc and Aluminium",
      ],
      correct: "B",
      topic: "Metallurgy & Refining",
      explanation:
        "Least reactive metals at the bottom of the activity series (Au, Pt, Ag, Cu) are found in the free state.",
    },
    {
      text: "In the electrolysis of molten NaCl to extract sodium metal, sodium is deposited at the _____ and chlorine gas is liberated at the _____.",
      options: [
        "Anode; Cathode",
        "Cathode (Na+ + e– -> Na); Anode (2Cl– -> Cl2 + 2e–)",
        "Both at cathode",
        "Both in solution",
      ],
      correct: "B",
      topic: "Metallurgy & Refining",
      explanation:
        "Positively charged Na+ ions migrate to the negatively charged cathode; Cl– ions migrate to the positively charged anode.",
    },
    {
      text: "How is copper obtained from its sulphide ore Cu2S by heating in air alone?",
      options: [
        "2Cu2S + 3O2 -> 2Cu2O + 2SO2, followed by 2Cu2O + Cu2S -> 6Cu + SO2",
        "Cu2S + C -> 2Cu + CS",
        "Electrolysis of Cu2S",
        "Calcination in limited air",
      ],
      correct: "A",
      topic: "Metallurgy & Refining",
      explanation:
        "Copper(I) sulphide is partially roasted to Cu2O, which then reduces remaining Cu2S on heating (auto-reduction).",
    },
    {
      text: "In the reaction 3MnO2(s) + 4Al(s) -> 3Mn(l) + 2Al2O3(s) + Heat, which substance is oxidised and which is reduced?",
      options: [
        "Al is oxidised; MnO2 is reduced",
        "MnO2 is oxidised; Al is reduced",
        "Both are reduced",
        "Both are oxidised",
      ],
      correct: "A",
      topic: "Metallurgy & Refining",
      explanation:
        "Al gains oxygen (oxidised to Al2O3) and MnO2 loses oxygen (reduced to Mn).",
    },
    {
      text: "Why is an iron frying pan best prevented from rusting by applying grease or paint or zinc coating? Note NCERT Ex Q2: Which method is suitable for preventing an iron frying pan from rusting?",
      options: [
        "Applying grease",
        "Applying paint",
        "Applying a coating of zinc (galvanisation)",
        "All of the above",
      ],
      correct: "C",
      topic: "Corrosion & Alloys",
      explanation:
        "Grease and paint burn/peel off when a frying pan is heated on a stove; applying a coating of zinc is suitable (NCERT Ex Q2).",
    },
    {
      text: "In electrolytic refining of copper, where do the insoluble impurities settle?",
      options: [
        "At the bottom of the cathode",
        "At the bottom of the anode (known as anode mud)",
        "Floating on the surface",
        "Inside the battery",
      ],
      correct: "B",
      topic: "Metallurgy & Refining",
      explanation:
        "Insoluble impurities settle below the anode as anode mud, while soluble impurities go into the electrolyte.",
    },
    {
      text: "Which of the following is a liquid non-metal at room temperature?",
      options: ["Mercury", "Bromine", "Iodine", "Chlorine"],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Bromine is the only non-metal that is liquid at room temperature.",
    },
    {
      text: "Why does calcium float when placed in cold water, and magnesium float when placed in hot water?",
      options: [
        "Their density is less than 0.1 g/cm3",
        "Bubbles of hydrogen gas formed stick to the surface of the metal",
        "They melt into oil",
        "They absorb air",
      ],
      correct: "B",
      topic: "Chemical Reactions of Metals",
      explanation:
        "Evolved H2 gas bubbles cling to the metal surface, making it buoyant.",
    },
    {
      text: "Which two metals will displace hydrogen from dilute acids, and which two will NOT?",
      options: [
        "Displace: Cu, Ag; Will not: Zn, Fe",
        "Displace: Mg, Zn (above [H]); Will not: Cu, Ag (below [H])",
        "Displace: Au, Hg; Will not: Na, K",
        "All metals displace hydrogen",
      ],
      correct: "B",
      topic: "Reactivity Series & Ionic Compounds",
      explanation:
        "Metals above [H] in the reactivity series displace H2 from dilute acids; metals below [H] (Cu, Hg, Ag, Au) do not.",
    },
    {
      text: "How do non-metals react with hydrogen and with dilute acids?",
      options: [
        "They displace H2 from dilute acids",
        "They do NOT displace H2 from dilute acids; they react with hydrogen to form covalent hydrides",
        "They form ionic hydroxides",
        "They form basic oxides",
      ],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Non-metals are electron acceptors, so they cannot supply electrons to H+ ions of acids; with H2 they form covalent hydrides (e.g., NH3, H2S).",
    },
    {
      text: "Which ionic compound in Table 3.4 has the highest melting point (2850 K)?",
      options: ["NaCl", "LiCl", "CaO", "MgCl2"],
      correct: "C",
      topic: "Reactivity Series & Ionic Compounds",
      explanation:
        "CaO (m.p. 2850 K, b.p. 3120 K) has very strong attraction between doubly charged Ca2+ and O2– ions.",
    },
    {
      text: "What is the weight and height of the ancient rust-resistant Iron Pillar near Qutub Minar in Delhi?",
      options: [
        "8 m high and 6 tonnes (6000 kg)",
        "12 m high and 10 tonnes",
        "4 m high and 2 tonnes",
        "15 m high and 8 tonnes",
      ],
      correct: "A",
      topic: "Corrosion & Alloys",
      explanation:
        "NCERT More to Know: Built >1600 years ago, it is 8 m high and weighs 6 tonnes (6000 kg).",
    },
    {
      text: "Which alloy has a low melting point and is used for welding electrical wires together?",
      options: ["Brass", "Bronze", "Solder (Pb and Sn)", "Stainless steel"],
      correct: "C",
      topic: "Corrosion & Alloys",
      explanation:
        "Solder (alloy of lead and tin) has a low melting point and is used for welding electrical wires.",
    },
    {
      text: "When a zinc oxide (ZnO) sample is heated with carbon (coke), metallic zinc is obtained along with:",
      options: ["CO2", "CO (carbon monoxide)", "CH4", "H2O"],
      correct: "B",
      topic: "Metallurgy & Refining",
      explanation:
        "ZnO(s) + C(s) -> Zn(s) + CO(g).",
    },
    {
      text: "Which of the following metals does NOT corrode easily?",
      options: ["Iron", "Gold and Platinum", "Sodium", "Magnesium"],
      correct: "B",
      topic: "Corrosion & Alloys",
      explanation:
        "Gold and platinum lie at the bottom of the reactivity series and do not react with oxygen, water, or dilute acids.",
    },
    {
      text: "When sodium oxide (Na2O) and potassium oxide (K2O) dissolve in water, they produce:",
      options: [
        "Acids",
        "Alkalis (NaOH and KOH)",
        "Neutral gases",
        "Insoluble precipitates",
      ],
      correct: "B",
      topic: "Chemical Reactions of Metals",
      explanation:
        "Na2O(s) + H2O(l) -> 2NaOH(aq); K2O(s) + H2O(l) -> 2KOH(aq).",
    },
    {
      text: "Which property of metals makes them suitable for making school bells and musical instrument strings?",
      options: ["Malleability", "Sonority", "Low density", "Brittleness"],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Metals that produce a ringing sound on striking a hard surface are called sonorous.",
    },
    {
      text: "Why are electric wires in homes coated with PVC or rubber-like material?",
      options: [
        "To make them conduct faster",
        "PVC/rubber are insulators that prevent electric shock",
        "To increase melting point",
        "To make them ductile",
      ],
      correct: "B",
      topic: "Physical Properties & Exceptions",
      explanation:
        "Metals are good conductors of electricity, so insulating PVC/rubber prevents accidental shocks.",
    },
    {
      text: "When a zinc plate is dipped in copper sulphate solution, the blue colour fades because:",
      options: [
        "Copper displaces zinc",
        "Zinc displaces copper to form colourless zinc sulphate solution",
        "Zinc dissolves without reaction",
        "Copper oxidises water",
      ],
      correct: "B",
      topic: "Reactivity Series & Ionic Compounds",
      explanation:
        "Zn + CuSO4 -> ZnSO4 + Cu.",
    },
  ]
);

export const SCI10_CH3_TESTS: SeedTestEntry[] = [
  sci10Ch3Topic1,
  sci10Ch3Topic2,
  sci10Ch3Topic3,
  sci10Ch3Chapter,
];
