import { buildSeedEntry, type SeedTestEntry } from "./types";

const u7Topic1 = buildSeedEntry(
  {
    id: "chem12-u7-t1",
    slug: "class-12-chemistry-u7-classification-iupac-preparation",
    title: "Alcohols & Phenols: Classification, Structure & Preparation",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering classification of alcohols/phenols, C–O–H and C–O–C bond angles, hydroboration-oxidation, Grignard additions, and cumene/diazonium phenol synthesis.",
    topics: [
      "Classification & IUPAC Naming",
      "Structures of Functional Groups",
      "Preparation of Alcohols",
      "Grignard Synthesis of Alcohols",
      "Preparation of Phenols",
    ],
    tags: ["Class 12", "Chemistry", "Unit 7", "Alcohols", "Phenols", "Topic Test"],
  },
  [
    {
      text: "What is the approximate C–O–H bond angle in methanol (CH3OH) compared to the C–O–C bond angle in methoxymethane (CH3OCH3)?",
      options: [
        "108.9° in methanol and 111.7° in methoxymethane",
        "120° in methanol and 109.5° in methoxymethane",
        "104.5° in both",
        "111.7° in methanol and 108.9° in methoxymethane",
      ],
      correct: "A",
      topic: "Structures of Functional Groups",
      explanation:
        "In methanol, lone-pair–lone-pair repulsion compresses the C–O–H angle slightly below 109.5° to 108.9°. In methoxymethane, steric repulsion between two bulky methyl groups opens the C–O–C angle to 111.7°.",
    },
    {
      text: "Why is the C–O bond length in phenol (136 pm) shorter than that in methanol (142 pm)?",
      options: [
        "Phenol has an sp3 ring carbon",
        "Partial double bond character due to conjugation of oxygen lone pair with the aromatic ring and sp2 carbon",
        "Hydrogen bonding in methanol lengthens C–O",
        "Phenol is more volatile",
      ],
      correct: "B",
      topic: "Structures of Functional Groups",
      explanation:
        "In phenol, the unshared electron pair on oxygen conjugates with the π-electrons of the benzene ring, giving the C–O bond partial double bond character (136 pm), aided by sp2 hybridisation of the ring carbon.",
    },
    {
      text: "What is the IUPAC name of glycerol (CH2(OH)–CH(OH)–CH2(OH))?",
      options: [
        "Propane-1,2,3-triol",
        "1,2,3-Trihydroxypropane",
        "Propanetriol-1,2,3",
        "Glyceryl alcohol",
      ],
      correct: "A",
      topic: "Classification & IUPAC Naming",
      explanation:
        "In IUPAC nomenclature, glycerol is named propane-1,2,3-triol.",
    },
    {
      text: "Which of the following is catechol?",
      options: [
        "Benzene-1,2-diol",
        "Benzene-1,3-diol",
        "Benzene-1,4-diol",
        "2-Methylphenol",
      ],
      correct: "A",
      topic: "Classification & IUPAC Naming",
      explanation:
        "Catechol is benzene-1,2-diol, resorcinol is benzene-1,3-diol, and hydroquinone (quinol) is benzene-1,4-diol.",
    },
    {
      text: "Hydroboration-oxidation of propene (1. B2H6, 2. H2O2/OH–) gives:",
      options: [
        "Propan-2-ol (Markovnikov)",
        "Propan-1-ol (anti-Markovnikov)",
        "Propane-1,2-diol",
        "Propanal",
      ],
      correct: "B",
      topic: "Preparation of Alcohols",
      explanation:
        "Hydroboration-oxidation adds H and OH across a double bond in an overall anti-Markovnikov fashion, yielding propan-1-ol from propene in excellent yield.",
    },
    {
      text: "Which reagent reduces carboxylic acids directly to primary alcohols in high yield, though it is expensive?",
      options: ["NaBH4", "LiAlH4", "PCC", "Zn-Hg/HCl"],
      correct: "B",
      topic: "Preparation of Alcohols",
      explanation:
        "Lithium aluminium hydride (LiAlH4) is a strong reducing agent that reduces carboxylic acids and esters to primary alcohols. NaBH4 does not reduce carboxylic acids.",
    },
    {
      text: "Commercially, carboxylic acids are converted into alcohols by first converting them to esters and then reducing them using:",
      options: [
        "H2 / catalyst (catalytic hydrogenation)",
        "KMnO4 / H+",
        "Br2 / H2O",
        "Conc. H2SO4",
      ],
      correct: "A",
      topic: "Preparation of Alcohols",
      explanation:
        "Because LiAlH4 is expensive, commercially acids are esterified and reduced by catalytic hydrogenation (H2/catalyst).",
    },
    {
      text: "Reaction of a Grignard reagent (R–Mg–X) with methanal (HCHO), followed by hydrolysis, yields:",
      options: [
        "A primary alcohol (R–CH2OH)",
        "A secondary alcohol",
        "A tertiary alcohol",
        "A ketone",
      ],
      correct: "A",
      topic: "Grignard Synthesis of Alcohols",
      explanation:
        "HCHO + RMgX -> RCH2OMgX -> RCH2OH (primary alcohol). Other aldehydes give secondary alcohols, and ketones give tertiary alcohols.",
    },
    {
      text: "To prepare 2-methylpropan-2-ol using a Grignard reagent, which carbonyl compound and Grignard reagent should react?",
      options: [
        "Ethanal + CH3MgBr",
        "Propanone + CH3MgBr",
        "Methanal + (CH3)2CHMgBr",
        "Propanal + CH3MgBr",
      ],
      correct: "B",
      topic: "Grignard Synthesis of Alcohols",
      explanation:
        "Propanone (acetone, CH3COCH3) reacts with CH3MgBr followed by H2O/H+ to give (CH3)3C–OH (2-methylpropan-2-ol, a tertiary alcohol).",
    },
    {
      text: "In the industrial cumene process for manufacturing phenol, cumene (isopropylbenzene) is oxidised in air to cumene hydroperoxide, which on treatment with dilute acid gives phenol and:",
      options: ["Methanol", "Ethanal", "Propanone (acetone)", "Propanoic acid"],
      correct: "C",
      topic: "Preparation of Phenols",
      explanation:
        "Cumene hydroperoxide cleaves in dilute H2SO4 to yield phenol and propanone (acetone) as a valuable byproduct.",
    },
    {
      text: "How is phenol prepared from benzene via benzenesulphonic acid?",
      options: [
        "Sulphonation with oleum, followed by fusion with molten NaOH and acidification",
        "Nitration followed by reduction",
        "Friedel-Crafts alkylation followed by hydrolysis",
        "Chlorination followed by boiling in water",
      ],
      correct: "A",
      topic: "Preparation of Phenols",
      explanation:
        "Benzene reacts with oleum to give benzenesulphonic acid, which is fused with molten NaOH at 573 K to form sodium phenoxide, then acidified to phenol.",
    },
    {
      text: "Aniline is converted into phenol by:",
      options: [
        "Heating with NaOH directly",
        "Diazotisation with NaNO2/HCl at 273–278 K followed by warming the diazonium salt with water",
        "Oxidation with K2Cr2O7",
        "Reduction with LiAlH4",
      ],
      correct: "B",
      topic: "Preparation of Phenols",
      explanation:
        "Aniline + NaNO2 + HCl (273–278 K) -> C6H5N2+Cl–, which hydrolyses on warming with water to phenol + N2 + HCl.",
    },
    {
      text: "Why do alcohols have much higher boiling points than alkanes and ethers of comparable molecular mass?",
      options: [
        "Higher molecular weight",
        "Presence of intermolecular hydrogen bonding",
        "Dipole-induced dipole forces",
        "Ionic bonding",
      ],
      correct: "B",
      topic: "Preparation of Alcohols",
      explanation:
        "The polar –OH group enables strong intermolecular hydrogen bonding in alcohols, requiring extra energy to vaporise compared to ethers or hydrocarbons.",
    },
    {
      text: "Acid-catalysed hydration of propene gives propan-2-ol as the major product via:",
      options: [
        "Free radical intermediate",
        "More stable secondary carbocation intermediate",
        "Primary carbocation intermediate",
        "Carbanion intermediate",
      ],
      correct: "B",
      topic: "Preparation of Alcohols",
      explanation:
        "Protonation of propene forms the more stable 2° carbocation (CH3–CH+–CH3), followed by nucleophilic attack of water and deprotonation.",
    },
    {
      text: "What is the common name of 4-methylphenol?",
      options: ["o-Cresol", "m-Cresol", "p-Cresol", "Quinol"],
      correct: "C",
      topic: "Classification & IUPAC Naming",
      explanation:
        "Methylphenols are called cresols; 4-methylphenol is p-cresol.",
    },
  ]
);

