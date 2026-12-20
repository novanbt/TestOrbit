import { buildSeedEntry, type SeedTestEntry } from "./types";

const u6Topic1 = buildSeedEntry(
  {
    id: "chem12-u6-t1",
    slug: "class-12-chemistry-u6-classification-iupac-preparation",
    title: "Haloalkanes & Haloarenes: Classification, C–X Bond & Preparation",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering allylic, benzylic, vinylic and aryl halides, IUPAC naming, C–X bond nature, Darzens, Finkelstein, Swarts, and Sandmeyer reactions.",
    topics: [
      "Classification of Halides",
      "IUPAC & Common Nomenclature",
      "Nature of C–X Bond",
      "Preparation from Alcohols & Alkenes",
      "Finkelstein, Swarts & Sandmeyer",
    ],
    tags: ["Class 12", "Chemistry", "Unit 6", "Haloalkanes", "NCERT", "Topic Test"],
  },
  [
    {
      text: "In an allylic halide, the halogen atom is bonded to which type of carbon atom?",
      options: [
        "An sp3-hybridised carbon adjacent to a C=C double bond",
        "An sp2-hybridised carbon of a C=C double bond",
        "An sp2-hybridised carbon of an aromatic ring",
        "An sp-hybridised carbon of a triple bond",
      ],
      correct: "A",
      topic: "Classification of Halides",
      explanation:
        "Allylic halides have the halogen bonded to an sp3-hybridised carbon atom next to a carbon-carbon double bond (C=C–C–X).",
    },
    {
      text: "Which of the following is a gem-dihalide?",
      options: [
        "Ethylene dichloride (CH2Cl–CH2Cl)",
        "Ethylidene chloride (CH3–CHCl2)",
        "1,3-Dichloropropane",
        "Benzyl chloride",
      ],
      correct: "B",
      topic: "Classification of Halides",
      explanation:
        "Geminal dihalides (gem-dihalides) have both halogen atoms attached to the same carbon atom, such as ethylidene chloride (CH3–CHCl2). Ethylene dichloride is a vicinal dihalide.",
    },
    {
      text: "What is the hybridisation of the carbon atom to which halogen is bonded in vinyl chloride (CH2=CH–Cl)?",
      options: ["sp3", "sp2", "sp", "dsp2"],
      correct: "B",
      topic: "Classification of Halides",
      explanation:
        "In vinylic halides, the halogen is bonded directly to an sp2-hybridised carbon atom of a carbon-carbon double bond.",
    },
    {
      text: "What is the correct IUPAC name of (CH3)3CCH2Br?",
      options: [
        "1-Bromo-2,2-dimethylpropane",
        "2,2-Dimethyl-1-bromopropane",
        "tert-Butylbromomethane",
        "1-Bromo-2-methylbutane",
      ],
      correct: "A",
      topic: "IUPAC & Common Nomenclature",
      explanation:
        "The longest chain has 3 carbons (propane) with bromo at C-1 and two methyl groups at C-2: 1-bromo-2,2-dimethylpropane.",
    },
    {
      text: "Which C–X bond has the highest bond enthalpy among methyl halides (CH3–X)?",
      options: ["CH3–F", "CH3–Cl", "CH3–Br", "CH3–I"],
      correct: "A",
      topic: "Nature of C–X Bond",
      explanation:
        "As the size of halogen increases from F to I, C–X bond length increases and bond dissociation enthalpy decreases. Hence CH3–F has the highest bond enthalpy (452 kJ/mol).",
    },
    {
      text: "Among CH3F, CH3Cl, CH3Br, and CH3I, which molecule has the highest dipole moment?",
      options: ["CH3F", "CH3Cl", "CH3Br", "CH3I"],
      correct: "B",
      topic: "Nature of C–X Bond",
      explanation:
        "CH3Cl has a slightly higher dipole moment (1.860 D) than CH3F (1.847 D) because the C–Cl bond length is significantly larger than C–F, outweighing fluorine's higher electronegativity.",
    },
    {
      text: "Which reagent is preferred for converting an alcohol (R–OH) into an alkyl chloride (R–Cl) because the byproducts are escapable gases?",
      options: ["PCl5", "PCl3", "SOCl2 (thionyl chloride)", "NaCl / H2SO4"],
      correct: "C",
      topic: "Preparation from Alcohols & Alkenes",
      explanation:
        "Thionyl chloride (SOCl2) reacts with alcohols to give R–Cl along with SO2(g) and HCl(g), both of which escape, leaving pure alkyl chloride (Darzens method).",
    },
    {
      text: "Lucas reagent, used to distinguish 1°, 2°, and 3° alcohols, is a mixture of:",
      options: [
        "Conc. HNO3 + ZnCl2",
        "Conc. HCl + anhydrous ZnCl2",
        "Conc. H2SO4 + NaBr",
        "PCl5 + pyridine",
      ],
      correct: "B",
      topic: "Preparation from Alcohols & Alkenes",
      explanation:
        "Lucas reagent is concentrated HCl with anhydrous ZnCl2. Tertiary alcohols react immediately to form turbidity, secondary within ~5 minutes, and primary do not react at room temperature.",
    },
    {
      text: "Free radical chlorination of propane gives 1-chloropropane and 2-chloropropane. Which statement is true?",
      options: [
        "Only 1-chloropropane is formed",
        "Only 2-chloropropane is formed",
        "A mixture of isomeric mono- and polyhaloalkanes is formed, making separation difficult",
        "It proceeds via carbocation rearrangement",
      ],
      correct: "C",
      topic: "Preparation from Alcohols & Alkenes",
      explanation:
        "Free radical halogenation of alkanes yields a mixture of isomeric mono- and polyhaloalkanes that are difficult to separate into pure compounds.",
    },
    {
      text: "Addition of HBr to propene in the presence of benzoyl peroxide yields primarily:",
      options: [
        "2-Bromopropane",
        "1-Bromopropane",
        "1,2-Dibromopropane",
        "Allyl bromide",
      ],
      correct: "B",
      topic: "Preparation from Alcohols & Alkenes",
      explanation:
        "In the presence of peroxide (Kharasch effect), HBr adds to unsymmetrical alkenes via a free-radical mechanism giving the anti-Markovnikov product, 1-bromopropane.",
    },
    {
      text: "The Finkelstein reaction converts R–Cl or R–Br into R–I using:",
      options: [
        "KI in water",
        "NaI in dry acetone",
        "HI in ethanol",
        "I2 in red phosphorus",
      ],
      correct: "B",
      topic: "Finkelstein, Swarts & Sandmeyer",
      explanation:
        "In the Finkelstein reaction, alkyl chlorides/bromides react with NaI in dry acetone. Precipitated NaCl or NaBr is insoluble in dry acetone, driving the equilibrium forward by Le Chatelier's principle.",
    },
    {
      text: "Which reaction is specifically used to synthesise alkyl fluorides from alkyl chlorides or bromides?",
      options: [
        "Wurtz reaction",
        "Sandmeyer reaction",
        "Swarts reaction",
        "Fittig reaction",
      ],
      correct: "C",
      topic: "Finkelstein, Swarts & Sandmeyer",
      explanation:
        "Swarts reaction heats an alkyl chloride/bromide with a metallic fluoride such as AgF, Hg2F2, CoF2, or SbF3 to yield alkyl fluorides.",
    },
    {
      text: "In the Sandmeyer reaction, benzene diazonium chloride reacts with Cu2Cl2/HCl to form chlorobenzene. To prepare iodobenzene from benzene diazonium chloride, which reagent is used without a cuprous halide?",
      options: ["HI + Cu2I2", "KI (aqueous, warming)", "I2 / FeCl3", "NaI / dry acetone"],
      correct: "B",
      topic: "Finkelstein, Swarts & Sandmeyer",
      explanation:
        "Replacement of the diazonium group by iodine does not require cuprous halide; simply shaking benzene diazonium chloride with aqueous KI yields iodobenzene.",
    },
    {
      text: "Which reagent is used to convert benzene directly into chlorobenzene in the dark?",
      options: [
        "Cl2 / UV light",
        "Cl2 / anhydrous FeCl3",
        "HCl / ZnCl2",
        "SOCl2 / pyridine",
      ],
      correct: "B",
      topic: "Finkelstein, Swarts & Sandmeyer",
      explanation:
        "Electrophilic aromatic substitution of benzene with Cl2 in the dark in the presence of a Lewis acid catalyst such as Fe or FeCl3 yields chlorobenzene.",
    },
    {
      text: "Aryl halides cannot be prepared directly from phenols by reaction with HX/ZnCl2 or SOCl2 because:",
      options: [
        "Phenols are insoluble in HCl",
        "The C–O bond in phenol has partial double bond character and is stronger than in alcohols",
        "Phenols undergo immediate oxidation",
        "HX is too weak an acid",
      ],
      correct: "B",
      topic: "Preparation from Alcohols & Alkenes",
      explanation:
        "In phenols, resonance gives the C–O bond partial double bond character, making it much stronger and harder to cleave than the C–O single bond in alcohols.",
    },
  ]
);

