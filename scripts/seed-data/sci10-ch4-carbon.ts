import { buildSeedEntry, type SeedTestEntry } from "./types";

const sci10Ch4Topic1 = buildSeedEntry(
  {
    id: "sci10-c4-t1",
    slug: "class-10-science-c4-covalent-bonding-allotropes-catenation",
    title: "Carbon & its Compounds: Covalent Bonding, Allotropes & Catenation",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering why carbon forms covalent bonds, electron dot structures (H2, O2, N2, CH4, CO2, S8), diamond/graphite/fullerene, catenation, and tetravalency.",
    topics: [
      "Carbon Abundance & Covalent Bonding",
      "Single, Double & Triple Covalent Bonds",
      "Allotropes of Carbon",
      "Catenation & Tetravalency",
      "Wöhler & Organic Compounds",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 4", "Covalent Bond", "Allotropes", "Topic Test"],
  },
  [
    {
      text: "What percentage of carbon is present in the earth's crust (as minerals) and in the atmosphere (as CO2)?",
      options: [
        "0.2% in crust and 0.3% in atmosphere",
        "0.02% in crust and 0.03% in atmosphere",
        "2% in crust and 3% in atmosphere",
        "0.002% in crust and 0.003% in atmosphere",
      ],
      correct: "B",
      topic: "Carbon Abundance & Covalent Bonding",
      explanation:
        "The earth's crust has only 0.02% carbon in minerals and the atmosphere has 0.03% CO2.",
    },
    {
      text: "Why does carbon (atomic number 6; configuration 2,4) NOT form C4– anion or C4+ cation?",
      options: [
        "C4– is unstable because 6 protons cannot easily hold 10 electrons; C4+ requires enormous energy to remove 4 electrons",
        "Carbon has 8 valence electrons",
        "Carbon is a noble gas",
        "Carbon is a metal",
      ],
      correct: "A",
      topic: "Carbon Abundance & Covalent Bonding",
      explanation:
        "Carbon overcomes this difficulty by sharing its four valence electrons to form covalent bonds.",
    },
    {
      text: "Why do covalent carbon compounds generally have low melting/boiling points and poor electrical conductivity?",
      options: [
        "They have weak intramolecular bonds",
        "They have weak inter-molecular forces of attraction and their bonding does not give rise to ions",
        "They are all gases",
        "They have giant ionic lattices",
      ],
      correct: "B",
      topic: "Carbon Abundance & Covalent Bonding",
      explanation:
        "Bonds within a covalent molecule are strong, but inter-molecular forces are weak and no ions are formed.",
    },
    {
      text: "How many shared pairs of electrons (covalent bonds) exist between the two atoms in H2, O2, and N2 molecules respectively?",
      options: [
        "1 (single), 2 (double), 3 (triple)",
        "2, 1, 3",
        "1, 3, 2",
        "3, 2, 1",
      ],
      correct: "A",
      topic: "Single, Double & Triple Covalent Bonds",
      explanation:
        "H2 has a single bond (1 shared pair), O2 has a double bond (2 shared pairs), and N2 has a triple bond (3 shared pairs).",
    },
    {
      text: "In an ammonia (NH3) molecule, what type of covalent bonds are present between N and H?",
      options: [
        "Three single covalent bonds",
        "One double bond and one single bond",
        "One triple bond",
        "Ionic bonds",
      ],
      correct: "A",
      topic: "Single, Double & Triple Covalent Bonds",
      explanation:
        "Nitrogen (2,5) shares one electron with each of three H atoms, forming three single covalent bonds (with one lone pair on N).",
    },
    {
      text: "In a molecule of sulphur (S8), how are the eight sulphur atoms arranged?",
      options: [
        "In a straight chain",
        "Joined together in the form of an 8-membered ring (crown shape)",
        "In a triple-bonded dimer",
        "As ionic lattice",
      ],
      correct: "B",
      topic: "Single, Double & Triple Covalent Bonds",
      explanation:
        "Each sulphur atom (2,8,6) shares 2 electrons with two adjacent S atoms in an 8-membered ring.",
    },
    {
      text: "Which statement correctly compares the structures of Diamond and Graphite?",
      options: [
        "In diamond, each C is bonded to 4 other C atoms (rigid 3D structure); in graphite, each C is bonded to 3 other C atoms in hexagonal layers (with one double bond)",
        "In diamond, each C is bonded to 3 C atoms",
        "Graphite has a rigid 3D tetrahedral structure",
        "Diamond conducts electricity while graphite is an insulator",
      ],
      correct: "A",
      topic: "Allotropes of Carbon",
      explanation:
        "Diamond is the hardest natural substance (4 bonds per C, 3D); graphite is smooth, slippery, and conducts electricity (hexagonal layers with delocalised electrons).",
    },
    {
      text: "Buckminsterfullerene (C-60) is an allotrope of carbon in which 60 carbon atoms are arranged in the shape of:",
      options: [
        "A flat sheet",
        "A football (resembling the geodesic dome designed by US architect Buckminster Fuller)",
        "A cube",
        "A cylinder",
      ],
      correct: "B",
      topic: "Allotropes of Carbon",
      explanation:
        "C-60 has carbon atoms arranged in a football-like geodesic dome structure.",
    },
    {
      text: "How can synthetic diamonds be produced from pure carbon?",
      options: [
        "By cooling carbon in liquid nitrogen",
        "By subjecting pure carbon to very high pressure and temperature",
        "By dissolving graphite in water",
        "By burning coal in air",
      ],
      correct: "B",
      topic: "Allotropes of Carbon",
      explanation:
        "Subjecting pure carbon to very high pressure and temperature produces small synthetic diamonds indistinguishable from natural diamonds.",
    },
    {
      text: "The unique ability of carbon to form strong bonds with other carbon atoms, giving rise to long chains, branched chains, and rings, is called:",
      options: ["Isomerism", "Catenation", "Allotropy", "Polymerisation"],
      correct: "B",
      topic: "Catenation & Tetravalency",
      explanation:
        "Catenation is self-linking of carbon atoms into chains, branches, and rings.",
    },
    {
      text: "Why are the bonds formed by carbon with other elements exceptionally strong and stable compared to elements with bigger atoms?",
      options: [
        "Carbon has a small atomic size, enabling its nucleus to hold onto shared electron pairs strongly",
        "Carbon is radioactive",
        "Carbon has 6 shells",
        "Carbon has zero electronegativity",
      ],
      correct: "A",
      topic: "Catenation & Tetravalency",
      explanation:
        "Carbon's small size allows its nucleus to hold shared electron pairs tightly, forming very strong covalent bonds.",
    },
    {
      text: "Silicon also shows some catenation with hydrogen up to 7 or 8 atoms, but unlike carbon compounds, these silicon hydrides are:",
      options: [
        "Completely inert",
        "Very reactive (unstable)",
        "Ionic solids",
        "Conductors of electricity",
      ],
      correct: "B",
      topic: "Catenation & Tetravalency",
      explanation:
        "Silicon chains of 7–8 atoms are very reactive, whereas C–C bonds are very strong and stable.",
    },
    {
      text: "Who disproved the 'vital force' theory in 1828 by synthesising urea from ammonium cyanate?",
      options: [
        "Antoine Lavoisier",
        "Friedrich Wöhler",
        "John Dalton",
        "Dmitri Mendeleev",
      ],
      correct: "B",
      topic: "Wöhler & Organic Compounds",
      explanation:
        "Friedrich Wöhler synthesised urea from ammonium cyanate in 1828, disproving that organic compounds needed a 'vital force'.",
    },
    {
      text: "Which carbon-containing compounds are NOT studied under organic chemistry (historically treated as inorganic)?",
      options: [
        "Alkanes and alkenes",
        "Carbides, oxides of carbon (CO, CO2), carbonate, and hydrogencarbonate salts",
        "Alcohols and carboxylic acids",
        "Esters and soaps",
      ],
      correct: "B",
      topic: "Wöhler & Organic Compounds",
      explanation:
        "NCERT notes: Carbon compounds except carbides, oxides of carbon, carbonate and hydrogencarbonate salts continue to be studied under organic chemistry.",
    },
    {
      text: "Methane (CH4) is widely used as a fuel and is a major component of:",
      options: [
        "LPG only",
        "Bio-gas and Compressed Natural Gas (CNG)",
        "Water gas",
        "Coal tar",
      ],
      correct: "B",
      topic: "Single, Double & Triple Covalent Bonds",
      explanation:
        "Methane is a major component of bio-gas and CNG.",
    },
  ]
);

const sci10Ch4Topic2 = buildSeedEntry(
  {
    id: "sci10-c4-t2",
    slug: "class-10-science-c4-hydrocarbons-homologous-nomenclature",
    title: "Carbon & its Compounds: Hydrocarbons, Isomers, Homologous Series & IUPAC",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering saturated vs unsaturated hydrocarbons, structural isomers, cyclohexane & benzene, functional groups, homologous series, and IUPAC naming.",
    topics: [
      "Saturated & Unsaturated Hydrocarbons",
      "Structural Isomers & Cyclic Compounds",
      "Heteroatoms & Functional Groups",
      "Homologous Series",
      "IUPAC Nomenclature",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 4", "Hydrocarbons", "Homologous Series", "IUPAC"],
  },
  [
    {
      text: "What are the general formulae of Alkanes, Alkenes, and Alkynes respectively?",
      options: [
        "CnH2n+2, CnH2n, CnH2n–2",
        "CnH2n, CnH2n+2, CnH2n–2",
        "CnH2n–2, CnH2n, CnH2n+2",
        "CnH2n+1, CnH2n, CnH2n–1",
      ],
      correct: "A",
      topic: "Saturated & Unsaturated Hydrocarbons",
      explanation:
        "Alkanes (saturated) = CnH2n+2; Alkenes (double bond) = CnH2n; Alkynes (triple bond) = CnH2n–2.",
    },
    {
      text: "Which class of hydrocarbons is MORE reactive: saturated (alkanes) or unsaturated (alkenes/alkynes)?",
      options: [
        "Saturated hydrocarbons",
        "Unsaturated hydrocarbons (due to double/triple bonds)",
        "Both are equally unreactive",
        "Only cycloalkanes",
      ],
      correct: "B",
      topic: "Saturated & Unsaturated Hydrocarbons",
      explanation:
        "Unsaturated carbon compounds having double or triple bonds are more reactive than saturated compounds.",
    },
    {
      text: "Compounds with identical molecular formula (e.g., C4H10) but different structures (straight chain vs branched chain) are called:",
      options: [
        "Allotropes",
        "Structural isomers",
        "Homologues",
        "Isotopes",
      ],
      correct: "B",
      topic: "Structural Isomers & Cyclic Compounds",
      explanation:
        "Butane (n-butane) and isobutane (2-methylpropane) both have formula C4H10 and are structural isomers.",
    },
    {
      text: "How many structural isomers can be drawn for Pentane (C5H12)?",
      options: ["2", "3", "4", "5"],
      correct: "B",
      topic: "Structural Isomers & Cyclic Compounds",
      explanation:
        "Pentane (C5H12) has 3 structural isomers: n-pentane, isopentane (2-methylbutane), and neopentane (2,2-dimethylpropane).",
    },
    {
      text: "What are the molecular formulae of Cyclohexane (saturated ring) and Benzene (unsaturated aromatic ring)?",
      options: [
        "C6H14 and C6H12",
        "C6H12 and C6H6",
        "C6H6 and C6H12",
        "C5H10 and C6H6",
      ],
      correct: "B",
      topic: "Structural Isomers & Cyclic Compounds",
      explanation:
        "Cyclohexane is C6H12 (all single bonds); Benzene is C6H6 (alternating double bonds in a 6-carbon ring).",
    },
    {
      text: "What is the formula and number of single covalent bonds in Cyclopentane?",
      options: [
        "C5H10; 15 single covalent bonds (5 C–C + 10 C–H)",
        "C5H12; 16 single bonds",
        "C5H8; 13 bonds",
        "C6H12; 18 bonds",
      ],
      correct: "A",
      topic: "Structural Isomers & Cyclic Compounds",
      explanation:
        "Cyclopentane is C5H10 with 5 C–C bonds in the ring and 10 C–H bonds = 15 single covalent bonds.",
    },
    {
      text: "In a hydrocarbon chain, an element (such as Cl, Br, O, N, S) that replaces one or more hydrogen atoms is called a:",
      options: ["Allotrope", "Heteroatom", "Isomer", "Catalyst"],
      correct: "B",
      topic: "Heteroatoms & Functional Groups",
      explanation:
        "The element replacing hydrogen in a carbon chain is referred to as a heteroatom.",
    },
    {
      text: "Identify the functional groups: –OH, –CHO, >C=O, and –COOH respectively.",
      options: [
        "Alcohol, Aldehyde, Ketone, Carboxylic acid",
        "Aldehyde, Alcohol, Carboxylic acid, Ketone",
        "Ketone, Aldehyde, Alcohol, Ester",
        "Alcohol, Ketone, Aldehyde, Carboxylic acid",
      ],
      correct: "A",
      topic: "Heteroatoms & Functional Groups",
      explanation:
        "Table 4.3: –OH = Alcohol, –CHO = Aldehyde, >C=O = Ketone, –COOH = Carboxylic acid.",
    },
    {
      text: "Successive members of a homologous series differ by a _____ unit and a molecular mass of _____.",
      options: [
        "–CH3–; 15 u",
        "–CH2–; 14 u",
        "–C2H4–; 28 u",
        "–OH; 17 u",
      ],
      correct: "B",
      topic: "Homologous Series",
      explanation:
        "Each successive member differs by –CH2– (12 + 2×1 = 14 u).",
    },
    {
      text: "In a homologous series, as molecular mass increases:",
      options: [
        "Chemical properties change completely, while physical properties stay identical",
        "Physical properties (m.p., b.p., solubility) show a gradation, while chemical properties remain similar",
        "Both m.p. and b.p. decrease",
        "Functional group changes",
      ],
      correct: "B",
      topic: "Homologous Series",
      explanation:
        "Melting and boiling points increase with molecular mass (gradation in physical properties), while chemical properties determined by the functional group remain similar.",
    },
    {
      text: "What is the IUPAC name of CH3–CH2–Br and H–CHO?",
      options: [
        "Bromoethane and Methanal",
        "Bromomethane and Ethanal",
        "Bromoethane and Methanol",
        "Bromopropane and Methanone",
      ],
      correct: "A",
      topic: "IUPAC Nomenclature",
      explanation:
        "CH3–CH2–Br (2 carbons + bromo prefix) = Bromoethane; H–CHO (1 carbon + –al suffix) = Methanal.",
    },
    {
      text: "What is the IUPAC name of a 6-carbon straight chain with a triple bond at C-1 (CH3–CH2–CH2–CH2–C≡CH)?",
      options: ["Hexane", "Hexene", "Hexyne", "Pentyne"],
      correct: "C",
      topic: "IUPAC Nomenclature",
      explanation:
        "6 carbons with a triple bond is Hexyne (specifically hex-1-yne; NCERT Table/Q5(iii) names it Hexyne).",
    },
    {
      text: "What are the IUPAC suffixes for Alcohol, Aldehyde, Ketone, and Carboxylic acid respectively?",
      options: [
        "-ol, -al, -one, -oic acid",
        "-al, -ol, -one, -oic acid",
        "-one, -al, -ol, -oic acid",
        "-oic acid, -one, -al, -ol",
      ],
      correct: "A",
      topic: "IUPAC Nomenclature",
      explanation:
        "Table 4.4: Alcohol (-ol), Aldehyde (-al), Ketone (-one), Carboxylic acid (-oic acid).",
    },
    {
      text: "Which is the first member of the alkene homologous series?",
      options: ["Methene (CH2)", "Ethene (C2H4)", "Propene (C3H6)", "Ethyne (C2H2)"],
      correct: "B",
      topic: "Homologous Series",
      explanation:
        "A C=C double bond requires at least 2 carbon atoms, so ethene (C2H4) is the first member of alkenes.",
    },
    {
      text: "Which compound is a ketone with 4 carbon atoms?",
      options: ["Butanal", "Butanone", "Butanol", "Butanoic acid"],
      correct: "B",
      topic: "IUPAC Nomenclature",
      explanation:
        "Butane - 'e' + 'one' = Butanone (CH3–CO–CH2–CH3).",
    },
  ]
);

const sci10Ch4Topic3 = buildSeedEntry(
  {
    id: "sci10-c4-t3",
    slug: "class-10-science-c4-reactions-ethanol-ethanoic-acid-soaps",
    title: "Carbon & its Compounds: Reactions, Ethanol, Ethanoic Acid & Soaps",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering combustion, oxidation, addition (hydrogenation), substitution, ethanol & ethanoic acid reactions, esterification, saponification, and micelles/detergents.",
    topics: [
      "Combustion & Flame Colour",
      "Oxidation, Addition & Substitution",
      "Properties & Reactions of Ethanol",
      "Ethanoic Acid, Esterification & Saponification",
      "Soaps, Micelles & Detergents",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 4", "Ethanol", "Ethanoic Acid", "Soaps"],
  },
  [
    {
      text: "Saturated hydrocarbons generally burn with a _____, whereas unsaturated carbon compounds burn with a _____.",
      options: [
        "Yellow sooty flame; Clean blue flame",
        "Clean blue flame; Yellow flame with lots of black smoke",
        "Green flame; Red flame",
        "No flame; Blue flame",
      ],
      correct: "B",
      topic: "Combustion & Flame Colour",
      explanation:
        "Saturated hydrocarbons burn cleanly with a blue flame in sufficient air; unsaturated compounds (higher carbon %) give a yellow sooty flame.",
    },
    {
      text: "If the bottoms of cooking vessels get blackened on a gas/kerosene stove, what does it indicate?",
      options: [
        "The fuel is pure",
        "The air holes are blocked, causing incomplete combustion and fuel wastage",
        "Too much oxygen is entering",
        "The vessel is made of copper",
      ],
      correct: "B",
      topic: "Combustion & Flame Colour",
      explanation:
        "Blocked air inlets limit oxygen supply, causing incomplete combustion even of saturated hydrocarbons and depositing black soot.",
    },
    {
      text: "Why is a mixture of OXYGEN and ethyne burnt for welding instead of air and ethyne?",
      options: [
        "Air has no oxygen",
        "Ethyne burns in air (only ~21% O2) with incomplete combustion and a sooty flame at lower temperature, whereas pure oxygen gives complete combustion and a very high temperature flame",
        "Nitrogen in air explodes",
        "Oxygen is heavier",
      ],
      correct: "B",
      topic: "Combustion & Flame Colour",
      explanation:
        "Pure oxygen ensures complete combustion of ethyne (oxy-acetylene flame) producing high heat without soot.",
    },
    {
      text: "Which oxidising agents convert ethanol (CH3CH2OH) into ethanoic acid (CH3COOH)?",
      options: [
        "Nickel and Hydrogen",
        "Alkaline KMnO4 + Heat, or acidified K2Cr2O7 + Heat",
        "Conc. H2SO4 at 443 K",
        "Sodium metal",
      ],
      correct: "B",
      topic: "Oxidation, Addition & Substitution",
      explanation:
        "Alkaline potassium permanganate or acidified potassium dichromate add oxygen to ethanol to oxidise it to ethanoic acid.",
    },
    {
      text: "Hydrogenation of vegetable oils (containing unsaturated carbon chains) to saturated fats uses which catalyst?",
      options: [
        "Iron",
        "Nickel (or Palladium)",
        "Alkaline KMnO4",
        "Conc. H2SO4",
      ],
      correct: "B",
      topic: "Oxidation, Addition & Substitution",
      explanation:
        "Unsaturated hydrocarbons add H2 in the presence of Pd or Ni catalysts (addition reaction).",
    },
    {
      text: "In the presence of sunlight, methane reacts rapidly with chlorine (CH4 + Cl2 -> CH3Cl + HCl). This is an example of:",
      options: [
        "Addition reaction",
        "Substitution reaction",
        "Combustion reaction",
        "Esterification",
      ],
      correct: "B",
      topic: "Oxidation, Addition & Substitution",
      explanation:
        "Chlorine replaces hydrogen atoms one by one in saturated hydrocarbons (substitution reaction).",
    },
    {
      text: "When a small piece of sodium is dropped into ethanol, which gas is evolved and what is the other product?",
      options: [
        "CO2 gas and sodium acetate",
        "H2 gas and sodium ethoxide (CH3CH2ONa)",
        "O2 gas and ethene",
        "CH4 gas and NaOH",
      ],
      correct: "B",
      topic: "Properties & Reactions of Ethanol",
      explanation:
        "2Na + 2CH3CH2OH -> 2CH3CH2ONa (sodium ethoxide) + H2(g).",
    },
    {
      text: "Heating ethanol at 443 K with excess concentrated H2SO4 gives ethene (CH2=CH2) and H2O. Here concentrated H2SO4 acts as a:",
      options: [
        "Oxidising agent",
        "Dehydrating agent",
        "Reducing agent",
        "Neutralising agent",
      ],
      correct: "B",
      topic: "Properties & Reactions of Ethanol",
      explanation:
        "Conc. H2SO4 removes a water molecule from ethanol (dehydration) to form ethene.",
    },
    {
      text: "Why is industrial ethanol denatured by adding poisonous methanol and blue dyes?",
      options: [
        "To improve its fuel efficiency",
        "To make it unfit for drinking and prevent misuse (methanol oxidises to methanal in liver, coagulates protoplasm, and causes blindness/death)",
        "To turn it into vinegar",
        "To make soap",
      ],
      correct: "B",
      topic: "Properties & Reactions of Ethanol",
      explanation:
        "Denatured alcohol contains toxic methanol and dye so it is not misused as a beverage.",
    },
    {
      text: "Why is pure ethanoic acid (melting point 290 K) called 'glacial acetic acid'?",
      options: [
        "It is found only in glaciers",
        "It often freezes into ice-like crystals during winter in cold climates",
        "It is a strong mineral acid",
        "It is used in ice cream",
      ],
      correct: "B",
      topic: "Ethanoic Acid, Esterification & Saponification",
      explanation:
        "Pure ethanoic acid melts/freezes at 290 K (17 °C), solidifying during winter; 5–8% aqueous solution is vinegar.",
    },
    {
      text: "Warming ethanoic acid and absolute ethanol in the presence of a few drops of concentrated H2SO4 produces a sweet-smelling substance (used in perfumes/flavouring). This reaction is called:",
      options: ["Saponification", "Esterification", "Hydrogenation", "Combustion"],
      correct: "B",
      topic: "Ethanoic Acid, Esterification & Saponification",
      explanation:
        "CH3COOH + CH3CH2OH <--(Acid)--> CH3COOCH2CH3 (ester) + H2O.",
    },
    {
      text: "Treating an ester (CH3COOC2H5) with sodium hydroxide (NaOH) converts it back to ethanol and sodium ethanoate. This reaction is known as:",
      options: ["Esterification", "Saponification", "Neutralisation", "Fermentation"],
      correct: "B",
      topic: "Ethanoic Acid, Esterification & Saponification",
      explanation:
        "Alkaline hydrolysis of esters is called saponification because it is used in the preparation of soap.",
    },
    {
      text: "How can you distinguish experimentally between an alcohol (ethanol) and a carboxylic acid (ethanoic acid)?",
      options: [
        "Add NaHCO3 / Na2CO3: ethanoic acid gives brisk effervescence of CO2 (turns lime water milky), whereas ethanol does not react",
        "Add water: only ethanol dissolves",
        "Burn both: only acid burns",
        "Cannot be distinguished",
      ],
      correct: "A",
      topic: "Ethanoic Acid, Esterification & Saponification",
      explanation:
        "Ethanoic acid reacts with Na2CO3/NaHCO3 to evolve CO2, and also turns blue litmus red; ethanol does neither.",
    },
    {
      text: "In a soap micelle suspended in water, which part of the soap molecule points INWARD toward the oily dirt and which part points OUTWARD toward water?",
      options: [
        "Ionic hydrophilic head inward; hydrocarbon tail outward",
        "Hydrophobic hydrocarbon tail inward (toward oil); hydrophilic ionic end (Na+) outward (toward water)",
        "Both ends inward",
        "Both ends outward",
      ],
      correct: "B",
      topic: "Soaps, Micelles & Detergents",
      explanation:
        "Hydrophobic tails dissolve in the oily dirt at the centre while hydrophilic ionic heads face water outside, keeping micelles suspended as a colloid (which scatters light, appearing cloudy).",
    },
    {
      text: "Why do soaps form insoluble white curdy 'scum' in hard water, whereas detergents remain effective?",
      options: [
        "Soaps react with Ca2+ and Mg2+ ions in hard water to form insoluble salts (scum); detergents are sodium salts of sulphonic acids or ammonium salts that do NOT form insoluble precipitates with Ca2+/Mg2+",
        "Detergents boil hard water",
        "Soaps are stronger acids",
        "Hard water has no ions",
      ],
      correct: "A",
      topic: "Soaps, Micelles & Detergents",
      explanation:
        "Detergents' charged ends do not precipitate with Ca2+ and Mg2+ ions present in hard water.",
    },
  ]
);

const sci10Ch4Chapter = buildSeedEntry(
  {
    id: "sci10-c4-ch",
    slug: "class-10-science-c4-complete-chapter-test",
    title: "Chapter 4 Complete Test: Carbon and its Compounds",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Class 10 Chapter 4 test covering covalent bonding, allotropes, catenation, hydrocarbons, IUPAC, reactions, ethanol, ethanoic acid, and soaps/detergents.",
    topics: [
      "Covalent Bonding & Allotropes",
      "Versatile Nature & Hydrocarbons",
      "Functional Groups & IUPAC",
      "Chemical Properties",
      "Ethanol, Ethanoic Acid & Soaps",
    ],
    tags: ["Class 10", "Science", "Chemistry", "Chapter 4", "Chapter Test", "Carbon Compounds"],
  },
  [
    {
      text: "How many covalent bonds are present in Ethane (C2H6)?",
      options: ["6", "7", "8", "5"],
      correct: "B",
      topic: "Covalent Bonding & Allotropes",
      explanation:
        "Ethane has 1 C–C bond and 6 C–H bonds = 7 single covalent bonds.",
    },
    {
      text: "How many double bonds are present in an Ethene (C2H4) molecule, and how many triple bonds in Ethyne (C2H2)?",
      options: [
        "1 double bond in ethene; 1 triple bond in ethyne",
        "2 double bonds in ethene; 2 triple bonds in ethyne",
        "1 triple bond in ethene; 1 double bond in ethyne",
        "Only single bonds in both",
      ],
      correct: "A",
      topic: "Versatile Nature & Hydrocarbons",
      explanation:
        "Ethene is H2C=CH2 (one C=C double bond); Ethyne is HC≡CH (one C≡C triple bond).",
    },
    {
      text: "In an electron dot structure of carbon dioxide (CO2), how many electrons are shared between carbon and each oxygen atom?",
      options: [
        "1 pair (single bond)",
        "2 pairs (double bond: O=C=O)",
        "3 pairs (triple bond)",
        "4 pairs",
      ],
      correct: "B",
      topic: "Covalent Bonding & Allotropes",
      explanation:
        "Carbon shares 2 electrons with each of two oxygen atoms, forming two double bonds (O=C=O).",
    },
    {
      text: "Which allotrope of carbon is the hardest natural substance known, and which is smooth, slippery, and conducts electricity?",
      options: [
        "Graphite; Diamond",
        "Diamond; Graphite",
        "Fullerene; Diamond",
        "Coal; Fullerene",
      ],
      correct: "B",
      topic: "Covalent Bonding & Allotropes",
      explanation:
        "Diamond is the hardest natural substance; graphite is smooth, slippery, and a good conductor of electricity.",
    },
    {
      text: "The two characteristic properties of carbon that lead to the huge number of carbon compounds are:",
      options: [
        "High density and malleability",
        "Catenation and Tetravalency",
        "Conductivity and Sonority",
        "Radioactivity and Lustre",
      ],
      correct: "B",
      topic: "Versatile Nature & Hydrocarbons",
      explanation:
        "Catenation (self-linking) and tetravalency (valency 4) enable millions of carbon compounds.",
    },
    {
      text: "Which of the following pairs belongs to the SAME homologous series?",
      options: [
        "CH4 and C2H4",
        "C2H4 (ethene) and C3H6 (propene)",
        "CH3OH and CH3COOH",
        "C2H6 and C2H2",
      ],
      correct: "B",
      topic: "Versatile Nature & Hydrocarbons",
      explanation:
        "C2H4 and C3H6 both belong to the alkene series (CnH2n) and differ by –CH2–.",
    },
    {
      text: "What is the difference in molecular mass between methanol (CH3OH) and ethanol (C2H5OH)?",
      options: ["12 u", "14 u", "16 u", "18 u"],
      correct: "B",
      topic: "Versatile Nature & Hydrocarbons",
      explanation:
        "Successive members of a homologous series differ by –CH2– = 12 + 2 = 14 u.",
    },
    {
      text: "Identify the functional group in Propanone (CH3–CO–CH3) and Propanal (CH3–CH2–CHO):",
      options: [
        "Ketone and Aldehyde",
        "Aldehyde and Ketone",
        "Alcohol and Carboxylic acid",
        "Ester and Alkene",
      ],
      correct: "A",
      topic: "Functional Groups & IUPAC",
      explanation:
        "Suffix '-one' denotes Ketone; suffix '-al' denotes Aldehyde.",
    },
    {
      text: "What is the IUPAC name of CH3–CH2–COOH?",
      options: [
        "Ethanoic acid",
        "Propanoic acid",
        "Propanal",
        "Propanol",
      ],
      correct: "B",
      topic: "Functional Groups & IUPAC",
      explanation:
        "3 carbon atoms (including the –COOH carbon) -> Propanoic acid.",
    },
    {
      text: "Why is the conversion of ethanol (CH3CH2OH) to ethanoic acid (CH3COOH) an oxidation reaction?",
      options: [
        "Because hydrogen is added",
        "Because oxygen is added (1 O -> 2 O) and hydrogen is removed (6 H -> 4 H)",
        "Because water is removed",
        "Because CO2 is released",
      ],
      correct: "B",
      topic: "Chemical Properties",
      explanation:
        "Ethanol gains an oxygen atom and loses two hydrogen atoms to form ethanoic acid.",
    },
    {
      text: "In Activity 4.5, when 5% alkaline KMnO4 is added drop by drop to warm ethanol, the purple colour of KMnO4 initially disappears because:",
      options: [
        "KMnO4 evaporates",
        "KMnO4 is consumed in oxidising ethanol to ethanoic acid (colour persists only after all ethanol is oxidised)",
        "Ethanol is purple",
        "It reacts with glass",
      ],
      correct: "B",
      topic: "Chemical Properties",
      explanation:
        "KMnO4 acts as an oxidising agent and is reduced while oxidising ethanol; once excess is added, the purple colour persists.",
    },
    {
      text: "Why should vegetable oils containing unsaturated fatty acids be chosen for cooking over animal fats?",
      options: [
        "Animal fats generally contain saturated fatty acids which are said to be harmful for health",
        "Vegetable oils have lower boiling point only",
        "Animal fats are liquids",
        "Vegetable oils cannot burn",
      ],
      correct: "A",
      topic: "Chemical Properties",
      explanation:
        "NCERT Section 4.3.3: Animal fats generally contain saturated fatty acids harmful for health; unsaturated vegetable oils are healthier.",
    },
    {
      text: "Which fuels contain nitrogen and sulphur, whose combustion produces oxides of sulphur and nitrogen as major pollutants?",
      options: [
        "Hydrogen and Ethanol",
        "Coal and Petroleum",
        "Biogas only",
        "Pure methane",
      ],
      correct: "B",
      topic: "Chemical Properties",
      explanation:
        "Coal and petroleum contain small amounts of N and S, producing SOx and NOx pollutants upon burning.",
    },
    {
      text: "What is the melting point and boiling point of pure acetic acid (CH3COOH) in Table 4.1?",
      options: [
        "m.p. 156 K, b.p. 351 K",
        "m.p. 290 K, b.p. 391 K",
        "m.p. 90 K, b.p. 111 K",
        "m.p. 209 K, b.p. 334 K",
      ],
      correct: "B",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Table 4.1: Acetic acid m.p. 290 K, b.p. 391 K; Ethanol m.p. 156 K, b.p. 351 K; Chloroform 209 K/334 K; Methane 90 K/111 K.",
    },
    {
      text: "Ethanol is used as an additive in petrol in some countries because it is a cleaner fuel that burns in sufficient air to give only:",
      options: [
        "CO and soot",
        "Carbon dioxide (CO2) and water (H2O)",
        "SO2 and NO2",
        "Methane",
      ],
      correct: "B",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Sugarcane molasses is fermented to ethanol, which burns cleanly to CO2 and H2O.",
    },
    {
      text: "Intake of even a small quantity of METHANOL can cause death and blindness because:",
      options: [
        "Methanol is oxidised to methanal in the liver, which reacts rapidly with cell components, coagulates protoplasm, and affects the optic nerve",
        "Methanol freezes blood",
        "Methanol is a strong base",
        "Methanol turns into soap",
      ],
      correct: "A",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Methanol is oxidised to methanal in the liver, coagulating protoplasm and damaging the optic nerve.",
    },
    {
      text: "When ethanoic acid reacts with sodium hydroxide, the salt formed is:",
      options: [
        "Sodium methanoate",
        "Sodium ethanoate / sodium acetate (CH3COONa)",
        "Sodium ethoxide",
        "Sodium carbonate",
      ],
      correct: "B",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "NaOH + CH3COOH -> CH3COONa + H2O.",
    },
    {
      text: "What happens when ethanoic acid reacts with sodium carbonate (Na2CO3) or sodium hydrogencarbonate (NaHCO3)?",
      options: [
        "H2 gas is evolved",
        "Sodium ethanoate, water, and CO2 gas (turns lime water milky) are formed",
        "An ester is formed",
        "No reaction",
      ],
      correct: "B",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "2CH3COOH + Na2CO3 -> 2CH3COONa + H2O + CO2.",
    },
    {
      text: "What are soaps chemically?",
      options: [
        "Sodium or potassium salts of long-chain carboxylic acids",
        "Sodium salts of sulphonic acids",
        "Esters of glycerol",
        "Alcohols",
      ],
      correct: "A",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Soaps are sodium or potassium salts of long-chain carboxylic acids; detergents are sodium salts of sulphonic acids or ammonium salts with Cl–/Br–.",
    },
    {
      text: "Why does a soap solution appear cloudy?",
      options: [
        "Soap does not dissolve at all",
        "Soap micelles are large enough to scatter light",
        "Soap reacts with glass",
        "Water turns into ice",
      ],
      correct: "B",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Soap micelles form a colloid in water and are large enough to scatter light.",
    },
    {
      text: "Why do soap micelles stay in solution as a colloid and NOT come together to precipitate?",
      options: [
        "Because of ion-ion repulsion between the charged ionic ends on the surface of micelles",
        "Because of gravity",
        "Because of covalent bonds between micelles",
        "Because oil is heavier than water",
      ],
      correct: "A",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Negatively charged ionic heads on the outer surface of micelles repel each other, preventing precipitation.",
    },
    {
      text: "In Activity 4.10 (oil + water in tube A; oil + water + soap in tube B), in which test tube does the oil layer separate out FIRST after shaking?",
      options: [
        "Test tube A (without soap)",
        "Test tube B (with soap)",
        "Neither separates",
        "Both separate simultaneously",
      ],
      correct: "A",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Without soap (tube A), oil and water separate quickly; in tube B, soap forms an emulsion holding oil droplets in water.",
    },
    {
      text: "Why is agitation (beating, scrubbing, or washing machine rotation) necessary after adding soap to get clean clothes?",
      options: [
        "To heat the water",
        "To help dislodge the oily dirt trapped in soap micelles from the fabric fibres into the water",
        "To break covalent bonds in cloth",
        "To make water hard",
      ],
      correct: "B",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Mechanical agitation helps pull the oil-micelle droplets off the cloth surface so they can be rinsed away.",
    },
    {
      text: "Which compounds are produced when ethanol is heated with excess conc. H2SO4 at 443 K?",
      options: [
        "Ethane and H2O",
        "Ethene (CH2=CH2) and H2O",
        "Ethanoic acid",
        "Ethyne",
      ],
      correct: "B",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "CH3CH2OH --(Hot conc. H2SO4, 443 K)--> CH2=CH2 + H2O.",
    },
    {
      text: "Can you check whether water is hard by using a DETERGENT?",
      options: [
        "Yes, detergents form scum in hard water",
        "No, detergents produce foam effectively in both soft and hard water without forming scum",
        "Yes, detergents turn blue in hard water",
        "Detergents do not foam at all",
      ],
      correct: "B",
      topic: "Ethanol, Ethanoic Acid & Soaps",
      explanation:
        "Detergents lather well in both hard and soft water, so they cannot distinguish hard water from soft water (unlike soap, which forms scum in hard water).",
    },
  ]
);

export const SCI10_CH4_TESTS: SeedTestEntry[] = [
  sci10Ch4Topic1,
  sci10Ch4Topic2,
  sci10Ch4Topic3,
  sci10Ch4Chapter,
];