const u7Topic2 = buildSeedEntry(
  {
    id: "chem12-u7-t2",
    slug: "class-12-chemistry-u7-acidity-reactions-alcohols-phenols",
    title: "Alcohols & Phenols: Acidity, Oxidation, Kolbe & Reimer-Tiemann",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Covers acidic strength of alcohols and phenols, esterification & aspirin, dehydration, PCC/Cu oxidation, bromination, nitration, Kolbe's and Reimer-Tiemann reactions.",
    topics: [
      "Acidity of Alcohols & Phenols",
      "Esterification & Lucas Test",
      "Dehydration & Oxidation",
      "Electrophilic Substitution of Phenol",
      "Kolbe, Reimer-Tiemann & Industrial Alcohols",
    ],
    tags: ["Class 12", "Chemistry", "Unit 7", "Phenol", "Acidity", "Name Reactions"],
  },
  [
    {
      text: "What is the correct decreasing order of acidic strength among primary, secondary, and tertiary alcohols?",
      options: [
        "3° > 2° > 1°",
        "1° > 2° > 3°",
        "2° > 1° > 3°",
        "All are equally acidic",
      ],
      correct: "B",
      topic: "Acidity of Alcohols & Phenols",
      explanation:
        "Electron-releasing alkyl (+I) groups increase electron density on oxygen, decreasing the polarity of the O–H bond and destabilising the alkoxide ion. Thus acidity follows 1° > 2° > 3°.",
    },
    {
      text: "Why is phenol much more acidic than ethanol?",
      options: [
        "Phenol has a higher molecular weight",
        "The phenoxide ion is resonance-stabilised with negative charge delocalised over the aromatic ring, unlike ethoxide ion",
        "Ethanol is a strong base",
        "Phenol has sp3 carbon attached to –OH",
      ],
      correct: "B",
      topic: "Acidity of Alcohols & Phenols",
      explanation:
        "In phenoxide ion, the negative charge is delocalised over the ortho and para carbons of the benzene ring by resonance, whereas in alkoxide ion it remains localised on oxygen.",
    },
    {
      text: "Arrange the following in increasing order of pKa (decreasing order of acidity): Phenol, p-Nitrophenol, p-Cresol, Ethanol.",
      options: [
        "p-Nitrophenol < Phenol < p-Cresol < Ethanol",
        "Ethanol < p-Cresol < Phenol < p-Nitrophenol",
        "Phenol < p-Nitrophenol < p-Cresol < Ethanol",
        "p-Cresol < Phenol < p-Nitrophenol < Ethanol",
      ],
      correct: "A",
      topic: "Acidity of Alcohols & Phenols",
      explanation:
        "Stronger acid = lower pKa. –NO2 (electron-withdrawing) increases acidity (p-nitrophenol pKa ~7.1), phenol is ~10.0, –CH3 (electron-donating) decreases acidity (p-cresol ~10.2), and ethanol is ~15.9.",
    },
    {
      text: "Reaction of salicylic acid with acetic anhydride in the presence of acid produces:",
      options: [
        "Salol",
        "Aspirin (acetylsalicylic acid)",
        "Oil of wintergreen",
        "Benzoic acid",
      ],
      correct: "B",
      topic: "Esterification & Lucas Test",
      explanation:
        "Acetylation of salicylic acid (2-hydroxybenzoic acid) with acetic anhydride gives acetylsalicylic acid, commonly known as aspirin.",
    },
    {
      text: "The ease of dehydration of alcohols with conc. H2SO4 follows the order:",
      options: [
        "Primary > Secondary > Tertiary",
        "Tertiary > Secondary > Primary",
        "Secondary > Tertiary > Primary",
        "Primary > Tertiary > Secondary",
      ],
      correct: "B",
      topic: "Dehydration & Oxidation",
      explanation:
        "Alcohol dehydration proceeds via a carbocation intermediate; stability of carbocations is 3° > 2° > 1°, so tertiary alcohols dehydrate under the mildest conditions (e.g., 20% H3PO4 at 358 K).",
    },
    {
      text: "Which oxidising agent converts primary alcohols selectively to aldehydes in good yield without over-oxidation to carboxylic acids?",
      options: [
        "Acidified KMnO4",
        "Acidified K2Cr2O7",
        "PCC (Pyridinium chlorochromate)",
        "Conc. HNO3",
      ],
      correct: "C",
      topic: "Dehydration & Oxidation",
      explanation:
        "PCC (a complex of CrO3 with pyridine and HCl in CH2Cl2) is a mild anhydrous oxidising agent that stops at the aldehyde stage.",
    },
    {
      text: "When vapours of a tertiary alcohol (like 2-methylpropan-2-ol) are passed over heated copper at 573 K, the product formed is:",
      options: ["An aldehyde", "A ketone", "An alkene", "An ether"],
      correct: "C",
      topic: "Dehydration & Oxidation",
      explanation:
        "At 573 K over Cu, 1° alcohols dehydrogenate to aldehydes, 2° alcohols dehydrogenate to ketones, and 3° alcohols undergo dehydration to alkenes (2-methylpropene).",
    },
    {
      text: "o-Nitrophenol and p-nitrophenol obtained by nitration of phenol with dilute HNO3 at 298 K are separated by steam distillation because:",
      options: [
        "p-Nitrophenol is steam volatile due to intramolecular H-bonding",
        "o-Nitrophenol is steam volatile due to intramolecular H-bonding, while p-nitrophenol has intermolecular H-bonding",
        "o-Nitrophenol is insoluble in water",
        "p-Nitrophenol decomposes on heating",
      ],
      correct: "B",
      topic: "Electrophilic Substitution of Phenol",
      explanation:
        "o-Nitrophenol exhibits intramolecular H-bonding (chelation), making it volatile with steam, whereas p-nitrophenol forms intermolecular H-bonds (molecular association) giving it a higher boiling point.",
    },
    {
      text: "Treating phenol with bromine water (Br2 in H2O) gives a white precipitate of:",
      options: [
        "2-Bromophenol",
        "4-Bromophenol",
        "2,4,6-Tribromophenol",
        "Bromobenzene",
      ],
      correct: "C",
      topic: "Electrophilic Substitution of Phenol",
      explanation:
        "In polar aqueous medium, phenol ionises partially to phenoxide which strongly activates the ring, yielding 2,4,6-tribromophenol as a white precipitate. In CS2/CHCl3 at 273 K, monobromophenol (mainly para) is obtained.",
    },
    {
      text: "What is the product of Kolbe's reaction (treating sodium phenoxide with CO2 at 400 K, 4–7 atm, followed by acidification)?",
      options: [
        "Salicylaldehyde",
        "Salicylic acid (2-hydroxybenzoic acid)",
        "Benzoic acid",
        "Picric acid",
      ],
      correct: "B",
      topic: "Kolbe, Reimer-Tiemann & Industrial Alcohols",
      explanation:
        "Kolbe's reaction introduces a –COOH group ortho to the –OH group of phenol, forming 2-hydroxybenzoic acid (salicylic acid).",
    },
    {
      text: "In the Reimer-Tiemann reaction, phenol reacts with chloroform (CHCl3) and aqueous NaOH followed by acidification to yield:",
      options: [
        "Salicylic acid",
        "Salicylaldehyde (2-hydroxybenzaldehyde)",
        "Benzaldehyde",
        "p-Benzoquinone",
      ],
      correct: "B",
      topic: "Kolbe, Reimer-Tiemann & Industrial Alcohols",
      explanation:
        "Treating phenol with CHCl3 + aq. NaOH introduces a –CHO group at the ortho position (via dichlorocarbene intermediate), giving salicylaldehyde.",
    },
    {
      text: "Heating phenol with zinc dust produces:",
      options: ["Cyclohexanol", "Benzene", "Diphenyl ether", "Benzoquinone"],
      correct: "B",
      topic: "Kolbe, Reimer-Tiemann & Industrial Alcohols",
      explanation:
        "Phenol is reduced to benzene on heating with zinc dust (C6H5OH + Zn -> C6H6 + ZnO).",
    },
    {
      text: "Oxidation of phenol with chromic acid (Na2Cr2O7 / H2SO4) yields a conjugated diketone called:",
      options: [
        "Catechol",
        "Benzoquinone",
        "Salicylic acid",
        "Cyclohexanone",
      ],
      correct: "B",
      topic: "Kolbe, Reimer-Tiemann & Industrial Alcohols",
      explanation:
        "Phenol on oxidation with Na2Cr2O7 in H2SO4 gives p-benzoquinone.",
    },
    {
      text: "During fermentation of molasses to ethanol, the enzymes invertase and zymase convert sucrose sequentially into:",
      options: [
        "Maltose then ethanol",
        "Glucose/fructose (via invertase) and then ethanol + CO2 (via zymase)",
        "Starch then glucose",
        "Acetic acid then ethanol",
      ],
      correct: "B",
      topic: "Kolbe, Reimer-Tiemann & Industrial Alcohols",
      explanation:
        "Invertase hydrolyses sucrose into glucose and fructose; zymase (present in yeast) converts glucose/fructose into ethanol and CO2.",
    },
    {
      text: "Why is methanol known as 'wood spirit' and ethanol made unfit for drinking by adding CuSO4 and pyridine?",
      options: [
        "Methanol was produced by destructive distillation of wood; adding CuSO4 and pyridine produces denatured alcohol",
        "Methanol is harmless; pyridine improves taste",
        "To increase boiling point",
        "To prevent oxidation to acetic acid",
      ],
      correct: "A",
      topic: "Kolbe, Reimer-Tiemann & Industrial Alcohols",
      explanation:
        "Methanol was historically obtained by destructive distillation of wood. Commercial ethanol is denatured with CuSO4 (colour) and pyridine (foul smell) to prevent misuse as a beverage.",
    },
  ]
);

