import { buildSeedEntry, type SeedTestEntry } from "./types";

const u9Topic1 = buildSeedEntry(
  {
    id: "chem12-u9-t1",
    slug: "class-12-chemistry-u9-structure-prep-basicity-amines",
    title: "Amines: Structure, Preparation & Basicity Trends",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering pyramidal sp3 amine geometry, IUPAC naming, Gabriel phthalimide & Hoffmann bromamide syntheses, and gas-phase vs aqueous basicity.",
    topics: [
      "Structure & Classification",
      "Preparation of Amines",
      "Gabriel & Hoffmann Bromamide",
      "Boiling Points & Solubility",
      "Basic Character of Amines",
    ],
    tags: ["Class 12", "Chemistry", "Unit 9", "Amines", "Basicity", "Topic Test"],
  },
  [
    {
      text: "What is the hybridisation of nitrogen and geometry of trimethylamine ((CH3)3N)?",
      options: [
        "sp2, trigonal planar",
        "sp3, pyramidal (C–N–C angle ~108°)",
        "sp, linear",
        "sp3, tetrahedral (109.5°)",
      ],
      correct: "B",
      topic: "Structure & Classification",
      explanation:
        "Nitrogen in amines is sp3-hybridised with one unshared electron pair, giving a pyramidal geometry with C–N–C angle ~108° in trimethylamine.",
    },
    {
      text: "Which of the following is a secondary (2°) amine?",
      options: [
        "Isopropylamine ((CH3)2CH–NH2)",
        "N-Methylaniline (C6H5–NH–CH3)",
        "tert-Butylamine ((CH3)3C–NH2)",
        "Triethylamine ((C2H5)3N)",
      ],
      correct: "B",
      topic: "Structure & Classification",
      explanation:
        "Amine degree is determined by the number of carbon groups directly attached to nitrogen. In N-methylaniline, nitrogen is bonded to two carbons (phenyl and methyl) and one hydrogen, making it 2°.",
    },
    {
      text: "Why is reduction of nitro compounds with iron scrap and HCl preferred commercially over tin and HCl?",
      options: [
        "Iron is a stronger oxidising agent",
        "FeCl2 formed gets hydrolysed to release HCl, so only a small amount of HCl is needed to initiate the reaction",
        "Tin does not reduce nitrobenzene",
        "Iron yields diazonium salts directly",
      ],
      correct: "B",
      topic: "Preparation of Amines",
      explanation:
        "Fe/HCl is preferred because FeCl2 formed during the reaction undergoes hydrolysis to regenerate HCl, requiring only catalytic HCl initially.",
    },
    {
      text: "Gabriel phthalimide synthesis is used exclusively for preparing:",
      options: [
        "Primary aliphatic amines",
        "Secondary amines",
        "Aromatic primary amines (like aniline)",
        "Tertiary amines",
      ],
      correct: "A",
      topic: "Gabriel & Hoffmann Bromamide",
      explanation:
        "Gabriel phthalimide synthesis uses SN2 attack of potassium phthalimide on an alkyl halide to give pure 1° aliphatic amines. Aromatic primary amines cannot be prepared because aryl halides do not undergo nucleophilic substitution with phthalimide anion.",
    },
    {
      text: "In the Hoffmann bromamide degradation reaction, propanamide (CH3CH2CONH2) treated with Br2 and aqueous/ethanolic NaOH yields:",
      options: [
        "Propan-1-amine",
        "Ethanamine (CH3CH2NH2)",
        "N-Methylacetamide",
        "Propanoic acid",
      ],
      correct: "B",
      topic: "Gabriel & Hoffmann Bromamide",
      explanation:
        "Hoffmann bromamide degradation produces a primary amine with ONE carbon atom less than the parent amide (migration of alkyl group from carbonyl carbon to nitrogen).",
    },
    {
      text: "Why is ammonolysis of alkyl halides (R–X + NH3) generally not a clean laboratory method for preparing pure primary amines?",
      options: [
        "The reaction does not occur",
        "It gives a mixture of 1°, 2°, 3° amines and quaternary ammonium salt",
        "Alkyl halides hydrolyse to alcohols",
        "Ammonia is too weak a base",
      ],
      correct: "B",
      topic: "Preparation of Amines",
      explanation:
        "The primary amine formed acts as a nucleophile and reacts further with R–X to yield 2°, 3° amines, and R4N+X– (though excess NH3 favours 1° amine).",
    },
    {
      text: "What is the correct decreasing order of boiling points for isomeric amines of comparable molar mass?",
      options: [
        "Tertiary > Secondary > Primary",
        "Primary > Secondary > Tertiary",
        "Secondary > Primary > Tertiary",
        "All have identical boiling points",
      ],
      correct: "B",
      topic: "Boiling Points & Solubility",
      explanation:
        "Primary amines have two N–H bonds (extensive intermolecular H-bonding), secondary have one N–H bond, and tertiary amines have no N–H bond (no intermolecular H-bonding). Hence b.p. order is 1° > 2° > 3°.",
    },
    {
      text: "Why do alcohols have higher boiling points than primary amines of comparable molecular mass?",
      options: [
        "Oxygen is more electronegative than nitrogen, forming stronger intermolecular O–H···O hydrogen bonds than N–H···N",
        "Amines have no hydrogen bonding",
        "Alcohols have higher molecular weight",
        "Amines are planar",
      ],
      correct: "A",
      topic: "Boiling Points & Solubility",
      explanation:
        "Higher electronegativity of O (3.5) vs N (3.0) makes O–H bonds more polar and H-bonds in alcohols stronger than in amines.",
    },
    {
      text: "In the GAS PHASE, what is the correct decreasing order of basicity among methyl-substituted amines and ammonia?",
      options: [
        "(CH3)2NH > CH3NH2 > (CH3)3N > NH3",
        "(CH3)3N > (CH3)2NH > CH3NH2 > NH3",
        "NH3 > CH3NH2 > (CH3)2NH > (CH3)3N",
        "(CH3)2NH > (CH3)3N > CH3NH2 > NH3",
      ],
      correct: "B",
      topic: "Basic Character of Amines",
      explanation:
        "In the gas phase (no solvation), only the +I inductive effect operates: more alkyl groups stabilise the ammonium cation more, so 3° > 2° > 1° > NH3.",
    },
    {
      text: "In AQUEOUS solution, the decreasing order of basic strength for ethyl-substituted amines is:",
      options: [
        "(C2H5)3N > (C2H5)2NH > C2H5NH2 > NH3",
        "(C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3",
        "(C2H5)2NH > C2H5NH2 > (C2H5)3N > NH3",
        "C2H5NH2 > (C2H5)2NH > (C2H5)3N > NH3",
      ],
      correct: "B",
      topic: "Basic Character of Amines",
      explanation:
        "For ethylamines in water, the interplay of +I effect, solvation (hydration) of the conjugate acid, and steric hindrance gives (C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3.",
    },
    {
      text: "In AQUEOUS solution, the decreasing order of basic strength for methyl-substituted amines is:",
      options: [
        "(CH3)2NH > CH3NH2 > (CH3)3N > NH3",
        "(CH3)3N > (CH3)2NH > CH3NH2 > NH3",
        "(CH3)2NH > (CH3)3N > CH3NH2 > NH3",
        "CH3NH2 > (CH3)2NH > (CH3)3N > NH3",
      ],
      correct: "A",
      topic: "Basic Character of Amines",
      explanation:
        "Because methyl is small, hydration stabilises CH3NH3+ strongly, so in aqueous solution the order for methylamines is (CH3)2NH > CH3NH2 > (CH3)3N > NH3.",
    },
    {
      text: "Why is aniline (C6H5NH2, pKb = 9.38) a much weaker base than ammonia (pKb = 4.75) and aliphatic amines?",
      options: [
        "The lone pair on nitrogen in aniline is delocalised into the benzene ring by resonance, making it less available for protonation",
        "Aniline has a +I phenyl group",
        "Anilinium ion has more resonance structures than aniline",
        "Aniline is insoluble in acid",
      ],
      correct: "A",
      topic: "Basic Character of Amines",
      explanation:
        "Aniline has 5 resonance structures delocalising the N lone pair into the ring, whereas anilinium ion (C6H5NH3+) has only 2 Kekulé structures and loses resonance stabilisation.",
    },
    {
      text: "Which of the following is the STRONGEST base?",
      options: [
        "Aniline (C6H5NH2)",
        "p-Nitroaniline",
        "p-Toluidine (p-CH3C6H4NH2)",
        "Diphenylamine ((C6H5)2NH)",
      ],
      correct: "C",
      topic: "Basic Character of Amines",
      explanation:
        "Electron-donating –CH3 group increases electron density on N (p-toluidine is stronger than aniline), whereas electron-withdrawing –NO2 or a second phenyl ring decreases basicity.",
    },
    {
      text: "Reduction of a nitrile (R–C≡N) with LiAlH4 or H2/Ni yields:",
      options: [
        "A primary amine (R–CH2–NH2)",
        "A secondary amine",
        "An amide",
        "An aldehyde",
      ],
      correct: "A",
      topic: "Preparation of Amines",
      explanation:
        "Complete reduction of nitriles with LiAlH4 or catalytic hydrogenation adds 4H across C≡N to give R–CH2–NH2 (used to ascend the homologous series by one carbon).",
    },
    {
      text: "What is the IUPAC name of CH3–NH–CH(CH3)2?",
      options: [
        "N-Methylpropan-2-amine",
        "Isopropylmethylamine",
        "2-Methylaminopropane",
        "N-Isopropylmethanamine",
      ],
      correct: "A",
      topic: "Structure & Classification",
      explanation:
        "The longest chain attached to N is propane (3 carbons) with N at C-2 and a methyl substituent on N: N-methylpropan-2-amine.",
    },
  ]
);