const u6Topic2 = buildSeedEntry(
  {
    id: "chem12-u6-t2",
    slug: "class-12-chemistry-u6-sn1-sn2-stereochemistry-elimination",
    title: "Haloalkanes: SN1 vs SN2, Stereochemistry & Elimination",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Master nucleophilic substitution mechanisms (SN1 and SN2), ambident nucleophiles, optical activity, Walden inversion, racemisation, and Zaitsev's rule.",
    topics: [
      "SN2 Mechanism & Reactivity",
      "SN1 Mechanism & Carbocation Stability",
      "Ambident Nucleophiles",
      "Optical Activity & Stereochemistry",
      "Beta-Elimination & Zaitsev Rule",
    ],
    tags: ["Class 12", "Chemistry", "Unit 6", "SN1", "SN2", "Stereochemistry"],
  },
  [
    {
      text: "Which alkyl halide reacts fastest via the SN2 mechanism?",
      options: ["CH3Br", "(CH3)2CHBr", "(CH3)3CBr", "CH3CH2Br"],
      correct: "A",
      topic: "SN2 Mechanism & Reactivity",
      explanation:
        "SN2 reactions proceed via a backside attack and are sensitive to steric hindrance. Reactivity order is CH3X > 1° > 2° > 3°.",
    },
    {
      text: "What is the rate law and stereochemical outcome of an SN2 reaction on an optically active alkyl halide?",
      options: [
        "Rate = k[R–X], retention of configuration",
        "Rate = k[R–X][Nu–], inversion of configuration",
        "Rate = k[R–X], racemisation",
        "Rate = k[R–X][Nu–], retention of configuration",
      ],
      correct: "B",
      topic: "SN2 Mechanism & Reactivity",
      explanation:
        "SN2 is a single-step bimolecular reaction with second-order kinetics (Rate = k[R–X][Nu–]) and proceeds with complete inversion of configuration (Walden inversion).",
    },
    {
      text: "Which of the following undergoes SN1 hydrolysis most rapidly in aqueous ethanol?",
      options: [
        "CH3–Cl",
        "CH3CH2–Cl",
        "(CH3)3C–Cl",
        "C6H5–Cl",
      ],
      correct: "C",
      topic: "SN1 Mechanism & Carbocation Stability",
      explanation:
        "SN1 rate depends on the stability of the carbocation intermediate. (CH3)3C+ (3° carbocation) is most stable, so (CH3)3C–Cl reacts fastest via SN1.",
    },
    {
      text: "Why are allylic and benzylic halides highly reactive towards SN1 reactions?",
      options: [
        "They have very weak C–H bonds",
        "Their carbocations are stabilised by resonance",
        "They undergo direct backside attack easily",
        "They form carbanions readily",
      ],
      correct: "B",
      topic: "SN1 Mechanism & Carbocation Stability",
      explanation:
        "Allylic (CH2=CH–CH2+) and benzylic (C6H5CH2+) carbocations are resonance-stabilised, lowering the activation energy of the rate-determining C–X cleavage step in SN1.",
    },
    {
      text: "For a given alkyl group R, the reactivity order of alkyl halides towards both SN1 and SN2 reactions is:",
      options: [
        "R–F > R–Cl > R–Br > R–I",
        "R–I > R–Br > R–Cl > R–F",
        "R–Cl > R–Br > R–I > R–F",
        "R–Br > R–I > R–Cl > R–F",
      ],
      correct: "B",
      topic: "SN1 Mechanism & Carbocation Stability",
      explanation:
        "Iodide (I–) is the best leaving group because the C–I bond is the weakest and longest; thus R–I > R–Br > R–Cl > R–F.",
    },
    {
      text: "Reaction of ethyl bromide with KCN gives propanenitrile as the major product, whereas with AgCN it gives ethyl isocyanide. This is because:",
      options: [
        "KCN is covalent and AgCN is ionic",
        "KCN is predominantly ionic (attacks via C), while AgCN is covalent (lone pair on N attacks)",
        "AgCN causes elimination",
        "KCN reacts via SN1 while AgCN reacts via SN2",
      ],
      correct: "B",
      topic: "Ambident Nucleophiles",
      explanation:
        "CN– is an ambident nucleophile. KCN is ionic so free CN– attacks mainly through the more nucleophilic C atom forming nitriles, whereas AgCN is covalent in nature so attack occurs through the N lone pair forming isocyanides.",
    },
    {
      text: "What is the major product when bromoethane reacts with AgNO2?",
      options: [
        "Ethyl nitrite (CH3CH2–O–N=O)",
        "Nitroethane (CH3CH2–NO2)",
        "Ethanol",
        "Ethene",
      ],
      correct: "B",
      topic: "Ambident Nucleophiles",
      explanation:
        "With KNO2 (ionic), attack occurs via oxygen to give alkyl nitrites (R–ONO). With AgNO2 (covalent), attack occurs via nitrogen to give nitroalkanes (R–NO2).",
    },
    {
      text: "An equimolar mixture of d- and l-enantiomers (racemic mixture) is optically inactive because:",
      options: [
        "The molecules have no chiral carbon",
        "Rotation caused by one enantiomer is cancelled out by equal and opposite rotation of the other",
        "It has a plane of symmetry within each molecule",
        "The mixture does not interact with plane-polarised light",
      ],
      correct: "B",
      topic: "Optical Activity & Stereochemistry",
      explanation:
        "A racemic mixture (dl or ±) has zero net optical rotation due to external compensation: the dextrorotatory and laevorotatory molecules rotate plane-polarised light equally in opposite directions.",
    },
    {
      text: "Which of the following compounds is chiral (optically active)?",
      options: [
        "2-Bromopropane",
        "2-Bromobutane",
        "1-Bromobutane",
        "2-Bromo-2-methylpropane",
      ],
      correct: "B",
      topic: "Optical Activity & Stereochemistry",
      explanation:
        "In 2-bromobutane (CH3–CH(Br)–CH2CH3), C-2 is attached to four different groups (–H, –Br, –CH3, –CH2CH3), making it an asymmetric (chiral) carbon.",
    },
    {
      text: "Which process converts an optically active alkyl halide into a racemic mixture?",
      options: [
        "SN2 reaction",
        "SN1 reaction",
        "Dehydrohalogenation",
        "Finkelstein reaction",
      ],
      correct: "B",
      topic: "Optical Activity & Stereochemistry",
      explanation:
        "In SN1, the intermediate carbocation is sp2-hybridised and planar, allowing the nucleophile to attack from either face with nearly equal probability, resulting in racemisation.",
    },
    {
      text: "Boiling points of isomeric haloalkanes decrease with branching because:",
      options: [
        "Molecular mass decreases",
        "Surface area decreases, reducing van der Waals forces",
        "Dipole moment becomes zero",
        "Hydrogen bonding increases",
      ],
      correct: "B",
      topic: "SN2 Mechanism & Reactivity",
      explanation:
        "Branching makes the molecule more compact/spherical, decreasing its surface area and weakening intermolecular van der Waals forces of attraction.",
    },
    {
      text: "Heating 2-bromopentane with alcoholic KOH predominantly yields:",
      options: [
        "Pent-1-ene",
        "Pent-2-ene",
        "Pentan-2-ol",
        "2-Ethoxypentane",
      ],
      correct: "B",
      topic: "Beta-Elimination & Zaitsev Rule",
      explanation:
        "By Zaitsev's (Saytzeff's) rule, in dehydrohalogenation reactions, the preferred product is the alkene that has the greater number of alkyl groups attached to the doubly bonded carbon atoms (pent-2-ene ~81% vs pent-1-ene ~19%).",
    },
    {
      text: "When a haloalkane is treated with alcoholic KOH vs aqueous KOH, the major reactions are respectively:",
      options: [
        "Substitution and elimination",
        "Elimination and substitution",
        "Both give substitution",
        "Both give elimination",
      ],
      correct: "B",
      topic: "Beta-Elimination & Zaitsev Rule",
      explanation:
        "Alcoholic KOH favours β-elimination (forming alkenes), whereas aqueous KOH favours nucleophilic substitution (forming alcohols).",
    },
    {
      text: "Which of the following is true about enantiomers?",
      options: [
        "They have different boiling points",
        "They have identical melting points, boiling points, and solubilities, but rotate plane-polarised light in opposite directions",
        "They are superimposable mirror images",
        "They differ in refractive index",
      ],
      correct: "B",
      topic: "Optical Activity & Stereochemistry",
      explanation:
        "Enantiomers are non-superimposable mirror images with identical physical properties (b.p., m.p., solubility, refractive index) except the sign of optical rotation and reactivity towards chiral reagents.",
    },
    {
      text: "In an SN1 reaction, polar protic solvents (like water or alcohols) accelerate the reaction because they:",
      options: [
        "Increase steric hindrance",
        "Stabilise both the carbocation and the leaving halide ion by solvation",
        "Deprotonate the substrate",
        "Prevent ionisation of the C–X bond",
      ],
      correct: "B",
      topic: "SN1 Mechanism & Carbocation Stability",
      explanation:
        "Polar protic solvents have high dielectric constants and form ion-dipole / H-bond interactions that stabilise the separated carbocation and anion intermediates.",
    },
  ]
);