const u7Topic3 = buildSeedEntry(
  {
    id: "chem12-u7-t3",
    slug: "class-12-chemistry-u7-ethers-prep-hi-cleavage-eas",
    title: "Ethers: Preparation, Williamson Synthesis, HI Cleavage & EAS",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering ether nomenclature, dehydration of alcohols (413 K vs 443 K), Williamson synthesis SN2 limitations, HI cleavage (SN1 vs SN2), and anisole EAS.",
    topics: [
      "Classification & Nomenclature of Ethers",
      "Dehydration of Alcohols to Ethers",
      "Williamson Ether Synthesis",
      "Cleavage of C–O Bond by HX",
      "Electrophilic Substitution of Anisole",
    ],
    tags: ["Class 12", "Chemistry", "Unit 7", "Ethers", "Williamson", "Topic Test"],
  },
  [
    {
      text: "What is the IUPAC name of C6H5–O–CH2CH3 (phenetole)?",
      options: [
        "Ethoxybenzene",
        "Phenoxyethane",
        "Ethyl phenyl ether",
        "Benzylethanol",
      ],
      correct: "A",
      topic: "Classification & Nomenclature of Ethers",
      explanation:
        "In IUPAC naming, the larger/parent hydrocarbon is benzene and the smaller group is named as an alkoxy substituent: ethoxybenzene.",
    },
    {
      text: "Heating ethanol with conc. H2SO4 at 413 K yields predominantly _____, whereas at 443 K it yields _____.",
      options: [
        "Ethene; ethoxyethane",
        "Ethoxyethane; ethene",
        "Ethanal; ethanoic acid",
        "Methoxyethane; ethene",
      ],
      correct: "B",
      topic: "Dehydration of Alcohols to Ethers",
      explanation:
        "Dehydration of ethanol with H2SO4 is temperature-dependent: at 413 K, intermolecular dehydration gives ethoxyethane (SN2); at 443 K, intramolecular elimination gives ethene.",
    },
    {
      text: "Why is acid-catalysed dehydration not suitable for preparing ethers from secondary or tertiary alcohols?",
      options: [
        "They do not react with H2SO4",
        "Elimination (alkene formation) competes and dominates over substitution",
        "They form peroxides",
        "They are insoluble in acid",
      ],
      correct: "B",
      topic: "Dehydration of Alcohols to Ethers",
      explanation:
        "For 2° and 3° alcohols, steric hindrance inhibits SN2 ether formation and E1/E2 elimination to alkenes dominates.",
    },
    {
      text: "To prepare tert-butyl methyl ether ((CH3)3C–O–CH3) by Williamson synthesis, the best reactants are:",
      options: [
        "(CH3)3C–Br + CH3ONa",
        "(CH3)3C–ONa + CH3–Br",
        "(CH3)3C–OH + CH3OH",
        "(CH3)3C–Cl + CH3OH",
      ],
      correct: "B",
      topic: "Williamson Ether Synthesis",
      explanation:
        "Williamson synthesis proceeds via SN2. Using a tertiary halide ((CH3)3C–Br) with strong base CH3ONa causes elimination to 2-methylpropene. Instead, use sodium tert-butoxide ((CH3)3CONa) + primary methyl bromide (CH3Br).",
    },
    {
      text: "What happens when (CH3)3C–Br is treated with C2H5ONa in Williamson synthesis?",
      options: [
        "tert-Butyl ethyl ether is the major product",
        "2-Methylpropene (alkene) is formed as the major product via elimination",
        "No reaction occurs",
        "Diethyl ether is formed",
      ],
      correct: "B",
      topic: "Williamson Ether Synthesis",
      explanation:
        "Alkoxides are strong bases as well as nucleophiles; with 3° alkyl halides, β-elimination dominates over SN2 substitution, yielding 2-methylpropene.",
    },
    {
      text: "How can anisole (C6H5OCH3) be prepared by Williamson synthesis?",
      options: [
        "Bromobenzene + CH3ONa",
        "Sodium phenoxide (C6H5ONa) + CH3Br (or CH3I)",
        "Phenol + methanol",
        "Chlorobenzene + CH3OH",
      ],
      correct: "B",
      topic: "Williamson Ether Synthesis",
      explanation:
        "Aryl halides do not undergo SN2 readily, so anisole must be made from sodium phenoxide and methyl halide.",
    },
    {
      text: "The order of reactivity of hydrogen halides (HX) towards cleavage of ethers is:",
      options: [
        "HCl > HBr > HI",
        "HI > HBr > HCl",
        "HBr > HI > HCl",
        "HF > HCl > HBr",
      ],
      correct: "B",
      topic: "Cleavage of C–O Bond by HX",
      explanation:
        "HI is the strongest acid and I– is the best nucleophile among halides, so ether cleavage reactivity is HI > HBr > HCl.",
    },
    {
      text: "Cleavage of methyl propyl ether (CH3–O–CH2CH2CH3) with one equivalent of HI at 373 K gives:",
      options: [
        "CH3OH + CH3CH2CH2I",
        "CH3I + CH3CH2CH2OH",
        "CH3I + CH3CH2CH2I",
        "CH3OH + CH3CH2CH2OH",
      ],
      correct: "B",
      topic: "Cleavage of C–O Bond by HX",
      explanation:
        "When both groups are primary (or methyl + primary), cleavage follows SN2: I– attacks the less sterically hindered methyl carbon, giving CH3I and propan-1-ol.",
    },
    {
      text: "Cleavage of tert-butyl methyl ether ((CH3)3C–O–CH3) with HI gives:",
      options: [
        "CH3I + (CH3)3COH",
        "(CH3)3C–I + CH3OH",
        "2-Methylpropene + CH3OH",
        "No reaction",
      ],
      correct: "B",
      topic: "Cleavage of C–O Bond by HX",
      explanation:
        "When one group is tertiary, protonation leads to SN1 cleavage forming the stable 3° carbocation (CH3)3C+, which reacts with I– to give (CH3)3C–I and CH3OH.",
    },
    {
      text: "Reaction of anisole (C6H5–O–CH3) with HI yields:",
      options: [
        "Iodobenzene + methanol",
        "Phenol + iodomethane (CH3I)",
        "Iodobenzene + iodomethane",
        "4-Iodoanisole",
      ],
      correct: "B",
      topic: "Cleavage of C–O Bond by HX",
      explanation:
        "In alkyl aryl ethers, the O–C(aryl) bond is stronger due to partial double bond character and sp2 carbon. Thus cleavage occurs exclusively at the O–alkyl bond, yielding phenol and CH3I.",
    },
    {
      text: "In electrophilic aromatic substitution, the methoxy group (–OCH3) in anisole is:",
      options: [
        "Meta-directing and deactivating",
        "Ortho/para-directing and activating",
        "Ortho/para-directing and deactivating",
        "Meta-directing and activating",
      ],
      correct: "B",
      topic: "Electrophilic Substitution of Anisole",
      explanation:
        "The +R (resonance) effect of –OCH3 increases electron density at the ortho and para positions, making anisole strongly activated and o,p-directing.",
    },
    {
      text: "Bromination of anisole with Br2 in ethanoic acid (even without FeBr3 catalyst) yields:",
      options: [
        "m-Bromoanisole (major)",
        "p-Bromoanisole (90%, major) and o-bromoanisole (minor)",
        "2,4,6-Tribromoanisole",
        "Bromobenzene",
      ],
      correct: "B",
      topic: "Electrophilic Substitution of Anisole",
      explanation:
        "Because –OCH3 strongly activates the benzene ring, anisole reacts with Br2 in ethanoic acid without a Lewis acid catalyst to give p-bromoanisole (~90%) as major product.",
    },
    {
      text: "Friedel-Crafts acylation of anisole with CH3COCl in anhydrous AlCl3 gives:",
      options: [
        "4-Methoxyacetophenone (major) and 2-methoxyacetophenone (minor)",
        "3-Methoxyacetophenone",
        "Acetophenone",
        "4-Hydroxyacetophenone",
      ],
      correct: "A",
      topic: "Electrophilic Substitution of Anisole",
      explanation:
        "–OCH3 directs the incoming acylium ion to ortho and para positions; 4-methoxyacetophenone is the major isomer.",
    },
    {
      text: "Why are boiling points of ethers much lower than isomeric alcohols and close to alkanes of comparable molecular mass?",
      options: [
        "Ethers are non-polar",
        "Ethers lack an O–H bond and cannot form intermolecular hydrogen bonds with themselves",
        "Ethers are ionic",
        "Ethers have lower molar mass",
      ],
      correct: "B",
      topic: "Classification & Nomenclature of Ethers",
      explanation:
        "Without a hydrogen attached to oxygen, ether molecules cannot hydrogen-bond to each other, so their boiling points are similar to alkanes of comparable molar mass.",
    },
    {
      text: "Ethers are fairly soluble in water (comparable to alcohols of similar molar mass) because:",
      options: [
        "Ethers ionise in water",
        "The oxygen atom of an ether can form hydrogen bonds with water molecules",
        "Ethers react with water to form alcohols",
        "Ethers are heavier than water",
      ],
      correct: "B",
      topic: "Classification & Nomenclature of Ethers",
      explanation:
        "Just like alcohols, the oxygen lone pairs in lower ethers can act as H-bond acceptors with water molecules.",
    },
  ]
);