const u9Topic2 = buildSeedEntry(
  {
    id: "chem12-u9-t2",
    slug: "class-12-chemistry-u9-reactions-hinsberg-eas",
    title: "Amines: Carbylamine, Hinsberg Test & Electrophilic Substitution",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering acylation, carbylamine test, reaction with HNO2, Hinsberg reagent, bromination/nitration/sulphonation of aniline, and zwitterion.",
    topics: [
      "Acylation & Carbylamine Test",
      "Reaction with Nitrous Acid (HNO2)",
      "Hinsberg Test (1°, 2°, 3° Distinction)",
      "Bromination & Nitration of Aniline",
      "Sulphonation & Friedel-Crafts",
    ],
    tags: ["Class 12", "Chemistry", "Unit 9", "Hinsberg", "Carbylamine", "Aniline"],
  },
  [
    {
      text: "The carbylamine test (heating with CHCl3 and ethanolic KOH to produce a foul-smelling isocyanide) is given by:",
      options: [
        "Primary amines (both aliphatic and aromatic) only",
        "Secondary amines only",
        "Tertiary amines only",
        "All classes of amines",
      ],
      correct: "A",
      topic: "Acylation & Carbylamine Test",
      explanation:
        "Only primary amines (R–NH2 and Ar–NH2) react with CHCl3 and ethanolic KOH to form foul-smelling isocyanides (R–NC). Secondary and tertiary amines do not give this test.",
    },
    {
      text: "Why are tertiary amines unable to undergo acylation with acetyl chloride (CH3COCl) or acetic anhydride?",
      options: [
        "They are too basic",
        "They lack a replaceable hydrogen atom attached to nitrogen",
        "They form isocyanides instead",
        "They are insoluble in pyridine",
      ],
      correct: "B",
      topic: "Acylation & Carbylamine Test",
      explanation:
        "Acylation replaces an N–H hydrogen with an acyl group (–COR). Since 3° amines (R3N) have no N–H bond, they do not undergo acylation.",
    },
    {
      text: "What is the role of pyridine during acylation of amines with acid chlorides?",
      options: [
        "Oxidising agent",
        "Base stronger than the amine to remove HCl formed and shift equilibrium forward",
        "Solvent only",
        "Catalyst for diazotisation",
      ],
      correct: "B",
      topic: "Acylation & Carbylamine Test",
      explanation:
        "Pyridine neutralises the HCl byproduct, preventing protonation of the reactant amine and shifting the equilibrium to the right.",
    },
    {
      text: "When an aliphatic primary amine (R–NH2) reacts with nitrous acid (NaNO2 + HCl) at 273–278 K, it forms an unstable diazonium salt that decomposes immediately to yield:",
      options: [
        "A stable diazonium chloride",
        "An alcohol (R–OH) with brisk evolution of N2 gas",
        "A secondary amine",
        "A nitroalkane",
      ],
      correct: "B",
      topic: "Reaction with Nitrous Acid (HNO2)",
      explanation:
        "Aliphatic diazonium salts are unstable even at low temperature and decompose quantitatively to liberate N2 gas and form alcohols (along with minor alkenes/halides).",
    },
    {
      text: "In Hinsberg's test, amines are treated with benzenesulphonyl chloride (C6H5SO2Cl). Which observation corresponds to a PRIMARY amine?",
      options: [
        "Forms a sulphonamide precipitate that is INSOLUBLE in aqueous KOH",
        "Forms a sulphonamide precipitate that is SOLUBLE in aqueous KOH",
        "Does not react with benzenesulphonyl chloride at all",
        "Liberates N2 gas",
      ],
      correct: "B",
      topic: "Hinsberg Test (1°, 2°, 3° Distinction)",
      explanation:
        "A 1° amine forms N-alkylbenzenesulphonamide (C6H5SO2NHR), which still has an acidic N–H proton (due to strongly electron-withdrawing –SO2–) and therefore dissolves in alkali (KOH).",
    },
    {
      text: "In Hinsberg's test, a SECONDARY amine reacts with C6H5SO2Cl to give:",
      options: [
        "A sulphonamide soluble in KOH",
        "N,N-Dialkylbenzenesulphonamide which is INSOLUBLE in KOH",
        "No reaction",
        "An isocyanide",
      ],
      correct: "B",
      topic: "Hinsberg Test (1°, 2°, 3° Distinction)",
      explanation:
        "Secondary amines form C6H5SO2NR2, which has no N–H hydrogen, so it is not acidic and remains insoluble in aqueous alkali.",
    },
    {
      text: "Treating aniline with bromine water (Br2/H2O) at room temperature gives a white precipitate of:",
      options: [
        "4-Bromoaniline",
        "2-Bromoaniline",
        "2,4,6-Tribromoaniline",
        "3-Bromoaniline",
      ],
      correct: "C",
      topic: "Bromination & Nitration of Aniline",
      explanation:
        "The –NH2 group is strongly activating; bromination in water yields 2,4,6-tribromoaniline immediately.",
    },
    {
      text: "How is aniline converted selectively into 4-bromoaniline (monobromination) instead of 2,4,6-tribromoaniline?",
      options: [
        "By protecting –NH2 via acetylation with acetic anhydride (forming acetanilide), brominating with Br2/CH3COOH, then hydrolysing",
        "By using excess Br2",
        "By heating with conc. H2SO4",
        "By reacting with NaNO2/HCl",
      ],
      correct: "A",
      topic: "Bromination & Nitration of Aniline",
      explanation:
        "Acetylation reduces the activating effect of –NH2 because the N lone pair is delocalised onto the C=O group in acetanilide, allowing clean para-bromination followed by hydrolysis.",
    },
    {
      text: "Direct nitration of aniline with conc. HNO3 and conc. H2SO4 at 288 K gives a significant amount (47%) of m-nitroaniline alongside 51% p-nitroaniline and 2% o-nitroaniline. Why?",
      options: [
        "–NH2 is meta-directing",
        "In strongly acidic medium, aniline is protonated to the anilinium ion (–NH3+), which is meta-directing",
        "Meta position is sterically unhindered",
        "Nitric acid oxidises para-isomer",
      ],
      correct: "B",
      topic: "Bromination & Nitration of Aniline",
      explanation:
        "Under strongly acidic nitration conditions, much of aniline exists as the anilinium ion (C6H5NH3+), which is strongly deactivating and meta-directing.",
    },
    {
      text: "Heating aniline with concentrated H2SO4 at 453–473 K produces sulphanilic acid, which exists predominantly as:",
      options: [
        "An unionised covalent molecule",
        "A dipolar ion (zwitterion: +H3N–C6H4–SO3–)",
        "A diazonium salt",
        "Anilinium chloride",
      ],
      correct: "B",
      topic: "Sulphonation & Friedel-Crafts",
      explanation:
        "Sulphanilic acid (p-aminobenzenesulphonic acid) has both a basic –NH2 group and a strongly acidic –SO3H group, so it undergoes internal proton transfer to exist as a zwitterion.",
    },
    {
      text: "Why does aniline NOT undergo Friedel-Crafts alkylation or acylation?",
      options: [
        "–NH2 is meta-directing",
        "Aniline forms a salt with the Lewis acid AlCl3, giving nitrogen a positive charge that strongly deactivates the ring",
        "Aniline is a solid",
        "AlCl3 oxidises aniline",
      ],
      correct: "B",
      topic: "Sulphonation & Friedel-Crafts",
      explanation:
        "Aniline (a Lewis base) reacts with anhydrous AlCl3 (a Lewis acid) to form a complex/salt where N bears a positive charge, acting as a strong deactivating group.",
    },
    {
      text: "Reaction of aniline with benzoyl chloride in the presence of aqueous NaOH (Schotten-Baumann reaction) yields:",
      options: [
        "Acetanilide",
        "Benzanilide (N-phenylbenzamide)",
        "Benzamide",
        "Diphenylamine",
      ],
      correct: "B",
      topic: "Acylation & Carbylamine Test",
      explanation:
        "Benzoylation of aniline with C6H5COCl produces N-phenylbenzamide (benzanilide).",
    },
    {
      text: "Which reagent is used in modern practice instead of benzenesulphonyl chloride in Hinsberg's test?",
      options: [
        "p-Toluenesulphonyl chloride",
        "Acetyl chloride",
        "Thionyl chloride",
        "Benzoyl chloride",
      ],
      correct: "A",
      topic: "Hinsberg Test (1°, 2°, 3° Distinction)",
      explanation:
        "NCERT notes that benzenesulphonyl chloride has been replaced in modern practice by p-toluenesulphonyl chloride.",
    },
    {
      text: "How does a tertiary amine behave in Hinsberg's test?",
      options: [
        "Forms a KOH-soluble sulphonamide",
        "Forms a KOH-insoluble sulphonamide",
        "Does not react with benzenesulphonyl chloride",
        "Gives a blue colour",
      ],
      correct: "C",
      topic: "Hinsberg Test (1°, 2°, 3° Distinction)",
      explanation:
        "Tertiary amines have no hydrogen on nitrogen, so they do not react with benzenesulphonyl chloride.",
    },
    {
      text: "To obtain pure p-nitroaniline from aniline in good yield without tarry oxidation products or m-nitroaniline, one should:",
      options: [
        "Nitrate aniline directly with fuming HNO3",
        "Acetylate aniline to acetanilide, nitrate with HNO3/H2SO4 at 288 K, then hydrolyse",
        "Heat aniline with NaNO2",
        "Perform sulphonation first",
      ],
      correct: "B",
      topic: "Bromination & Nitration of Aniline",
      explanation:
        "Protecting –NH2 as –NHCOCH3 prevents protonation to –NH3+ and oxidative degradation, giving p-nitroacetanilide as the major product, which hydrolyses cleanly to p-nitroaniline.",
    },
  ]
);