const u6Topic3 = buildSeedEntry(
  {
    id: "chem12-u6-t3",
    slug: "class-12-chemistry-u6-grignard-haloarenes-polyhalogens",
    title: "Haloalkanes & Haloarenes: Metals, Haloarenes & Polyhalogens",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Covers Grignard reagents, Wurtz/Fittig/Wurtz-Fittig reactions, low reactivity of haloarenes towards SN reactions, EAS of chlorobenzene, and polyhalogen compounds.",
    topics: [
      "Grignard Reagents",
      "Wurtz, Fittig & Wurtz-Fittig Reactions",
      "Haloarenes: SNAr & Resonance",
      "Electrophilic Substitution of Haloarenes",
      "Polyhalogen Compounds",
    ],
    tags: ["Class 12", "Chemistry", "Unit 6", "Haloarenes", "Grignard", "Polyhalogens"],
  },
  [
    {
      text: "Why must Grignard reagents (R–Mg–X) be prepared under strictly anhydrous conditions?",
      options: [
        "Moisture oxidises magnesium",
        "Grignard reagents react rapidly with water or any proton donor to form hydrocarbons",
        "Dry ether acts as an oxidising agent",
        "Water precipitates R–X",
      ],
      correct: "B",
      topic: "Grignard Reagents",
      explanation:
        "The C–Mg bond is highly polar with carbanion-like character on R. Grignard reagents react vigorously with even traces of water/alcohols/amines to form alkanes: RMgX + H2O -> R–H + Mg(OH)X.",
    },
    {
      text: "Reaction of chlorobenzene with sodium in dry ether to form biphenyl is known as:",
      options: [
        "Wurtz reaction",
        "Fittig reaction",
        "Wurtz-Fittig reaction",
        "Friedel-Crafts reaction",
      ],
      correct: "B",
      topic: "Wurtz, Fittig & Wurtz-Fittig Reactions",
      explanation:
        "Aryl halides react with Na in dry ether to give diaryls (biphenyl); this is the Fittig reaction. Alkyl + aryl halide with Na in dry ether is Wurtz-Fittig; two alkyl halides is Wurtz.",
    },
    {
      text: "Treatment of a mixture of bromobenzene and bromomethane with sodium in dry ether gives toluene as the major product. Name this reaction:",
      options: [
        "Sandmeyer reaction",
        "Wurtz-Fittig reaction",
        "Gatterman reaction",
        "Swarts reaction",
      ],
      correct: "B",
      topic: "Wurtz, Fittig & Wurtz-Fittig Reactions",
      explanation:
        "Coupling of an aryl halide and an alkyl halide with sodium in dry ether to yield an alkylarene is the Wurtz-Fittig reaction.",
    },
    {
      text: "Why are aryl halides (like chlorobenzene) much less reactive towards nucleophilic substitution than alkyl halides?",
      options: [
        "Partial double bond character of C–X due to resonance and sp2 hybridisation of ring carbon",
        "Instability of phenyl cation",
        "Electronic repulsion between electron-rich ring and incoming nucleophile",
        "All of the above",
      ],
      correct: "D",
      topic: "Haloarenes: SNAr & Resonance",
      explanation:
        "All four NCERT reasons apply: (1) resonance gives partial double bond character to C–X, (2) sp2 carbon holds electrons tighter, (3) phenyl cation is unstable, and (4) electron-rich arene repels nucleophiles.",
    },
    {
      text: "In Dow's process, chlorobenzene is converted into phenol by heating with aqueous NaOH at:",
      options: [
        "298 K, 1 atm",
        "623 K, 300 atm",
        "373 K, 10 atm",
        "443 K, 1 atm",
      ],
      correct: "B",
      topic: "Haloarenes: SNAr & Resonance",
      explanation:
        "Because chlorobenzene is unreactive towards normal nucleophilic substitution, it requires drastic conditions: 623 K and 300 atm with aqueous NaOH followed by acidification.",
    },
    {
      text: "Presence of an electron-withdrawing –NO2 group at which position(s) increases the reactivity of haloarenes towards nucleophilic substitution (SNAr)?",
      options: [
        "Meta position only",
        "Ortho and para positions",
        "All positions equally",
        "–NO2 decreases reactivity",
      ],
      correct: "B",
      topic: "Haloarenes: SNAr & Resonance",
      explanation:
        "An –NO2 group at ortho or para positions withdraws electron density from the benzene ring and stabilises the Meisenheimer carbanion intermediate by resonance; at the meta position it has no resonance effect.",
    },
    {
      text: "Which of the following reacts most readily with warm water alone to give a phenol derivative?",
      options: [
        "Chlorobenzene",
        "4-Nitrochlorobenzene",
        "2,4-Dinitrochlorobenzene",
        "2,4,6-Trinitrochlorobenzene",
      ],
      correct: "D",
      topic: "Haloarenes: SNAr & Resonance",
      explanation:
        "With three –NO2 groups at both ortho and para positions, 2,4,6-trinitrochlorobenzene is so activated that it hydrolyses to picric acid simply on warming with H2O at 323 K.",
    },
    {
      text: "In electrophilic aromatic substitution (nitration, halogenation, sulphonation), the –Cl group on chlorobenzene is:",
      options: [
        "Ortho/para-directing and activating",
        "Ortho/para-directing and deactivating",
        "Meta-directing and deactivating",
        "Meta-directing and activating",
      ],
      correct: "B",
      topic: "Electrophilic Substitution of Haloarenes",
      explanation:
        "Halogens withdraw electrons strongly via the –I inductive effect (deactivating the ring overall), while their +M resonance effect increases electron density specifically at ortho and para positions (o/p-directing).",
    },
    {
      text: "Which isomer of dichlorobenzene has the highest melting point?",
      options: [
        "o-Dichlorobenzene",
        "m-Dichlorobenzene",
        "p-Dichlorobenzene",
        "All have identical melting points",
      ],
      correct: "C",
      topic: "Haloarenes: SNAr & Resonance",
      explanation:
        "p-Dichlorobenzene has a symmetrical structure that fits closely in the crystal lattice, giving it a much higher melting point (325 K) than ortho (256 K) and meta (249 K) isomers.",
    },
    {
      text: "Chloroform (CHCl3) is stored in dark-coloured bottles filled up to the brim to prevent oxidation by air and light into the poisonous gas:",
      options: [
        "Carbon monoxide (CO)",
        "Phosgene (COCl2)",
        "Chlorine dioxide (ClO2)",
        "Mustard gas",
      ],
      correct: "B",
      topic: "Polyhalogen Compounds",
      explanation:
        "In the presence of light and oxygen, CHCl3 is slowly oxidised to carbonyl chloride (phosgene, COCl2), an extremely poisonous gas: 2CHCl3 + O2 -> 2COCl2 + 2HCl.",
    },
    {
      text: "The antiseptic property of iodoform (CHI3) is due to:",
      options: [
        "Iodoform molecule itself",
        "Liberation of free iodine when it comes in contact with skin",
        "Formation of phosgene",
        "Strong basicity",
      ],
      correct: "B",
      topic: "Polyhalogen Compounds",
      explanation:
        "Iodoform was used earlier as an antiseptic for wounds because it liberates free iodine upon contact with organic matter/skin.",
    },
    {
      text: "Which polyhalogen compound is widely used as a paint remover, propellant in aerosols, and metal cleaning solvent, though it harms the central nervous system?",
      options: [
        "Dichloromethane (CH2Cl2)",
        "Carbon tetrachloride (CCl4)",
        "Iodoform (CHI3)",
        "DDT",
      ],
      correct: "A",
      topic: "Polyhalogen Compounds",
      explanation:
        "Dichloromethane (methylene chloride, CH2Cl2) is used as a solvent, paint remover, aerosol propellant, and metal cleaner.",
    },
    {
      text: "Freon-12, used as a refrigerant and aerosol propellant that causes ozone depletion, has the formula:",
      options: ["CHF3", "CCl2F2", "CHCl3", "CF4"],
      correct: "B",
      topic: "Polyhalogen Compounds",
      explanation:
        "Freon-12 is dichlorodifluoromethane (CCl2F2), manufactured from CCl4 by the Swarts reaction.",
    },
    {
      text: "DDT (p,p'-Dichlorodiphenyltrichloroethane) was banned in many countries primarily because:",
      options: [
        "It is ineffective against mosquitoes",
        "It is not readily metabolised by animals and accumulates in fatty tissues (biomagnification)",
        "It is highly explosive",
        "It decomposes instantly in sunlight",
      ],
      correct: "B",
      topic: "Polyhalogen Compounds",
      explanation:
        "DDT is chemically stable and fat-soluble; it is not easily metabolised or excreted by animals, leading to bioaccumulation in fatty tissues.",
    },
    {
      text: "Chlorobenzene reacts with acetyl chloride in the presence of anhydrous AlCl3 to give predominantly:",
      options: [
        "4-Chloroacetophenone",
        "3-Chloroacetophenone",
        "Acetophenone",
        "Benzyl chloride",
      ],
      correct: "A",
      topic: "Electrophilic Substitution of Haloarenes",
      explanation:
        "Friedel-Crafts acylation of chlorobenzene gives 4-chloroacetophenone as the major product (and 2-chloroacetophenone as minor) because –Cl is o,p-directing.",
    },
  ]
);