const u7Chapter = buildSeedEntry(
  {
    id: "chem12-u7-ch",
    slug: "class-12-chemistry-u7-complete-chapter-test",
    title: "Unit 7 Complete Chapter Test: Alcohols, Phenols and Ethers",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Unit 7 chapter test covering preparation, acidity, reactions, mechanisms, name reactions, and tests for alcohols, phenols, and ethers.",
    topics: [
      "Nomenclature & Structure",
      "Preparation of Alcohols & Phenols",
      "Acidity & Reactions",
      "Name Reactions",
      "Ethers & HI Cleavage",
    ],
    tags: ["Class 12", "Chemistry", "Unit 7", "Chapter Test", "Alcohols", "Phenols", "Ethers"],
  },
  [
    {
      text: "What is the IUPAC name of CH3–CH(OH)–CH2–CH(CH3)–CH3?",
      options: [
        "4-Methylpentan-2-ol",
        "2-Methylpentan-4-ol",
        "4-Methylpentanol",
        "Isohexyl alcohol",
      ],
      correct: "A",
      topic: "Nomenclature & Structure",
      explanation:
        "Numbering from the end nearer to the –OH group gives 4-methylpentan-2-ol.",
    },
    {
      text: "Which of the following is an allylic alcohol?",
      options: [
        "CH2=CH–OH",
        "CH2=CH–CH2–OH",
        "CH3–CH2–OH",
        "C6H5–CH2–OH",
      ],
      correct: "B",
      topic: "Nomenclature & Structure",
      explanation:
        "In allylic alcohols, –OH is attached to an sp3 carbon adjacent to a C=C double bond (CH2=CH–CH2–OH).",
    },
    {
      text: "Which reagent converts but-2-enal (CH3–CH=CH–CHO) selectively to but-2-en-1-ol without reducing the double bond?",
      options: ["H2 / Pd", "NaBH4", "KMnO4", "Conc. H2SO4"],
      correct: "B",
      topic: "Preparation of Alcohols & Phenols",
      explanation:
        "NaBH4 (and LiAlH4) reduces the carbonyl group selectively without affecting an isolated C=C double bond.",
    },
    {
      text: "Hydroboration-oxidation of 1-methylcyclopentene gives:",
      options: [
        "1-Methylcyclopentanol",
        "trans-2-Methylcyclopentanol",
        "cis-2-Methylcyclopentanol",
        "Cyclohexanol",
      ],
      correct: "B",
      topic: "Preparation of Alcohols & Phenols",
      explanation:
        "Hydroboration-oxidation is a syn-addition of H and OH across the double bond in an anti-Markovnikov orientation: H and OH add to the same face, putting CH3 and OH trans to each other (trans-2-methylcyclopentanol).",
    },
    {
      text: "Reaction of ethanal with CH3MgBr followed by hydrolysis gives:",
      options: ["Ethanol", "Propan-1-ol", "Propan-2-ol", "2-Methylpropan-2-ol"],
      correct: "C",
      topic: "Preparation of Alcohols & Phenols",
      explanation:
        "CH3CHO + CH3MgBr -> CH3CH(OMgBr)CH3 -> CH3CH(OH)CH3 (propan-2-ol).",
    },
    {
      text: "In the cumene process, which hydrocarbon is oxidised by air to produce phenol and acetone?",
      options: ["Toluene", "Ethylbenzene", "Isopropylbenzene", "Styrene"],
      correct: "C",
      topic: "Preparation of Alcohols & Phenols",
      explanation:
        "Cumene is isopropylbenzene; its oxidation followed by acid hydrolysis produces phenol and acetone.",
    },
    {
      text: "Among methanol, ethanol, propan-1-ol, and butan-1-ol, which has the lowest solubility in water?",
      options: ["Methanol", "Ethanol", "Propan-1-ol", "Butan-1-ol"],
      correct: "D",
      topic: "Nomenclature & Structure",
      explanation:
        "As the size of the hydrophobic alkyl group increases, solubility of alcohols in water decreases.",
    },
    {
      text: "Which is the strongest acid among the following?",
      options: ["H2O", "C2H5OH", "C6H5OH", "p-CH3–C6H4–OH"],
      correct: "C",
      topic: "Acidity & Reactions",
      explanation:
        "Phenol (pKa ~10.0) > p-cresol (pKa ~10.2) > H2O (pKa ~15.7) > ethanol (pKa ~15.9).",
    },
    {
      text: "Why is o-nitrophenol less acidic than p-nitrophenol slightly, or both much more acidic than phenol?",
      options: [
        "–NO2 withdraws electrons by –I and –R effects from ortho/para positions, stabilising the phenoxide ion",
        "–NO2 donates electrons by +R effect",
        "Both form intermolecular H-bonds",
        "Phenol is stronger than nitrophenols",
      ],
      correct: "A",
      topic: "Acidity & Reactions",
      explanation:
        "The –NO2 group at ortho or para positions strongly withdraws electron density via –I and –R effects, stabilising the phenoxide anion and greatly increasing acidity.",
    },
    {
      text: "Which alcohol gives immediate turbidity with Lucas reagent at room temperature?",
      options: [
        "Propan-1-ol",
        "Propan-2-ol",
        "2-Methylpropan-2-ol",
        "Ethanol",
      ],
      correct: "C",
      topic: "Acidity & Reactions",
      explanation:
        "Tertiary alcohols like 2-methylpropan-2-ol react immediately with Lucas reagent (conc. HCl + anhyd. ZnCl2).",
    },
    {
      text: "Acid-catalysed dehydration of ethanol at 443 K follows which mechanism?",
      options: [
        "Free radical",
        "Protonation of alcohol -> carbocation formation -> loss of proton to form ethene",
        "SN2 displacement",
        "Nucleophilic addition",
      ],
      correct: "B",
      topic: "Acidity & Reactions",
      explanation:
        "NCERT mechanism: (1) formation of protonated alcohol (ethyl oxonium ion), (2) slow loss of H2O to form carbocation, (3) elimination of H+ to form ethene.",
    },
    {
      text: "Which of the following gives a ketone on heating with Cu at 573 K?",
      options: [
        "Propan-1-ol",
        "Propan-2-ol",
        "2-Methylpropan-2-ol",
        "Methanol",
      ],
      correct: "B",
      topic: "Acidity & Reactions",
      explanation:
        "Secondary alcohols (propan-2-ol) undergo catalytic dehydrogenation over Cu at 573 K to give ketones (propanone).",
    },
    {
      text: "Phenol reacts with concentrated HNO3 in the presence of conc. H2SO4 to form:",
      options: [
        "o-Nitrophenol only",
        "p-Nitrophenol only",
        "2,4,6-Trinitrophenol (picric acid)",
        "m-Nitrophenol",
      ],
      correct: "C",
      topic: "Acidity & Reactions",
      explanation:
        "With concentrated nitric acid, phenol is nitrated at both ortho and para positions to give 2,4,6-trinitrophenol (picric acid).",
    },
    {
      text: "Reaction of phenol with Br2 in CS2 at 273 K yields:",
      options: [
        "2,4,6-Tribromophenol",
        "o-Bromophenol (minor) and p-bromophenol (major)",
        "m-Bromophenol",
        "Bromobenzene",
      ],
      correct: "B",
      topic: "Acidity & Reactions",
      explanation:
        "In a low-polarity solvent like CS2 or CHCl3, ionisation of phenol is suppressed, leading to monobromination with p-bromophenol as the major product.",
    },
    {
      text: "Which name reaction converts phenol to salicylaldehyde using CHCl3 and aq. NaOH?",
      options: [
        "Kolbe's reaction",
        "Reimer-Tiemann reaction",
        "Williamson reaction",
        "Etard reaction",
      ],
      correct: "B",
      topic: "Name Reactions",
      explanation:
        "The Reimer-Tiemann reaction introduces a –CHO group ortho to phenolic –OH using CHCl3 and NaOH.",
    },
    {
      text: "What is the product when salicylic acid is heated with acetic anhydride?",
      options: ["Methyl salicylate", "Aspirin", "Phenyl salicylate", "Phenol"],
      correct: "B",
      topic: "Name Reactions",
      explanation:
        "Acetylation of salicylic acid yields aspirin (2-acetoxybenzoic acid).",
    },
    {
      text: "How is ethanol manufactured industrially from ethene?",
      options: [
        "Hydration of ethene with steam over H3PO4 catalyst (or H2SO4)",
        "Oxidation with KMnO4",
        "Fermentation of ethene",
        "Reaction with NaOH",
      ],
      correct: "A",
      topic: "Preparation of Alcohols & Phenols",
      explanation:
        "Ethene is hydrated in the presence of acid to form ethanol.",
    },
    {
      text: "Methanol is produced commercially by catalytic hydrogenation of carbon monoxide at 573–673 K and 200–300 atm using:",
      options: [
        "Fe / Mo catalyst",
        "ZnO–Cr2O3 catalyst",
        "V2O5 catalyst",
        "Ni catalyst",
      ],
      correct: "B",
      topic: "Preparation of Alcohols & Phenols",
      explanation:
        "CO + 2H2 -> CH3OH at 573–673 K, 200–300 atm in the presence of ZnO–Cr2O3 catalyst.",
    },
    {
      text: "Which pair of reactants fails to give an ether in Williamson synthesis?",
      options: [
        "CH3CH2ONa + CH3Br",
        "(CH3)3CONa + CH3CH2Br",
        "CH3ONa + (CH3)3CBr",
        "C6H5ONa + CH3I",
      ],
      correct: "C",
      topic: "Ethers & HI Cleavage",
      explanation:
        "CH3ONa + (CH3)3CBr gives 2-methylpropene via elimination instead of tert-butyl methyl ether.",
    },
    {
      text: "When ethoxyethane (C2H5OC2H5) is heated with excess HI, the products are:",
      options: [
        "C2H5OH + C2H5I",
        "2 molecules of C2H5I + H2O",
        "C2H4 + H2O",
        "CH3I + CH3CH2OH",
      ],
      correct: "B",
      topic: "Ethers & HI Cleavage",
      explanation:
        "With excess HI, the ethanol initially formed also reacts with HI to yield a second molecule of ethyl iodide (C2H5I) + H2O.",
    },
    {
      text: "Cleavage of benzyl methyl ether (C6H5CH2–O–CH3) with HI gives:",
      options: [
        "C6H5CH2OH + CH3I",
        "C6H5CH2I + CH3OH",
        "C6H5I + CH3OH",
        "Toluene + CH3OH",
      ],
      correct: "B",
      topic: "Ethers & HI Cleavage",
      explanation:
        "Since the benzyl carbocation (C6H5CH2+) is resonance-stabilised, cleavage follows SN1, yielding benzyl iodide (C6H5CH2I) and methanol.",
    },
    {
      text: "Nitration of anisole with a mixture of conc. H2SO4 and conc. HNO3 yields:",
      options: [
        "3-Nitroanisole (major)",
        "4-Nitroanisole (major) and 2-nitroanisole (minor)",
        "2,4,6-Trinitroanisole only",
        "Nitrobenzene",
      ],
      correct: "B",
      topic: "Ethers & HI Cleavage",
      explanation:
        "–OCH3 is ortho/para-directing; nitration yields 4-nitroanisole (major) and 2-nitroanisole (minor).",
    },
    {
      text: "Which test distinguishes phenol from ethanol?",
      options: [
        "Sodium metal test",
        "Neutral FeCl3 test (phenol gives violet colouration) and Br2 water test",
        "Lucas test",
        "Tollens' test",
      ],
      correct: "B",
      topic: "Acidity & Reactions",
      explanation:
        "Phenol gives a characteristic violet complex with neutral FeCl3 and white precipitate with Br2 water; ethanol does not.",
    },
    {
      text: "In anisole (C6H5OCH3), the C(sp2)–O bond is stronger than the O–CH3 bond. Therefore, cleavage with HBr produces:",
      options: [
        "Bromobenzene + methanol",
        "Phenol + bromomethane",
        "4-Bromoanisole",
        "Benzene + methanol",
      ],
      correct: "B",
      topic: "Ethers & HI Cleavage",
      explanation:
        "The aryl–oxygen bond does not break with HX; cleavage occurs at the O–CH3 bond to give phenol and CH3Br.",
    },
    {
      text: "Which of the following alcohols does NOT react with NaOH?",
      options: ["Phenol", "p-Nitrophenol", "Ethanol", "p-Cresol"],
      correct: "C",
      topic: "Acidity & Reactions",
      explanation:
        "Alcohols like ethanol are weaker acids than water (pKa ~15.9 vs 15.7), so they do not dissolve in or react appreciably with aqueous NaOH, unlike phenols.",
    },
  ]
);

export const UNIT7_TESTS: SeedTestEntry[] = [u7Topic1, u7Topic2, u7Topic3, u7Chapter];