const u9Topic3 = buildSeedEntry(
  {
    id: "chem12-u9-t3",
    slug: "class-12-chemistry-u9-diazonium-salts-azo-coupling",
    title: "Diazonium Salts: Preparation, Reactions & Azo Coupling",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering diazotisation at 273–278 K, Sandmeyer, Gatterman, Balz-Schiemann, H3PO2/ethanol reduction, and azo dye coupling reactions.",
    topics: [
      "Diazotisation & Stability",
      "Sandmeyer & Gatterman Reactions",
      "Replacement by F, I, H, OH & NO2",
      "Azo Coupling Reactions (Dyes)",
      "Synthetic Conversions via Diazonium",
    ],
    tags: ["Class 12", "Chemistry", "Unit 9", "Diazonium Salts", "Azo Dyes", "Topic Test"],
  },
  [
    {
      text: "Benzenediazonium chloride (C6H5N2+Cl–) is prepared by treating aniline with NaNO2 and HCl at:",
      options: [
        "273–278 K (0–5 °C)",
        "298 K (room temperature)",
        "373 K (boiling water)",
        "453 K",
      ],
      correct: "A",
      topic: "Diazotisation & Stability",
      explanation:
        "Diazotisation must be carried out in ice-cold conditions (273–278 K) because benzenediazonium chloride decomposes rapidly at higher temperatures.",
    },
    {
      text: "Why are arenediazonium salts much more stable than alkanediazonium salts at 273–278 K?",
      options: [
        "Resonance dispersal of the positive charge over the benzene ring",
        "Higher molecular weight",
        "Hydrogen bonding with Cl–",
        "Aromatic rings are non-polar",
      ],
      correct: "A",
      topic: "Diazotisation & Stability",
      explanation:
        "Arenediazonium ions are stabilised by resonance interaction between the –N2+ group and the π-electrons of the aromatic ring.",
    },
    {
      text: "Which diazonium salt is water-insoluble and stable enough to be stored at room temperature?",
      options: [
        "Benzenediazonium chloride",
        "Benzenediazonium fluoroborate (C6H5N2+BF4–)",
        "Benzenediazonium hydrogen sulphate",
        "Methanediazonium chloride",
      ],
      correct: "B",
      topic: "Diazotisation & Stability",
      explanation:
        "Benzenediazonium fluoroborate is water-insoluble and relatively stable at room temperature.",
    },
    {
      text: "In the Gatterman reaction, C6H5N2+Cl– is converted to chlorobenzene or bromobenzene using:",
      options: [
        "Cu2Cl2 / HCl",
        "Copper powder / HCl (or HBr)",
        "CuCN / KCN",
        "KI (aq)",
      ],
      correct: "B",
      topic: "Sandmeyer & Gatterman Reactions",
      explanation:
        "Sandmeyer uses cuprous salts (Cu2Cl2/HCl, Cu2Br2/HBr, CuCN/KCN), whereas Gatterman uses copper powder + HCl/HBr (Sandmeyer gives better yields).",
    },
    {
      text: "How is fluorobenzene prepared from benzenediazonium chloride (Balz-Schiemann reaction)?",
      options: [
        "Warming with aqueous KF",
        "Treating with HBF4 to precipitate C6H5N2+BF4–, followed by heating",
        "Reacting with F2 gas",
        "Reacting with Cu2F2 / HF",
      ],
      correct: "B",
      topic: "Replacement by F, I, H, OH & NO2",
      explanation:
        "C6H5N2+Cl– + HBF4 -> C6H5N2+BF4–, which on heating decomposes cleanly to fluorobenzene (C6H5F), BF3, and N2.",
    },
    {
      text: "Which two reducing agents replace the –N2+Cl– group with –H (converting benzenediazonium chloride to benzene)?",
      options: [
        "LiAlH4 or NaBH4",
        "Hypophosphorous acid (H3PO2) + H2O, or ethanol (CH3CH2OH)",
        "Zn-Hg / HCl",
        "Fe / HCl",
      ],
      correct: "B",
      topic: "Replacement by F, I, H, OH & NO2",
      explanation:
        "Mild reducing agents H3PO2 (which gets oxidised to H3PO3) or ethanol (which gets oxidised to ethanal) reduce C6H5N2+Cl– to benzene.",
    },
    {
      text: "How is nitrobenzene prepared from benzenediazonium fluoroborate?",
      options: [
        "Heating with aqueous NaNO2 in the presence of copper",
        "Heating with conc. HNO3",
        "Reacting with AgNO2",
        "Boiling with water",
      ],
      correct: "A",
      topic: "Replacement by F, I, H, OH & NO2",
      explanation:
        "Treating C6H5N2+BF4– with aqueous NaNO2 in the presence of copper replaces the diazonium group with –NO2.",
    },
    {
      text: "Warming an aqueous solution of benzenediazonium chloride to 283 K yields:",
      options: ["Chlorobenzene", "Phenol", "Benzene", "Aniline"],
      correct: "B",
      topic: "Replacement by F, I, H, OH & NO2",
      explanation:
        "Hydrolysis of C6H5N2+Cl– on warming with water gives phenol + N2 + HCl.",
    },
    {
      text: "Coupling of benzenediazonium chloride with phenol in weakly alkaline medium (pH 9–10) yields:",
      options: [
        "p-Hydroxyazobenzene (orange dye)",
        "p-Aminoazobenzene (yellow dye)",
        "Diphenyl ether",
        "Azoxybenzene",
      ],
      correct: "A",
      topic: "Azo Coupling Reactions (Dyes)",
      explanation:
        "C6H5N2+Cl– couples with phenol in mildly basic medium (generating phenoxide ion) at the para position to give p-hydroxyazobenzene, an orange dye.",
    },
    {
      text: "Coupling of benzenediazonium chloride with aniline in weakly acidic medium (pH 4–5) yields:",
      options: [
        "p-Hydroxyazobenzene (orange dye)",
        "p-Aminoazobenzene (yellow dye)",
        "Aniline hydrochloride",
        "Phenylhydrazine",
      ],
      correct: "B",
      topic: "Azo Coupling Reactions (Dyes)",
      explanation:
        "With aniline in mildly acidic medium, electrophilic coupling occurs at the para position to give p-aminoazobenzene, a yellow dye.",
    },
    {
      text: "In azo coupling reactions, the benzenediazonium ion (Ar–N2+) acts as:",
      options: [
        "A nucleophile",
        "A weak electrophile attacking electron-rich aromatic rings (like phenols/anilines)",
        "A reducing agent",
        "A free radical",
      ],
      correct: "B",
      topic: "Azo Coupling Reactions (Dyes)",
      explanation:
        "Diazonium ion is a weak electrophile that undergoes electrophilic aromatic substitution on strongly activated rings such as phenols and aromatic amines.",
    },
    {
      text: "To convert aniline into benzoic acid, the best sequence via diazonium salt is:",
      options: [
        "Diazotisation -> CuCN/KCN -> complete hydrolysis (H3O+)",
        "Diazotisation -> H3PO2 -> CH3Cl/AlCl3",
        "Diazotisation -> H2O -> CO2",
        "Diazotisation -> KI -> Mg/CO2",
      ],
      correct: "A",
      topic: "Synthetic Conversions via Diazonium",
      explanation:
        "Aniline -> C6H5N2+Cl– -> (CuCN/KCN) C6H5CN (benzonitrile) -> (H3O+) C6H5COOH (benzoic acid).",
    },
    {
      text: "Why are diazonium salts useful for introducing groups like –F, –I, –CN, and –OH onto an aromatic ring?",
      options: [
        "Direct fluorination, iodination, cyanation, or hydroxylation of benzene is difficult or impractical",
        "Diazonium salts are explosive",
        "They only react with alkanes",
        "They increase the carbon chain by 6 carbons",
      ],
      correct: "A",
      topic: "Synthetic Conversions via Diazonium",
      explanation:
        "Groups such as –F, –Cl, –Br, –I, –CN, –OH, and –NO2 cannot be easily introduced by direct substitution on benzene, but are readily installed via diazonium salts.",
    },
    {
      text: "To prepare 1,3,5-tribromobenzene from aniline, the correct sequence is:",
      options: [
        "Aniline + Br2/H2O -> 2,4,6-tribromoaniline -> diazotisation (NaNO2/HCl) -> H3PO2",
        "Aniline -> diazotisation -> Br2/H2O",
        "Aniline + CH3COCl -> Br2 -> H3PO2",
        "Aniline + H3PO2 -> Br2",
      ],
      correct: "A",
      topic: "Synthetic Conversions via Diazonium",
      explanation:
        "Brominating aniline gives 2,4,6-tribromoaniline; diazotising the –NH2 group and reducing it off with H3PO2 leaves 1,3,5-tribromobenzene.",
    },
    {
      text: "Reaction of benzenediazonium chloride with CuCN / KCN gives:",
      options: ["Chlorobenzene", "Benzonitrile (C6H5CN)", "Phenyl isocyanide", "Aniline"],
      correct: "B",
      topic: "Sandmeyer & Gatterman Reactions",
      explanation:
        "Treating C6H5N2+Cl– with CuCN/KCN is a Sandmeyer reaction that yields benzonitrile (C6H5CN).",
    },
  ]
);

