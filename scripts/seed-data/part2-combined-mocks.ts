import { buildSeedEntry, type SeedTestEntry } from "./types";

const organicMegaMock = buildSeedEntry(
  {
    id: "chem12-organic-mega",
    slug: "class-12-chemistry-organic-mega-mock-units-6-to-9",
    title: "Organic Chemistry Mega Mock (Units 6–9)",
    difficulty: "Advanced",
    durationMinutes: 45,
    description:
      "30-question multi-chapter Organic Chemistry mock covering Units 6 to 9: reaction mechanisms, named reactions, distinguishing tests, conversions, and stereochemistry.",
    topics: [
      "Haloalkanes & Haloarenes",
      "Alcohols, Phenols & Ethers",
      "Aldehydes, Ketones & Carboxylic Acids",
      "Amines & Diazonium Salts",
      "Organic Conversions & Mechanisms",
    ],
    tags: ["Class 12", "Chemistry", "Organic Chemistry", "Mega Mock", "Units 6-9"],
  },
  [
    {
      text: "Which alkyl halide undergoes SN1 hydrolysis fastest in aqueous acetone?",
      options: ["CH3Cl", "CH3CH2Cl", "C6H5CH2Cl", "(C6H5)2CHCl"],
      correct: "D",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "(C6H5)2CH+ is stabilised by resonance over two benzene rings, making (C6H5)2CHCl react fastest in SN1.",
    },
    {
      text: "In the Finkelstein reaction, 1-chlorobutane is converted to 1-iodobutane using:",
      options: ["HI", "NaI in dry acetone", "AgF", "KI in water"],
      correct: "B",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "NaI in dry acetone precipitates NaCl, driving the equilibrium forward to form R–I.",
    },
    {
      text: "When (+)-2-bromobutane undergoes SN2 reaction with OH–, the stereochemical outcome is:",
      options: [
        "Complete retention of configuration",
        "Complete inversion of configuration",
        "50:50 racemic mixture",
        "Elimination only",
      ],
      correct: "B",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "SN2 proceeds via backside attack with 100% Walden inversion.",
    },
    {
      text: "Which compound is most reactive towards nucleophilic aromatic substitution (SNAr) with NaOH?",
      options: [
        "Chlorobenzene",
        "4-Nitrochlorobenzene",
        "2,4-Dinitrochlorobenzene",
        "3-Nitrochlorobenzene",
      ],
      correct: "C",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "Two –NO2 groups at ortho and para positions strongly stabilise the Meisenheimer carbanion intermediate.",
    },
    {
      text: "Treating bromobenzene and methyl bromide with sodium in dry ether yields toluene. This reaction is:",
      options: [
        "Wurtz reaction",
        "Fittig reaction",
        "Wurtz-Fittig reaction",
        "Sandmeyer reaction",
      ],
      correct: "C",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "Coupling of an aryl halide and an alkyl halide with Na in dry ether is the Wurtz-Fittig reaction.",
    },
    {
      text: "Which polyhalogen compound oxidises in air and light to form phosgene (COCl2)?",
      options: ["CH2Cl2", "CHCl3", "CHI3", "CCl2F2"],
      correct: "B",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "2 CHCl3 + O2 -> 2 COCl2 + 2 HCl in presence of sunlight.",
    },
    {
      text: "Which reagent is used to convert a 1° alcohol selectively to an aldehyde without over-oxidation?",
      options: ["KMnO4 / H+", "K2Cr2O7 / H+", "PCC in CH2Cl2", "Conc. HNO3"],
      correct: "C",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "Pyridinium chlorochromate (PCC) stops oxidation of 1° alcohols cleanly at the aldehyde stage.",
    },
    {
      text: "Hydroboration-oxidation of 2-methylpropene yields:",
      options: [
        "2-Methylpropan-2-ol",
        "2-Methylpropan-1-ol",
        "Butan-1-ol",
        "Butan-2-ol",
      ],
      correct: "B",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "Anti-Markovnikov addition of H2O places –OH on the less substituted terminal carbon: 2-methylpropan-1-ol.",
    },
    {
      text: "Which of the following is the strongest acid?",
      options: ["Ethanol", "Phenol", "p-Cresol", "p-Nitrophenol"],
      correct: "D",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "–NO2 at the para position stabilises the phenoxide ion by –I and –R effects, making p-nitrophenol the strongest acid here.",
    },
    {
      text: "In the Reimer-Tiemann reaction, phenol + CHCl3 + aq. NaOH followed by H3O+ gives:",
      options: [
        "Salicylic acid",
        "Salicylaldehyde",
        "Benzoquinone",
        "2,4,6-Tribromophenol",
      ],
      correct: "B",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "Reimer-Tiemann introduces –CHO ortho to phenolic –OH, yielding 2-hydroxybenzaldehyde (salicylaldehyde).",
    },
    {
      text: "Reaction of anisole (C6H5OCH3) with HI at 373 K gives:",
      options: [
        "Iodobenzene + methanol",
        "Phenol + iodomethane",
        "4-Iodoanisole",
        "Benzene + methanol",
      ],
      correct: "B",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "The C(sp2)–O bond in anisole is stronger than O–CH3, so HI cleaves the O–CH3 bond to form phenol and CH3I.",
    },
    {
      text: "To prepare ethyl tert-butyl ether by Williamson synthesis, the proper reactants are:",
      options: [
        "(CH3)3CBr + C2H5ONa",
        "(CH3)3CONa + C2H5Br",
        "(CH3)3COH + C2H5OH",
        "CH3CH2CH2Br + CH3ONa",
      ],
      correct: "B",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "Use a primary halide (C2H5Br) and tertiary alkoxide ((CH3)3CONa) so SN2 succeeds without E2 elimination.",
    },
    {
      text: "Which reaction converts toluene directly into benzaldehyde using CrO2Cl2 in CS2?",
      options: [
        "Rosenmund reduction",
        "Etard reaction",
        "Stephen reaction",
        "Gatterman-Koch reaction",
      ],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Chromyl chloride (CrO2Cl2) oxidises toluene to benzaldehyde via the Etard reaction.",
    },
    {
      text: "Which reagent reduces a ketone (>C=O) to >CH2 under BASIC conditions?",
      options: [
        "Zn-Hg / conc. HCl",
        "NH2NH2 followed by KOH / ethylene glycol (Wolff-Kishner)",
        "LiAlH4",
        "NaBH4",
      ],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Wolff-Kishner reduction uses hydrazine and KOH/ethylene glycol; Clemmensen uses Zn-Hg/HCl (acidic).",
    },
    {
      text: "Which compound gives BOTH a positive Tollens' test AND a positive iodoform test?",
      options: ["Methanal", "Ethanal", "Propanone", "Benzaldehyde"],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Ethanal (CH3CHO) is an aldehyde (positive Tollens') and contains a CH3CO– group (positive iodoform).",
    },
    {
      text: "Aldehydes without an α-hydrogen (like HCHO and C6H5CHO) undergo disproportionation in concentrated alkali via:",
      options: [
        "Aldol condensation",
        "Cannizzaro reaction",
        "HVZ reaction",
        "Kolbe's reaction",
      ],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Aldehydes lacking α-hydrogens undergo Cannizzaro disproportionation to an alcohol and a carboxylate salt.",
    },
    {
      text: "Which of the following is the strongest carboxylic acid?",
      options: ["CH3COOH", "ClCH2COOH", "Cl2CHCOOH", "CCl3COOH"],
      correct: "D",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "More electron-withdrawing –Cl atoms on the α-carbon exert a stronger –I effect, increasing acidity: CCl3COOH > Cl2CHCOOH > ClCH2COOH > CH3COOH.",
    },
    {
      text: "Reaction of propanoic acid with Br2 in the presence of red phosphorus followed by water gives:",
      options: [
        "2-Bromopropanoic acid",
        "3-Bromopropanoic acid",
        "Propanoyl bromide",
        "Bromoethane",
      ],
      correct: "A",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Hell-Volhard-Zelinsky (HVZ) reaction halogenates specifically at the α-carbon (C-2).",
    },
    {
      text: "Benzoic acid does NOT undergo Friedel-Crafts reaction because:",
      options: [
        "–COOH is ortho/para-directing",
        "–COOH is strongly deactivating and complexes with AlCl3",
        "Benzoic acid is volatile",
        "It undergoes decarboxylation",
      ],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "–COOH strongly deactivates the ring and binds the Lewis acid catalyst AlCl3.",
    },
    {
      text: "Heating sodium propanoate with soda-lime (NaOH + CaO) yields:",
      options: ["Propane", "Ethane", "Methane", "Ethene"],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Soda-lime decarboxylation removes –COONa as Na2CO3, giving an alkane with one fewer carbon (ethane).",
    },
    {
      text: "Which synthesis converts an amide (RCONH2) into a primary amine (RNH2) with one fewer carbon?",
      options: [
        "Gabriel phthalimide synthesis",
        "Hoffmann bromamide degradation",
        "Rosenmund reduction",
        "Stephen reaction",
      ],
      correct: "B",
      topic: "Amines & Diazonium Salts",
      explanation:
        "RCONH2 + Br2 + 4 NaOH -> RNH2 + Na2CO3 + 2 NaBr + 2 H2O.",
    },
    {
      text: "In aqueous solution, the decreasing order of basic strength for ethylamines is:",
      options: [
        "(C2H5)3N > (C2H5)2NH > C2H5NH2 > NH3",
        "(C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3",
        "(C2H5)2NH > C2H5NH2 > (C2H5)3N > NH3",
        "NH3 > C2H5NH2 > (C2H5)2NH > (C2H5)3N",
      ],
      correct: "B",
      topic: "Amines & Diazonium Salts",
      explanation:
        "For ethylamines in water: (C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3.",
    },
    {
      text: "Which test is positive ONLY for primary amines (both aliphatic and aromatic)?",
      options: [
        "Carbylamine test (CHCl3 + alc. KOH)",
        "Tollens' test",
        "Lucas test",
        "Neutral FeCl3 test",
      ],
      correct: "A",
      topic: "Amines & Diazonium Salts",
      explanation:
        "Only primary amines form foul-smelling isocyanides in the carbylamine test.",
    },
    {
      text: "In Hinsberg's test, an amine reacts with C6H5SO2Cl to form a precipitate soluble in aqueous KOH. The amine is:",
      options: ["Primary", "Secondary", "Tertiary", "Quaternary ammonium salt"],
      correct: "A",
      topic: "Amines & Diazonium Salts",
      explanation:
        "Primary amines form C6H5SO2NHR, which has an acidic N–H hydrogen and dissolves in KOH.",
    },
    {
      text: "Why does direct nitration of aniline give 47% m-nitroaniline?",
      options: [
        "Aniline is protonated in strong acid to form the meta-directing anilinium ion (–NH3+)",
        "–NH2 is meta-directing",
        "Ortho position is sterically blocked",
        "Nitric acid oxidises para-isomer",
      ],
      correct: "A",
      topic: "Amines & Diazonium Salts",
      explanation:
        "Anilinium ion (C6H5NH3+) formed in acidic medium is strongly deactivating and meta-directing.",
    },
    {
      text: "Treating benzenediazonium chloride with H3PO2 and H2O yields:",
      options: ["Phenol", "Chlorobenzene", "Benzene", "Nitrobenzene"],
      correct: "C",
      topic: "Amines & Diazonium Salts",
      explanation:
        "H3PO2 (or ethanol) reduces C6H5N2+Cl– to benzene.",
    },
    {
      text: "Coupling of benzenediazonium chloride with aniline at pH 4–5 gives:",
      options: [
        "p-Hydroxyazobenzene (orange dye)",
        "p-Aminoazobenzene (yellow dye)",
        "Acetanilide",
        "Biphenyl",
      ],
      correct: "B",
      topic: "Amines & Diazonium Salts",
      explanation:
        "Coupling with aniline gives p-aminoazobenzene (yellow dye); coupling with phenol gives p-hydroxyazobenzene (orange dye).",
    },
    {
      text: "Which pair can be distinguished using aqueous NaHCO3?",
      options: [
        "Benzoic acid and Phenol",
        "Ethanol and Propan-1-ol",
        "Propanal and Benzaldehyde",
        "Ethylamine and Aniline",
      ],
      correct: "A",
      topic: "Organic Conversions & Mechanisms",
      explanation:
        "Benzoic acid liberates brisk CO2 effervescence with NaHCO3; phenol does not.",
    },
    {
      text: "What is the major product when 3-methylbutan-2-ol is heated with conc. H2SO4?",
      options: [
        "3-Methylbut-1-ene",
        "2-Methylbut-2-ene",
        "2-Methylbut-1-ene",
        "Pent-2-ene",
      ],
      correct: "B",
      topic: "Organic Conversions & Mechanisms",
      explanation:
        "Protonation and loss of H2O gives a 2° carbocation that rearranges via a 1,2-hydride shift to the more stable 3° carbocation, yielding 2-methylbut-2-ene (Zaitsev product).",
    },
    {
      text: "Which reagent sequence converts aniline into fluorobenzene?",
      options: [
        "NaNO2/HCl (273–278 K) -> HBF4 -> Δ",
        "NaNO2/HCl -> Cu2Cl2 -> AgF",
        "F2 / FeCl3",
        "HF / ZnCl2",
      ],
      correct: "A",
      topic: "Organic Conversions & Mechanisms",
      explanation:
        "Diazotisation followed by Balz-Schiemann reaction (HBF4, then heating) yields fluorobenzene.",
    },
  ]
);

const part2MegaMock = buildSeedEntry(
  {
    id: "chem12-part2-mega",
    slug: "class-12-chemistry-part-2-mega-mock-units-6-to-10",
    title: "NCERT Part 2 Complete Mega Mock (Units 6–10)",
    difficulty: "Advanced",
    durationMinutes: 45,
    description:
      "30-question complete NCERT Part 2 mock test covering Haloalkanes, Alcohols/Phenols/Ethers, Carbonyls/Carboxylic Acids, Amines, and Biomolecules.",
    topics: [
      "Haloalkanes & Haloarenes",
      "Alcohols, Phenols & Ethers",
      "Aldehydes, Ketones & Carboxylic Acids",
      "Amines",
      "Biomolecules",
    ],
    tags: ["Class 12", "Chemistry", "Part 2", "Mega Mock", "Units 6-10"],
  },
  [
    {
      text: "Which halide has the highest dipole moment?",
      options: ["CH3F", "CH3Cl", "CH3Br", "CH3I"],
      correct: "B",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "CH3Cl (1.860 D) > CH3F (1.847 D) due to the longer C–Cl bond distance.",
    },
    {
      text: "Reaction of ethyl bromide with AgCN gives primarily:",
      options: [
        "Propanenitrile (CH3CH2CN)",
        "Ethyl isocyanide (CH3CH2NC)",
        "Ethylamine",
        "Ethene",
      ],
      correct: "B",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "AgCN is covalent; attack occurs through the nitrogen lone pair to yield ethyl isocyanide.",
    },
    {
      text: "Which isomer of dichlorobenzene has the highest melting point?",
      options: ["Ortho", "Meta", "Para", "All equal"],
      correct: "C",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "p-Dichlorobenzene packs most symmetrically in the crystal lattice, giving the highest melting point (325 K).",
    },
    {
      text: "In Sandmeyer reaction, C6H5N2+Cl– is converted to chlorobenzene using:",
      options: ["Cu2Cl2 / HCl", "Cl2 / FeCl3", "SOCl2", "HCl / ZnCl2"],
      correct: "A",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "Sandmeyer reaction uses cuprous chloride in HCl (Cu2Cl2/HCl).",
    },
    {
      text: "Heating chlorobenzene with aqueous NaOH at 623 K and 300 atm followed by acidification gives:",
      options: ["Benzene", "Phenol", "Aniline", "Benzoic acid"],
      correct: "B",
      topic: "Haloalkanes & Haloarenes",
      explanation:
        "Dow's process converts chlorobenzene into phenol under drastic temperature and pressure.",
    },
    {
      text: "Which alcohol reacts fastest with Lucas reagent?",
      options: [
        "Ethanol",
        "Propan-1-ol",
        "Propan-2-ol",
        "2-Methylpropan-2-ol",
      ],
      correct: "D",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "3° alcohols (2-methylpropan-2-ol) react instantaneously with conc. HCl + anhyd. ZnCl2.",
    },
    {
      text: "In the cumene process for phenol manufacture, the valuable byproduct obtained is:",
      options: ["Ethanol", "Acetone (propanone)", "Methanol", "Benzaldehyde"],
      correct: "B",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "Air oxidation of cumene followed by acid hydrolysis produces phenol and acetone.",
    },
    {
      text: "Kolbe's reaction of sodium phenoxide with CO2 at 400 K, 4–7 atm followed by acidification yields:",
      options: [
        "Salicylaldehyde",
        "Salicylic acid",
        "Aspirin",
        "Picric acid",
      ],
      correct: "B",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "Kolbe's reaction gives 2-hydroxybenzoic acid (salicylic acid).",
    },
    {
      text: "Dehydration of ethanol with conc. H2SO4 at 413 K produces:",
      options: ["Ethene", "Ethoxyethane", "Ethanal", "Ethanoic acid"],
      correct: "B",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "At 413 K, intermolecular dehydration yields ethoxyethane; at 443 K, ethene forms.",
    },
    {
      text: "Cleavage of tert-butyl methyl ether with HI gives:",
      options: [
        "(CH3)3COH + CH3I",
        "(CH3)3CI + CH3OH",
        "2-Methylpropene + CH3OH",
        "CH3I + CH3OH",
      ],
      correct: "B",
      topic: "Alcohols, Phenols & Ethers",
      explanation:
        "Protonated ether cleaves by SN1 via the stable 3° carbocation (CH3)3C+, yielding (CH3)3CI and CH3OH.",
    },
    {
      text: "Which reagent reduces acyl chlorides to aldehydes in Rosenmund reduction?",
      options: [
        "H2 / Pd–BaSO4",
        "SnCl2 / HCl",
        "DIBAL-H",
        "LiAlH4",
      ],
      correct: "A",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Rosenmund reduction uses H2 over Pd supported on BaSO4.",
    },
    {
      text: "Which test gives a red-brown precipitate with ethanal but NOT with benzaldehyde?",
      options: [
        "Tollens' test",
        "Fehling's test",
        "2,4-DNP test",
        "Schiff's test",
      ],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Aromatic aldehydes like benzaldehyde do not respond to Fehling's solution.",
    },
    {
      text: "Self-aldol condensation of ethanal followed by heating gives:",
      options: ["Butan-1-ol", "But-2-enal", "Butanoic acid", "Propanone"],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "3-Hydroxybutanal dehydrates on heating to but-2-enal (CH3–CH=CH–CHO).",
    },
    {
      text: "In the Cannizzaro reaction of formaldehyde (HCHO) with conc. NaOH, the products are:",
      options: [
        "Methanol and sodium formate",
        "Ethanol and sodium acetate",
        "Formic acid only",
        "Methane and CO2",
      ],
      correct: "A",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "2 HCHO + conc. NaOH -> CH3OH + HCOONa.",
    },
    {
      text: "Oxidation of ethylbenzene with alkaline KMnO4 followed by acidification gives:",
      options: [
        "Phenylacetic acid",
        "Benzoic acid",
        "Benzaldehyde",
        "Acetophenone",
      ],
      correct: "B",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Any alkylbenzene side chain with a benzylic hydrogen is oxidised completely to –COOH by KMnO4/KOH.",
    },
    {
      text: "Why are carboxylic acids stronger acids than phenols?",
      options: [
        "Carboxylate ion has two equivalent resonance structures with negative charge on two electronegative oxygens",
        "Phenols do not dissociate",
        "Carboxylic acids have +I groups",
        "Carboxylic acids are gases",
      ],
      correct: "A",
      topic: "Aldehydes, Ketones & Carboxylic Acids",
      explanation:
        "Equivalent resonance delocalisation over two O atoms makes RCOO– far more stable than phenoxide.",
    },
    {
      text: "Which amine CANNOT be synthesised by Gabriel phthalimide synthesis?",
      options: [
        "Methylamine",
        "Ethylamine",
        "Benzylamine",
        "Aniline",
      ],
      correct: "D",
      topic: "Amines",
      explanation:
        "Aryl halides do not undergo SN2 nucleophilic substitution with potassium phthalimide, so aniline cannot be made this way.",
    },
    {
      text: "In aqueous solution, the decreasing order of basicity for methylamines is:",
      options: [
        "(CH3)3N > (CH3)2NH > CH3NH2 > NH3",
        "(CH3)2NH > CH3NH2 > (CH3)3N > NH3",
        "CH3NH2 > (CH3)2NH > (CH3)3N > NH3",
        "NH3 > CH3NH2 > (CH3)2NH > (CH3)3N",
      ],
      correct: "B",
      topic: "Amines",
      explanation:
        "For methylamines in water: 2° > 1° > 3° > NH3.",
    },
    {
      text: "Treating aniline with Br2 water gives a white precipitate of:",
      options: [
        "4-Bromoaniline",
        "2-Bromoaniline",
        "2,4,6-Tribromoaniline",
        "3-Bromoaniline",
      ],
      correct: "C",
      topic: "Amines",
      explanation:
        "–NH2 strongly activates the ring, giving 2,4,6-tribromoaniline with bromine water.",
    },
    {
      text: "Sulphanilic acid exists predominantly as a:",
      options: [
        "Neutral covalent molecule",
        "Zwitterion (+H3N–C6H4–SO3–)",
        "Diazonium salt",
        "Free radical",
      ],
      correct: "B",
      topic: "Amines",
      explanation:
        "Internal proton transfer from –SO3H to –NH2 forms a dipolar zwitterion.",
    },
    {
      text: "Benzenediazonium chloride couples with phenol in mildly alkaline medium to give:",
      options: [
        "p-Hydroxyazobenzene (orange dye)",
        "p-Aminoazobenzene (yellow dye)",
        "Phenolphthalein",
        "Biphenyl",
      ],
      correct: "A",
      topic: "Amines",
      explanation:
        "Phenol + C6H5N2+Cl– (pH 9–10) gives p-hydroxyazobenzene (orange dye).",
    },
    {
      text: "Aniline does NOT undergo Friedel-Crafts acylation because:",
      options: [
        "It is a base and forms a salt with the Lewis acid AlCl3, strongly deactivating the ring",
        "–NH2 is meta-directing",
        "It is insoluble",
        "It forms an isocyanide",
      ],
      correct: "A",
      topic: "Amines",
      explanation:
        "Aniline reacts with AlCl3 to form a salt where N acquires a positive charge, deactivating the ring.",
    },
    {
      text: "Which of the following is a non-reducing disaccharide?",
      options: ["Maltose", "Lactose", "Sucrose", "Cellobiose"],
      correct: "C",
      topic: "Biomolecules",
      explanation:
        "In sucrose, both anomeric carbons (C1 of glucose, C2 of fructose) are locked in the glycosidic bond.",
    },
    {
      text: "Which reaction of glucose proves that all six carbons are linked in a straight chain?",
      options: [
        "Br2 water -> gluconic acid",
        "Prolonged heating with HI -> n-hexane",
        "Acetic anhydride -> pentaacetate",
        "NH2OH -> oxime",
      ],
      correct: "B",
      topic: "Biomolecules",
      explanation:
        "Heating glucose with HI gives n-hexane, proving a linear 6-carbon skeleton.",
    },
    {
      text: "α-D-Glucose and β-D-Glucose are:",
      options: ["Enantiomers", "Anomers", "Functional isomers", "Epimers at C-4"],
      correct: "B",
      topic: "Biomolecules",
      explanation:
        "They differ in configuration only at the anomeric C-1 carbon.",
    },
    {
      text: "Which naturally occurring α-amino acid is optically inactive?",
      options: ["Alanine", "Valine", "Glycine", "Lysine"],
      correct: "C",
      topic: "Biomolecules",
      explanation:
        "Glycine (H2N–CH2–COOH) has no chiral carbon.",
    },
    {
      text: "During denaturation of a protein, which level of structure remains intact?",
      options: [
        "Primary structure",
        "Secondary structure",
        "Tertiary structure",
        "Quaternary structure",
      ],
      correct: "A",
      topic: "Biomolecules",
      explanation:
        "Denaturation disrupts 2°, 3°, and 4° structures but leaves peptide bonds (1° structure) intact.",
    },
    {
      text: "Deficiency of Vitamin C causes _____, while deficiency of Vitamin B12 causes _____.",
      options: [
        "Scurvy; Pernicious anaemia",
        "Rickets; Beri-beri",
        "Night blindness; Scurvy",
        "Beri-beri; Rickets",
      ],
      correct: "A",
      topic: "Biomolecules",
      explanation:
        "Vitamin C deficiency -> scurvy; Vitamin B12 deficiency -> pernicious anaemia.",
    },
    {
      text: "Which pentose sugar and nitrogenous base are unique to RNA compared to DNA?",
      options: [
        "β-D-2-deoxyribose and Thymine",
        "β-D-ribose and Uracil",
        "β-D-ribose and Thymine",
        "β-D-2-deoxyribose and Uracil",
      ],
      correct: "B",
      topic: "Biomolecules",
      explanation:
        "RNA contains β-D-ribose and Uracil (U) instead of β-D-2-deoxyribose and Thymine (T).",
    },
    {
      text: "In a DNA double helix, cytosine pairs with guanine via:",
      options: [
        "1 hydrogen bond",
        "2 hydrogen bonds",
        "3 hydrogen bonds",
        "A peptide bond",
      ],
      correct: "C",
      topic: "Biomolecules",
      explanation:
        "C≡G pairs via 3 hydrogen bonds, while A=T pairs via 2 hydrogen bonds.",
    },
  ]
);

const fullSyllabusGrandMock = buildSeedEntry(
  {
    id: "chem12-full-syllabus-grand",
    slug: "class-12-chemistry-complete-full-syllabus-grand-mock",
    title: "Complete Class 12 Chemistry Full-Syllabus Grand Mock (All 10 Units)",
    difficulty: "Advanced",
    durationMinutes: 75,
    isFeatured: true,
    negativeMarkingNote:
      "Competitive exam pattern: +4 marks for each correct answer and -1 mark for each wrong answer (200 total marks across all 10 NCERT units).",
    description:
      "Flagship 50-question full-syllabus grand mock (5 questions from every NCERT Class 12 Chemistry unit, Units 1–10) with +4/-1 negative marking.",
    topics: [
      "Unit 1: Solutions & Unit 2: Electrochemistry",
      "Unit 3: Kinetics & Unit 4: d/f-Block",
      "Unit 5: Coordination Compounds",
      "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
    ],
    tags: [
      "Class 12",
      "Chemistry",
      "Full Syllabus",
      "Grand Mock",
      "All 10 Units",
      "Board & JEE/NEET",
    ],
  },
  [
    // Unit 1: Solutions (5 Qs)
    {
      text: "[Unit 1] Which colligative property is best suited for determining the molar mass of polymers and proteins?",
      options: [
        "Elevation of boiling point",
        "Depression of freezing point",
        "Osmotic pressure",
        "Relative lowering of vapour pressure",
      ],
      correct: "C",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "Osmotic pressure is measured at room temperature and produces a large, accurately measurable pressure even for very dilute macromolecular solutions.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 1] For a dilute aqueous solution of K2SO4 assuming complete dissociation, the van't Hoff factor (i) is:",
      options: ["1", "2", "3", "4"],
      correct: "C",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "K2SO4 -> 2 K+ + SO4^2-, giving 3 ions per formula unit (i = 3).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 1] An ethanol–water mixture forms a minimum-boiling azeotrope because it shows:",
      options: [
        "Ideal behaviour",
        "Positive deviation from Raoult's law",
        "Negative deviation from Raoult's law",
        "Zero vapour pressure",
      ],
      correct: "B",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "Ethanol–water has weaker A–B interactions than pure A–A/B–B H-bonds, giving positive deviation from Raoult's law and a minimum-boiling azeotrope.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 1] According to Henry's law (p = KH * x), a gas with a HIGHER Henry's law constant (KH) at a given temperature has:",
      options: [
        "Higher solubility in the liquid",
        "Lower solubility in the liquid",
        "Infinite solubility",
        "Zero vapour pressure",
      ],
      correct: "B",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "Since p = KH * x, at a given partial pressure p, a larger KH means a smaller mole fraction x (lower solubility).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 1] What is the molarity of pure water (density = 1.0 g/mL, molar mass = 18 g/mol)?",
      options: ["18 M", "55.55 M", "1.0 M", "100 M"],
      correct: "B",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "1000 g of water in 1 L corresponds to 1000 / 18 = 55.55 mol/L.",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 2: Electrochemistry (5 Qs)
    {
      text: "[Unit 2] In a Daniell cell (Zn | Zn2+(1M) || Cu2+(1M) | Cu), if E°(Zn2+/Zn) = -0.76 V and E°(Cu2+/Cu) = +0.34 V, what is E°cell?",
      options: ["0.42 V", "1.10 V", "-1.10 V", "0.76 V"],
      correct: "B",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "E°cell = E°cathode - E°anode = 0.34 - (-0.76) = 1.10 V.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 2] On dilution of a weak electrolyte solution (like CH3COOH), its molar conductivity (Λm) increases sharply because:",
      options: [
        "Number of ions per unit volume increases",
        "Degree of dissociation (α) increases with dilution",
        "Interionic attraction increases",
        "Viscosity of water increases",
      ],
      correct: "B",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "By Ostwald's dilution law, weak electrolytes ionise much more as concentration decreases, causing a steep rise in Λm.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 2] How many Faradays of electricity are required to reduce 1 mole of MnO4– to Mn2+ in acidic medium?",
      options: ["1 F", "3 F", "5 F", "7 F"],
      correct: "C",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "Mn changes oxidation state from +7 in MnO4– to +2 in Mn2+, requiring 5 moles of electrons = 5 F.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 2] In a H2–O2 fuel cell, the overall reaction converts chemical energy of hydrogen combustion directly into electrical energy with:",
      options: [
        "CO2 as byproduct",
        "H2O as the only chemical product (high efficiency, ~70%)",
        "SO2 as byproduct",
        "PbSO4 deposit",
      ],
      correct: "B",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "2 H2(g) + O2(g) -> 2 H2O(l); fuel cells are pollution-free and operate continuously as long as reactants are supplied.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 2] Rusting of iron is prevented by sacrificial protection (galvanisation) using:",
      options: ["Copper", "Zinc", "Silver", "Tin"],
      correct: "B",
      topic: "Unit 1: Solutions & Unit 2: Electrochemistry",
      explanation:
        "Zinc has a more negative standard reduction potential than iron, so Zn corrodes preferentially (sacrificial anode).",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 3: Chemical Kinetics (5 Qs)
    {
      text: "[Unit 3] What are the units of the rate constant k for a zero-order reaction?",
      options: [
        "s^-1",
        "mol L^-1 s^-1",
        "L mol^-1 s^-1",
        "L^2 mol^-2 s^-1",
      ],
      correct: "B",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "For zero order, Rate = k[R]^0 = k, so k has the same units as rate: mol L^-1 s^-1.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 3] The half-life (t1/2) of a first-order reaction is independent of initial concentration and equals:",
      options: [
        "[R]0 / 2k",
        "0.693 / k",
        "1 / (k[R]0)",
        "2.303 / k",
      ],
      correct: "B",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "t1/2 = ln(2)/k = 0.693/k for any first-order reaction.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 3] According to the Arrhenius equation k = A e^(-Ea/RT), a catalyst increases the reaction rate by:",
      options: [
        "Increasing ΔH of the reaction",
        "Lowering the activation energy (Ea)",
        "Shifting equilibrium towards products",
        "Increasing temperature",
      ],
      correct: "B",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "A catalyst provides an alternative pathway with lower activation energy Ea without altering ΔG or equilibrium.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 3] Hydrolysis of ethyl acetate with excess water in presence of dilute HCl is an example of:",
      options: [
        "Zero-order reaction",
        "Pseudo first-order reaction",
        "Second-order reaction",
        "Third-order reaction",
      ],
      correct: "B",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "Water is in large excess so its concentration stays nearly constant, making the reaction behave as first-order.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 3] If a first-order reaction is 75% complete in 60 minutes, its half-life is:",
      options: ["15 min", "30 min", "45 min", "20 min"],
      correct: "B",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "75% completion = 2 half-lives (100% -> 50% -> 25%). Thus 2 * t1/2 = 60 min => t1/2 = 30 min.",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 4: d and f Block Elements (5 Qs)
    {
      text: "[Unit 4] Why does Zn, Cd, and Hg NOT count as typical transition elements?",
      options: [
        "They have completely filled d-orbitals (d^10) in both ground state and common oxidation states",
        "They are non-metals",
        "They have variable valency",
        "They form coloured ions",
      ],
      correct: "A",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "Zn, Cd, Hg have (n-1)d^10 ns^2 in ground state and d^10 in +2 state, lacking incompletely filled d-orbitals.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 4] What is the spin-only magnetic moment of Fe2+ (Z = 26) in Bohr Magnetons?",
      options: ["1.73 BM", "3.87 BM", "4.90 BM", "5.92 BM"],
      correct: "C",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "Fe2+ is [Ar] 3d^6 with n = 4 unpaired electrons; μ = sqrt(4*(4+2)) = sqrt(24) ≈ 4.90 BM.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 4] The steady decrease in atomic/ionic radii across the lanthanoid series (La to Lu) is called:",
      options: [
        "Inert pair effect",
        "Lanthanoid contraction (due to poor shielding by 4f electrons)",
        "Jahn-Teller distortion",
        "Shielding effect",
      ],
      correct: "B",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "Imperfect shielding of 4f electrons causes increasing effective nuclear charge and steady contraction, making Zr and Hf have nearly identical radii.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 4] In aqueous acidic solution, potassium dichromate (orange, Cr2O7^2-) changes to yellow chromate (CrO4^2-) upon adding:",
      options: ["Acid (H+)", "Base (OH–)", "FeSO4", "H2O2"],
      correct: "B",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "Cr2O7^2- + 2 OH– <-> 2 CrO4^2- + H2O; adding base shifts equilibrium to yellow chromate.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 4] Which lanthanoid ion is commonly used as a strong reducing agent because it tends to revert to +3 state?",
      options: ["Ce4+", "Eu2+", "La3+", "Lu3+"],
      correct: "B",
      topic: "Unit 3: Kinetics & Unit 4: d/f-Block",
      explanation:
        "Eu2+ (4f^7) loses an electron easily to attain the common +3 lanthanoid state, acting as a strong reducing agent (whereas Ce4+ is an oxidising agent).",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 5: Coordination Compounds (5 Qs)
    {
      text: "[Unit 5] What is the coordination number and oxidation state of Co in [Co(en)2Cl2]+?",
      options: [
        "CN = 4, OS = +2",
        "CN = 6, OS = +3",
        "CN = 4, OS = +3",
        "CN = 6, OS = +2",
      ],
      correct: "B",
      topic: "Unit 5: Coordination Compounds",
      explanation:
        "Each 'en' is bidentate (2*2 = 4) + two Cl– = CN 6. Charge: x + 0 - 2 = +1 => x = +3.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 5] [Co(NH3)5(SO4)]Br and [Co(NH3)5Br]SO4 exhibit which type of structural isomerism?",
      options: [
        "Linkage isomerism",
        "Ionisation isomerism",
        "Coordination isomerism",
        "Hydrate isomerism",
      ],
      correct: "B",
      topic: "Unit 5: Coordination Compounds",
      explanation:
        "They exchange the counter-ion and a coordinated ligand, yielding SO4^2- or Br– in solution (ionisation isomers).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 5] According to Crystal Field Theory, [Ni(CN)4]^2- is square planar and diamagnetic because:",
      options: [
        "CN– is a weak-field ligand",
        "CN– is a strong-field ligand causing pairing of 3d^8 electrons and dsp2 hybridisation",
        "Ni2+ has d^10 configuration",
        "It is tetrahedral",
      ],
      correct: "B",
      topic: "Unit 5: Coordination Compounds",
      explanation:
        "Strong-field CN– pairs the two unpaired electrons in Ni2+ (3d^8), freeing one 3d orbital for dsp2 square-planar hybridisation.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 5] Which complex is optically active (exists as d and l enantiomers)?",
      options: [
        "trans-[Co(en)2Cl2]+",
        "cis-[Co(en)2Cl2]+",
        "[Co(NH3)6]3+",
        "trans-[Pt(NH3)2Cl2]",
      ],
      correct: "B",
      topic: "Unit 5: Coordination Compounds",
      explanation:
        "cis-[Co(en)2Cl2]+ lacks a plane/centre of symmetry and is chiral, whereas the trans isomer is symmetric and optically inactive.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 5] In metal carbonyls like [Ni(CO)4], the metal–carbon bond is strengthened by:",
      options: [
        "Only σ-donation",
        "Synergic bonding (σ-donation from CO to metal + π-back bonding from metal d-orbitals into CO π* orbital)",
        "Ionic attraction",
        "Hydrogen bonding",
      ],
      correct: "B",
      topic: "Unit 5: Coordination Compounds",
      explanation:
        "Synergic M–C bonding involves ligand-to-metal σ-donation and metal-to-ligand π-back donation.",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 6: Haloalkanes & Haloarenes (5 Qs)
    {
      text: "[Unit 6] Which alkyl halide reacts fastest by SN2 mechanism?",
      options: ["(CH3)3CBr", "(CH3)2CHBr", "CH3CH2Br", "CH3Br"],
      correct: "D",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "SN2 reactivity decreases with steric hindrance: CH3Br > 1° > 2° > 3°.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 6] Swarts reaction converts R–Br into R–F using:",
      options: ["NaI in acetone", "AgF (or Hg2F2)", "HF / ZnCl2", "KF in water"],
      correct: "B",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "Swarts reaction heats alkyl chlorides/bromides with metallic fluorides like AgF, Hg2F2, CoF2, or SbF3.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 6] Heating 2-bromobutane with alcoholic KOH gives predominantly:",
      options: ["But-1-ene", "But-2-ene", "Butan-2-ol", "Butan-1-ol"],
      correct: "B",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "By Zaitsev's rule, the more substituted alkene (but-2-ene) is the major elimination product.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 6] Why is chlorobenzene much less reactive towards nucleophilic substitution than chloroethane?",
      options: [
        "Partial double bond character of C–Cl due to resonance and sp2 carbon",
        "Chlorobenzene has sp3 carbon",
        "Chloroethane has resonance",
        "Chlorobenzene is ionic",
      ],
      correct: "A",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "Resonance gives C–Cl partial double bond character, and sp2 carbon holds the bond tighter.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 6] Which compound is formed when chloroethane reacts with KCN?",
      options: [
        "Ethyl isocyanide",
        "Propanenitrile (CH3CH2CN)",
        "Ethylamine",
        "Ethanenitrile",
      ],
      correct: "B",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "KCN is ionic and attacks through carbon to give propanenitrile.",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 7: Alcohols, Phenols & Ethers (5 Qs)
    {
      text: "[Unit 7] Reaction of methanal (HCHO) with CH3MgBr followed by hydrolysis gives:",
      options: ["Methanol", "Ethanol", "Propan-2-ol", "Ethanal"],
      correct: "B",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "HCHO + CH3MgBr -> CH3CH2OMgBr -> CH3CH2OH (ethanol).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 7] o-Nitrophenol and p-nitrophenol are separated by steam distillation because:",
      options: [
        "o-Nitrophenol is steam volatile due to intramolecular H-bonding",
        "p-Nitrophenol is steam volatile",
        "o-Nitrophenol has higher boiling point",
        "p-Nitrophenol decomposes",
      ],
      correct: "A",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "Intramolecular H-bonding in o-nitrophenol prevents molecular association, making it steam volatile.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 7] Salicylic acid reacts with acetic anhydride to form:",
      options: ["Salicylaldehyde", "Aspirin", "Picric acid", "Benzoquinone"],
      correct: "B",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "Acetylation of salicylic acid yields acetylsalicylic acid (aspirin).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 7] Passing vapours of a 3° alcohol over heated Cu at 573 K yields:",
      options: ["An aldehyde", "A ketone", "An alkene", "An ether"],
      correct: "C",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "Tertiary alcohols undergo dehydration to alkenes over Cu at 573 K.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 7] Cleavage of phenyl methyl ether (anisole) with HI gives:",
      options: [
        "Iodobenzene + methanol",
        "Phenol + iodomethane",
        "Benzene + methanol",
        "4-Iodoanisole",
      ],
      correct: "B",
      topic: "Unit 6: Haloalkanes & Unit 7: Alcohols/Phenols/Ethers",
      explanation:
        "The strong C(sp2)–O bond remains intact; cleavage gives phenol and CH3I.",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 8: Aldehydes, Ketones & Carboxylic Acids (5 Qs)
    {
      text: "[Unit 8] Gatterman-Koch reaction prepares benzaldehyde from benzene using:",
      options: [
        "CO + HCl / anhyd. AlCl3, CuCl",
        "CHCl3 + NaOH",
        "CrO2Cl2 / CS2",
        "CH3COCl / AlCl3",
      ],
      correct: "A",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Benzene + CO + HCl (anhyd. AlCl3/CuCl) -> benzaldehyde.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 8] Which reagent reduces >C=O to >CH2 in Clemmensen reduction?",
      options: [
        "Zn-Hg / conc. HCl",
        "NH2NH2 / KOH",
        "LiAlH4",
        "H2 / Pd–BaSO4",
      ],
      correct: "A",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Clemmensen reduction uses zinc amalgam and concentrated HCl.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 8] Which compound does NOT give a positive Tollens' test?",
      options: ["Ethanal", "Benzaldehyde", "Propanone", "Methanoic acid"],
      correct: "C",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Ketones like propanone do not reduce Tollens' reagent.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 8] Which of the following undergoes Cannizzaro reaction?",
      options: ["Ethanal", "Propanal", "Benzaldehyde", "Acetone"],
      correct: "C",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Benzaldehyde has no α-hydrogen, so it undergoes Cannizzaro disproportionation with conc. alkali.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 8] Which reagent converts a carboxylic acid into an α-halocarboxylic acid (HVZ reaction)?",
      options: [
        "X2 / red phosphorus followed by H2O",
        "SOCl2",
        "PCl5",
        "NaOH / CaO",
      ],
      correct: "A",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Hell-Volhard-Zelinsky reaction uses Cl2 or Br2 with red phosphorus.",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 9: Amines (5 Qs)
    {
      text: "[Unit 9] Which of the following is the strongest base in the GAS phase?",
      options: ["NH3", "CH3NH2", "(CH3)2NH", "(CH3)3N"],
      correct: "D",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "In gas phase, basicity depends solely on +I effect: 3° > 2° > 1° > NH3.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 9] Which test distinguishes 1°, 2°, and 3° amines using benzenesulphonyl chloride?",
      options: [
        "Carbylamine test",
        "Hinsberg's test",
        "Lucas test",
        "Iodoform test",
      ],
      correct: "B",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Hinsberg's test uses C6H5SO2Cl + KOH to differentiate 1° (soluble sulphonamide), 2° (insoluble sulphonamide), and 3° (no reaction).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 9] Reduction of nitrobenzene with Fe scrap and HCl is preferred commercially because:",
      options: [
        "FeCl2 hydrolyses to release HCl, requiring only small initial HCl",
        "Fe is cheaper than H2O",
        "It produces diazonium salt",
        "It avoids reduction",
      ],
      correct: "A",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Hydrolysis of FeCl2 regenerates HCl during the reaction.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 9] Treating ethanamide with Br2 and aqueous NaOH gives:",
      options: ["Ethanamine", "Methanamine", "Propanamine", "Acetonitrile"],
      correct: "B",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Hoffmann bromamide degradation removes 1 carbon: CH3CONH2 -> CH3NH2 (methanamine).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 9] Diazotisation of aniline with NaNO2 + HCl at 273–278 K followed by warming with KI gives:",
      options: ["Chlorobenzene", "Iodobenzene", "Phenol", "Aniline"],
      correct: "B",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Shaking benzenediazonium chloride with aqueous KI yields iodobenzene.",
      marks: 4,
      negativeMarks: 1,
    },
    // Unit 10: Biomolecules (5 Qs)
    {
      text: "[Unit 10] Why is sucrose called a non-reducing sugar?",
      options: [
        "It has no –OH groups",
        "Both reducing groups (C1 of glucose and C2 of fructose) are bonded in the glycosidic linkage",
        "It is a monosaccharide",
        "It contains uracil",
      ],
      correct: "B",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "With no free hemiacetal/hemiketal group, sucrose cannot reduce Fehling's or Tollens' reagent.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 10] Cellulose is a linear polymer of:",
      options: [
        "α-D-Glucose (C1–C4)",
        "β-D-Glucose (C1–C4)",
        "α-D-Fructose",
        "β-D-Galactose",
      ],
      correct: "B",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Cellulose consists of β-D-glucose units linked by C1–C4 glycosidic bonds.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 10] Which level of protein structure is represented by α-helix and β-pleated sheet?",
      options: ["Primary", "Secondary", "Tertiary", "Quaternary"],
      correct: "B",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "α-Helix and β-pleated sheet are secondary structures stabilised by backbone hydrogen bonding.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 10] Deficiency of Vitamin A causes _____, and deficiency of Vitamin D causes _____.",
      options: [
        "Night blindness / Xerophthalmia; Rickets",
        "Scurvy; Beri-beri",
        "Pernicious anaemia; Scurvy",
        "Beri-beri; Night blindness",
      ],
      correct: "A",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "Vitamin A deficiency -> xerophthalmia/night blindness; Vitamin D deficiency -> rickets/osteomalacia.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Unit 10] In a nucleotide, the phosphate group is attached to which carbon of the pentose sugar?",
      options: ["C-1'", "C-2'", "C-3' only", "C-5'"],
      correct: "D",
      topic: "Unit 8: Carbonyls/Acids, Unit 9: Amines & Unit 10: Biomolecules",
      explanation:
        "In a nucleotide, the phosphoric acid is linked to the 5'-position of the sugar moiety (and polymerises via 5'–3' phosphodiester bonds).",
      marks: 4,
      negativeMarks: 1,
    },
  ]
);

export const PART2_COMBINED_MOCKS: SeedTestEntry[] = [
  organicMegaMock,
  part2MegaMock,
  fullSyllabusGrandMock,
];