const u6Chapter = buildSeedEntry(
  {
    id: "chem12-u6-ch",
    slug: "class-12-chemistry-u6-complete-chapter-test",
    title: "Unit 6 Complete Chapter Test: Haloalkanes and Haloarenes",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question chapter test covering the entire NCERT Unit 6: nomenclature, preparation, physical properties, SN1/SN2, stereochemistry, elimination, haloarenes, and polyhalogens.",
    topics: [
      "Classification & IUPAC",
      "Preparation Methods",
      "Physical Properties",
      "SN1, SN2 & Stereochemistry",
      "Haloarenes & Polyhalogens",
    ],
    tags: ["Class 12", "Chemistry", "Unit 6", "Chapter Test", "Haloalkanes", "Haloarenes"],
  },
  [
    {
      text: "Which of the following is a vinylic halide?",
      options: ["CH2=CH–CH2Br", "CH2=CH–Br", "C6H5–CH2Br", "CH3–CHBr–CH3"],
      correct: "B",
      topic: "Classification & IUPAC",
      explanation:
        "CH2=CH–Br has bromine directly attached to an sp2-hybridised alkene carbon, making it a vinylic halide.",
    },
    {
      text: "The IUPAC name of CH3–CH=CH–CH2–Br is:",
      options: [
        "1-Bromobut-2-ene",
        "4-Bromobut-2-ene",
        "1-Bromobut-3-ene",
        "2-Bromobut-3-ene",
      ],
      correct: "A",
      topic: "Classification & IUPAC",
      explanation:
        "The double bond gets priority in numbering over the halo substituent when equidistant? Let's check: from left C-1 to C-4 puts double bond at 2 and Br at 4; from right puts double bond at 2 and Br at 1. Lower locant for Br wins: 1-bromobut-2-ene.",
    },
    {
      text: "Which alcohol reacts fastest with Lucas reagent (conc. HCl + anhyd. ZnCl2)?",
      options: [
        "Butan-1-ol",
        "Butan-2-ol",
        "2-Methylpropan-2-ol",
        "2-Methylpropan-1-ol",
      ],
      correct: "C",
      topic: "Preparation Methods",
      explanation:
        "2-Methylpropan-2-ol is a tertiary alcohol, forming the most stable 3° carbocation and producing turbidity immediately with Lucas reagent.",
    },
    {
      text: "Conversion of R–Br to R–I using NaI in dry acetone is called:",
      options: [
        "Swarts reaction",
        "Finkelstein reaction",
        "Sandmeyer reaction",
        "Wurtz reaction",
      ],
      correct: "B",
      topic: "Preparation Methods",
      explanation:
        "Finkelstein reaction exchanges Cl or Br for I using NaI in dry acetone.",
    },
    {
      text: "Which compound has the highest boiling point?",
      options: [
        "1-Chlorobutane",
        "1-Bromobutane",
        "1-Iodobutane",
        "2-Bromo-2-methylpropane",
      ],
      correct: "C",
      topic: "Physical Properties",
      explanation:
        "For the same alkyl group, boiling point increases with halogen atomic mass/polarisability: RI > RBr > RCl > RF.",
    },
    {
      text: "Among 1-bromobutane, 2-bromobutane, and 2-bromo-2-methylpropane, the lowest boiling point belongs to:",
      options: [
        "1-Bromobutane",
        "2-Bromobutane",
        "2-Bromo-2-methylpropane",
        "All have identical boiling points",
      ],
      correct: "C",
      topic: "Physical Properties",
      explanation:
        "More branching decreases surface area and van der Waals forces; 2-bromo-2-methylpropane is the most branched isomer.",
    },
    {
      text: "Why are haloalkanes only slightly soluble in water despite being polar?",
      options: [
        "They react violently with water",
        "Energy released on forming new halogen-water attractions is less than energy needed to break H-bonds in water",
        "They have zero dipole moment",
        "They are heavier than water",
      ],
      correct: "B",
      topic: "Physical Properties",
      explanation:
        "Haloalkanes cannot form strong hydrogen bonds with water; breaking existing water-water H-bonds requires more energy than is gained by dipole-dipole interactions.",
    },
    {
      text: "Which of the following is the correct order of SN2 reactivity?",
      options: [
        "(CH3)3CBr > (CH3)2CHBr > CH3CH2Br > CH3Br",
        "CH3Br > CH3CH2Br > (CH3)2CHBr > (CH3)3CBr",
        "CH3CH2Br > CH3Br > (CH3)2CHBr > (CH3)3CBr",
        "(CH3)2CHBr > CH3CH2Br > CH3Br > (CH3)3CBr",
      ],
      correct: "B",
      topic: "SN1, SN2 & Stereochemistry",
      explanation:
        "SN2 reactivity decreases with increasing steric hindrance around the carbon bearing the leaving group: CH3Br > 1° > 2° > 3°.",
    },
    {
      text: "In an SN2 reaction, the transition state has carbon in which state?",
      options: [
        "Tetrahedral, sp3",
        "Trigonal bipyramidal (pentacoordinate), sp2-like planar central carbon",
        "Linear, sp",
        "Octahedral",
      ],
      correct: "B",
      topic: "SN1, SN2 & Stereochemistry",
      explanation:
        "In the SN2 transition state, the central carbon is simultaneously bonded partially to the incoming nucleophile and the leaving group while the three non-reacting groups lie in a plane.",
    },
    {
      text: "Which pair of compounds will react faster via SN1?",
      options: [
        "CH3Cl vs CH3Br -> CH3Cl",
        "C6H5CH2Cl vs C6H5CH(Cl)C6H5 -> C6H5CH(Cl)C6H5",
        "(CH3)3CCl vs CH3CH2Cl -> CH3CH2Cl",
        "C6H5Cl vs CH3Cl -> C6H5Cl",
      ],
      correct: "B",
      topic: "SN1, SN2 & Stereochemistry",
      explanation:
        "C6H5CH(Cl)C6H5 forms a diphenylmethyl carbocation stabilised by resonance over two benzene rings, making it much more stable and reactive in SN1 than benzyl chloride.",
    },
    {
      text: "A molecule that is non-superimposable on its mirror image is called:",
      options: ["Achiral", "Chiral", "Meso", "Racemic"],
      correct: "B",
      topic: "SN1, SN2 & Stereochemistry",
      explanation:
        "Chirality is the property of an object or molecule being non-superimposable on its mirror image.",
    },
    {
      text: "When (+)-2-bromooctane undergoes SN2 hydrolysis with aqueous NaOH, the product is:",
      options: [
        "(+)-Octan-2-ol (retention)",
        "(–)-Octan-2-ol (inversion)",
        "(±)-Octan-2-ol (racemic)",
        "Oct-2-ene",
      ],
      correct: "B",
      topic: "SN1, SN2 & Stereochemistry",
      explanation:
        "SN2 proceeds with complete inversion of configuration; (+)-2-bromooctane gives (–)-octan-2-ol.",
    },
    {
      text: "Reaction of R–Cl with KNO2 gives:",
      options: [
        "R–NO2 (nitroalkane)",
        "R–O–N=O (alkyl nitrite)",
        "R–NH2",
        "R–OH",
      ],
      correct: "B",
      topic: "SN1, SN2 & Stereochemistry",
      explanation:
        "KNO2 is ionic; the ambident nitrite ion attacks predominantly through its negatively charged oxygen atom to form alkyl nitrite (R–O–N=O).",
    },
    {
      text: "Dehydrohalogenation of 2-bromo-2-methylbutane with alc. KOH gives as major product:",
      options: [
        "2-Methylbut-1-ene",
        "2-Methylbut-2-ene",
        "3-Methylbut-1-ene",
        "Pent-2-ene",
      ],
      correct: "B",
      topic: "SN1, SN2 & Stereochemistry",
      explanation:
        "By Zaitsev's rule, 2-methylbut-2-ene (trisubstituted alkene) is more stable and is the major product over 2-methylbut-1-ene (disubstituted).",
    },
    {
      text: "Which reagent converts an alkyl halide into an alkane via a Grignard intermediate?",
      options: [
        "1. Mg/dry ether, 2. H2O",
        "1. Na/dry ether, 2. CO2",
        "Alc. KOH",
        "ZnCl2 / HCl",
      ],
      correct: "A",
      topic: "Preparation Methods",
      explanation:
        "R–X + Mg/dry ether -> R–Mg–X; hydrolysis with H2O gives R–H + Mg(OH)X.",
    },
    {
      text: "Wurtz reaction of bromoethane with sodium in dry ether yields:",
      options: ["Ethane", "Propane", "Butane", "Ethene"],
      correct: "C",
      topic: "Preparation Methods",
      explanation:
        "2 CH3CH2Br + 2 Na -> CH3CH2CH2CH3 (butane) + 2 NaBr in dry ether.",
    },
    {
      text: "Why is chlorobenzene less reactive towards nucleophilic substitution than chloroethane?",
      options: [
        "Chlorobenzene has sp3 carbon",
        "C–Cl bond in chlorobenzene has partial double bond character due to resonance",
        "Chloroethane has resonance stabilisation",
        "Chlorobenzene is ionic",
      ],
      correct: "B",
      topic: "Haloarenes & Polyhalogens",
      explanation:
        "Lone pair delocalisation of Cl into the benzene ring gives the C–Cl bond partial double bond character (169 pm vs 177 pm in haloalkanes), making it harder to cleave.",
    },
    {
      text: "Which of the following undergoes nucleophilic substitution with aqueous NaOH at the mildest temperature (368 K)?",
      options: [
        "Chlorobenzene",
        "4-Nitrochlorobenzene",
        "2,4-Dinitrochlorobenzene",
        "3-Nitrochlorobenzene",
      ],
      correct: "C",
      topic: "Haloarenes & Polyhalogens",
      explanation:
        "Two –NO2 groups at ortho and para positions strongly stabilise the intermediate carbanion, allowing hydrolysis at 368 K (compared to 623 K for chlorobenzene and 443 K for 4-nitrochlorobenzene).",
    },
    {
      text: "Chlorination of chlorobenzene in the presence of anhydrous FeCl3 yields:",
      options: [
        "1,3-Dichlorobenzene as major product",
        "1,4-Dichlorobenzene (major) and 1,2-dichlorobenzene (minor)",
        "1,2,3-Trichlorobenzene",
        "Benzene",
      ],
      correct: "B",
      topic: "Haloarenes & Polyhalogens",
      explanation:
        "–Cl is ortho/para-directing; steric hindrance makes the para isomer (1,4-dichlorobenzene) the major product.",
    },
    {
      text: "Nitration of chlorobenzene with conc. HNO3 and conc. H2SO4 produces:",
      options: [
        "1-Chloro-3-nitrobenzene as major",
        "1-Chloro-4-nitrobenzene (major) and 1-chloro-2-nitrobenzene (minor)",
        "Nitrobenzene",
        "2,4,6-Trinitrochlorobenzene directly",
      ],
      correct: "B",
      topic: "Haloarenes & Polyhalogens",
      explanation:
        "Electrophilic nitration of chlorobenzene yields 1-chloro-4-nitrobenzene (major) and 1-chloro-2-nitrobenzene (minor).",
    },
    {
      text: "Why is a small amount of ethanol sometimes added to chloroform bottles?",
      options: [
        "To increase volatility",
        "To convert any toxic phosgene (COCl2) formed into harmless diethyl carbonate",
        "To prevent freezing",
        "To act as an indicator",
      ],
      correct: "B",
      topic: "Haloarenes & Polyhalogens",
      explanation:
        "Ethanol reacts with any trace phosgene (COCl2) to form non-toxic diethyl carbonate ((C2H5O)2CO).",
    },
    {
      text: "Which compound was formerly used as a fire extinguisher under the name 'pyrene'?",
      options: ["CH2Cl2", "CHCl3", "CCl4", "CHI3"],
      correct: "C",
      topic: "Haloarenes & Polyhalogens",
      explanation:
        "Carbon tetrachloride (CCl4) was used as a fire extinguisher (pyrene), though its use declined because it forms toxic phosgene at high temperatures and depletes ozone.",
    },
    {
      text: "In the preparation of aryl chlorides from aniline via diazonium salt, the reagent Cu2Cl2/HCl is used in:",
      options: [
        "Swarts reaction",
        "Sandmeyer reaction",
        "Finkelstein reaction",
        "Kolbe reaction",
      ],
      correct: "B",
      topic: "Preparation Methods",
      explanation:
        "Treating freshly prepared benzene diazonium chloride with Cu2Cl2/HCl or Cu2Br2/HBr gives aryl chloride/bromide via the Sandmeyer reaction.",
    },
    {
      text: "When 1-chloropropane is treated with alcoholic KOH, the product is:",
      options: ["Propan-1-ol", "Propene", "Propyne", "1-Ethoxypropane"],
      correct: "B",
      topic: "SN1, SN2 & Stereochemistry",
      explanation:
        "Alcoholic KOH induces β-elimination (dehydrohalogenation) of 1-chloropropane to yield propene.",
    },
    {
      text: "Which of the following is a primary benzylic halide?",
      options: [
        "C6H5–Cl",
        "C6H5–CH2–Br",
        "C6H5–CH(Br)–CH3",
        "p-CH3–C6H4–Br",
      ],
      correct: "B",
      topic: "Classification & IUPAC",
      explanation:
        "C6H5–CH2–Br (benzyl bromide) has the halogen on a primary sp3 carbon attached directly to a benzene ring.",
    },
  ]
);

export const UNIT6_TESTS: SeedTestEntry[] = [u6Topic1, u6Topic2, u6Topic3, u6Chapter];