const u9Chapter = buildSeedEntry(
  {
    id: "chem12-u9-ch",
    slug: "class-12-chemistry-u9-complete-chapter-test",
    title: "Unit 9 Complete Chapter Test: Amines",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Unit 9 chapter test covering amine classification, preparation, basicity in gas/aqueous phases, distinguishing tests, EAS, and diazonium salts.",
    topics: [
      "Structure & Nomenclature",
      "Preparation Methods",
      "Basicity Trends",
      "Reactions & Distinguishing Tests",
      "Diazonium Salts",
    ],
    tags: ["Class 12", "Chemistry", "Unit 9", "Chapter Test", "Amines"],
  },
  [
    {
      text: "Which of the following is a tertiary amine?",
      options: [
        "Ethanamine",
        "N-Ethylethanamine",
        "N,N-Dimethylaniline",
        "Propan-2-amine",
      ],
      correct: "C",
      topic: "Structure & Nomenclature",
      explanation:
        "In N,N-dimethylaniline (C6H5N(CH3)2), nitrogen is bonded to three carbons (one phenyl, two methyl), making it a 3° amine.",
    },
    {
      text: "Reduction of ethanamide (CH3CONH2) with LiAlH4 followed by water gives:",
      options: ["Methanamine", "Ethanamine", "Propanamine", "Ethanol"],
      correct: "B",
      topic: "Preparation Methods",
      explanation:
        "LiAlH4 reduces the C=O of an amide to CH2 without losing carbon: CH3CONH2 -> CH3CH2NH2 (ethanamine). Compare with Hoffmann bromamide which gives methanamine.",
    },
    {
      text: "Which method converts propanamide into ethanamine (step-down by one carbon)?",
      options: [
        "Gabriel phthalimide synthesis",
        "Hoffmann bromamide degradation (Br2 + NaOH)",
        "LiAlH4 reduction",
        "Rosenmund reduction",
      ],
      correct: "B",
      topic: "Preparation Methods",
      explanation:
        "Hoffmann bromamide degradation removes the carbonyl carbon as carbonate, yielding a 1° amine with one fewer carbon.",
    },
    {
      text: "Which amine CANNOT be prepared by Gabriel phthalimide synthesis?",
      options: [
        "Ethanamine",
        "Benzylamine",
        "Aniline",
        "Propan-1-amine",
      ],
      correct: "C",
      topic: "Preparation Methods",
      explanation:
        "Aniline cannot be prepared by Gabriel phthalimide synthesis because aryl halides do not undergo SN2 nucleophilic substitution with potassium phthalimide.",
    },
    {
      text: "Why are lower aliphatic amines soluble in water?",
      options: [
        "They are ionic",
        "They form hydrogen bonds with water molecules",
        "They have high molar mass",
        "They are non-polar",
      ],
      correct: "B",
      topic: "Structure & Nomenclature",
      explanation:
        "Lower aliphatic amines form H-bonds with water; solubility decreases as the hydrophobic alkyl part grows.",
    },
    {
      text: "Which of the following has the lowest pKb value (strongest base) in aqueous solution?",
      options: ["NH3", "C2H5NH2", "(C2H5)2NH", "C6H5NH2"],
      correct: "C",
      topic: "Basicity Trends",
      explanation:
        "Among these in aqueous solution, diethylamine ((C2H5)2NH, pKb = 3.00) is the strongest base (lowest pKb).",
    },
    {
      text: "Arrange in increasing order of pKb (decreasing order of basicity): Aniline, p-Nitroaniline, p-Toluidine.",
      options: [
        "p-Toluidine < Aniline < p-Nitroaniline",
        "p-Nitroaniline < Aniline < p-Toluidine",
        "Aniline < p-Toluidine < p-Nitroaniline",
        "p-Toluidine < p-Nitroaniline < Aniline",
      ],
      correct: "A",
      topic: "Basicity Trends",
      explanation:
        "Stronger base = lower pKb. p-Toluidine (p-CH3, +I/+H) is strongest (lowest pKb), followed by aniline, and p-nitroaniline (–NO2, –I/–R) is weakest (highest pKb).",
    },
    {
      text: "Why is benzylamine (C6H5CH2NH2) much more basic than aniline (C6H5NH2)?",
      options: [
        "In benzylamine, the –NH2 group is separated from the benzene ring by a –CH2– group, so the N lone pair is NOT delocalised by resonance",
        "Benzylamine has resonance stabilisation of N lone pair",
        "Aniline has +I effect",
        "Benzylamine is aromatic on nitrogen",
      ],
      correct: "A",
      topic: "Basicity Trends",
      explanation:
        "The sp3 –CH2– spacer prevents conjugation between the nitrogen lone pair and the aromatic ring, making benzylamine comparable in basicity to aliphatic amines.",
    },
    {
      text: "Which test distinguishes between ethylamine (CH3CH2NH2) and dimethylamine ((CH3)2NH)?",
      options: [
        "Both carbylamine test and Hinsberg test",
        "Litmus test only",
        "Tollens' test",
        "2,4-DNP test",
      ],
      correct: "A",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "Ethylamine (1°) gives a positive carbylamine test and a KOH-soluble Hinsberg sulphonamide; dimethylamine (2°) gives negative carbylamine and a KOH-insoluble Hinsberg sulphonamide.",
    },
    {
      text: "Which pair of compounds can be distinguished by the azo dye test (NaNO2/HCl at 273–278 K followed by β-naphthol in NaOH)?",
      options: [
        "Aniline and Methylamine (or N-Methylaniline)",
        "Ethylamine and Propylamine",
        "Dimethylamine and Trimethylamine",
        "Phenol and Ethanol",
      ],
      correct: "A",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "Aniline (1° aromatic amine) forms a diazonium salt that couples with alkaline β-naphthol to produce a brilliant orange-red azo dye; aliphatic amines and 2°/3° amines do not.",
    },
    {
      text: "Reaction of N-methylaniline with nitrous acid (NaNO2 + HCl) gives:",
      options: [
        "A diazonium salt",
        "N-Nitroso-N-methylaniline (yellow oily liquid)",
        "p-Cresol",
        "N2 gas briskly",
      ],
      correct: "B",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "Secondary amines react with HNO2 to form yellow oily N-nitrosoamines (R2N–N=O).",
    },
    {
      text: "Acetylation of aniline with acetic anhydride in pyridine gives:",
      options: ["Acetanilide", "Benzamide", "4-Aminoacetophenone", "Acetonitrile"],
      correct: "A",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "C6H5NH2 + (CH3CO)2O -> C6H5NHCOCH3 (acetanilide / N-phenylethanamide) + CH3COOH.",
    },
    {
      text: "In the nitration of aniline, why is a large amount (47%) of m-nitroaniline formed?",
      options: [
        "–NH2 is meta-directing",
        "Protonation of aniline in acid forms –NH3+, which is meta-directing",
        "Para position is blocked",
        "Meta-isomer is more volatile",
      ],
      correct: "B",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "In strong acid, aniline is protonated to the anilinium ion (–NH3+), which is strongly deactivating and meta-directing.",
    },
    {
      text: "Sulphanilic acid exists as a zwitterion and is therefore:",
      options: [
        "A low-melting volatile liquid",
        "A high-melting solid soluble in water/alkali, insoluble in common organic solvents",
        "Soluble in ether",
        "A gas at room temperature",
      ],
      correct: "B",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "Because it exists as a dipolar zwitterion (+H3N–C6H4–SO3–), sulphanilic acid has strong electrostatic lattice forces and a high melting point.",
    },
    {
      text: "Which product is formed when benzenediazonium chloride reacts with Cu2Br2 / HBr?",
      options: ["Bromobenzene", "1,4-Dibromobenzene", "Benzene", "Aniline"],
      correct: "A",
      topic: "Diazonium Salts",
      explanation:
        "Sandmeyer reaction with Cu2Br2/HBr converts C6H5N2+Cl– into bromobenzene.",
    },
    {
      text: "Treating benzenediazonium chloride with ethanol (CH3CH2OH) yields:",
      options: [
        "Phenetole (ethoxybenzene)",
        "Benzene + ethanal + N2 + HCl",
        "Phenol",
        "Chlorobenzene",
      ],
      correct: "B",
      topic: "Diazonium Salts",
      explanation:
        "Ethanol reduces benzenediazonium chloride to benzene while itself being oxidised to ethanal.",
    },
    {
      text: "Which compound is formed when benzenediazonium chloride couples with phenol in mildly basic medium?",
      options: [
        "p-Hydroxyazobenzene (orange dye)",
        "p-Aminoazobenzene (yellow dye)",
        "Phenyl benzoate",
        "Salicylic acid",
      ],
      correct: "A",
      topic: "Diazonium Salts",
      explanation:
        "Coupling with phenol at pH 9–10 yields p-hydroxyazobenzene, an orange azo dye.",
    },
    {
      text: "Which reagent converts nitrobenzene into aniline in the laboratory?",
      options: ["Sn / HCl or Fe / HCl", "KMnO4", "NaNO2 / HCl", "Br2 / H2O"],
      correct: "A",
      topic: "Preparation Methods",
      explanation:
        "Nitro compounds are reduced to amines by H2/Pd or active metals with acid (Sn/HCl or Fe/HCl).",
    },
    {
      text: "Aniline on reaction with Br2 in CS2 at low temperature? Wait: why does aniline give 2,4,6-tribromoaniline with Br2/H2O?",
      options: [
        "–NH2 is strongly activating so all ortho and para positions are brominated instantaneously",
        "–NH2 is meta-directing",
        "Water acts as a catalyst for meta-substitution",
        "Br2/H2O is a reducing agent",
      ],
      correct: "A",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "The –NH2 group strongly activates the benzene ring at both ortho and para positions, leading to rapid trisubstitution.",
    },
    {
      text: "Which of the following gives a foul-smelling isocyanide on warming with CHCl3 and alcoholic KOH?",
      options: [
        "N-Methylaniline",
        "Triethylamine",
        "Aniline",
        "Diethylamine",
      ],
      correct: "C",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "Only primary amines (like aniline) give the carbylamine (isocyanide) test.",
    },
    {
      text: "Order of basicity in aqueous solution for NH3, CH3NH2, (CH3)2NH, (CH3)3N is:",
      options: [
        "(CH3)2NH > CH3NH2 > (CH3)3N > NH3",
        "(CH3)3N > (CH3)2NH > CH3NH2 > NH3",
        "CH3NH2 > (CH3)2NH > (CH3)3N > NH3",
        "NH3 > CH3NH2 > (CH3)2NH > (CH3)3N",
      ],
      correct: "A",
      topic: "Basicity Trends",
      explanation:
        "In aqueous solution, methylamines follow 2° > 1° > 3° > NH3.",
    },
    {
      text: "To convert benzoic acid into aniline, the best sequence is:",
      options: [
        "SOCl2 -> NH3 -> Br2/KOH (Hoffmann bromamide)",
        "LiAlH4 -> NH3",
        "NaOH/CaO -> HNO3",
        "PCl5 -> KCN",
      ],
      correct: "A",
      topic: "Preparation Methods",
      explanation:
        "Benzoic acid -> benzoyl chloride -> benzamide -> (Br2 + KOH) aniline (Hoffmann bromamide).",
    },
    {
      text: "Which amine reacts with C6H5SO2Cl to give a solid insoluble in KOH?",
      options: [
        "Propan-1-amine",
        "Aniline",
        "N-Methylpropan-1-amine",
        "Triethylamine",
      ],
      correct: "C",
      topic: "Reactions & Distinguishing Tests",
      explanation:
        "N-Methylpropan-1-amine is a secondary amine; it reacts with benzenesulphonyl chloride to give a sulphonamide with no acidic N–H, so it is insoluble in KOH.",
    },
    {
      text: "How is benzonitrile prepared from aniline?",
      options: [
        "Aniline + KCN",
        "Diazotisation (NaNO2/HCl, 273–278 K) followed by CuCN/KCN",
        "Aniline + HCN",
        "Aniline + CHCl3/KOH",
      ],
      correct: "B",
      topic: "Diazonium Salts",
      explanation:
        "Diazotisation of aniline followed by Sandmeyer reaction with CuCN/KCN gives benzonitrile.",
    },
    {
      text: "Why is it necessary to maintain the temperature at 273–278 K during diazotisation of aniline?",
      options: [
        "Above 278 K, benzenediazonium chloride reacts with water to form phenol and N2 gas",
        "Below 273 K, aniline freezes",
        "To prevent formation of nitrobenzene",
        "To precipitate NaCl",
      ],
      correct: "A",
      topic: "Diazonium Salts",
      explanation:
        "At higher temperatures, benzenediazonium chloride hydrolyses readily with water to form phenol and nitrogen gas.",
    },
  ]
);

export const UNIT9_TESTS: SeedTestEntry[] = [u9Topic1, u9Topic2, u9Topic3, u9Chapter];
