import { buildSeedEntry, type SeedTestEntry } from "./types";

const u10Topic1 = buildSeedEntry(
  {
    id: "chem12-u10-t1",
    slug: "class-12-chemistry-u10-carbohydrates",
    title: "Biomolecules: Carbohydrates (Glucose, Disaccharides & Polysaccharides)",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering reducing vs non-reducing sugars, glucose structure proofs, α/β anomers, invert sugar, sucrose/maltose/lactose, and starch/cellulose/glycogen.",
    topics: [
      "Classification & Reducing Sugars",
      "Glucose Structure & Cyclic Anomers",
      "Fructose & Monosaccharides",
      "Disaccharides & Invert Sugar",
      "Polysaccharides (Starch, Cellulose, Glycogen)",
    ],
    tags: ["Class 12", "Chemistry", "Unit 10", "Carbohydrates", "Biomolecules", "Topic Test"],
  },
  [
    {
      text: "Which of the following is a NON-REDUCING sugar (does not reduce Fehling's solution or Tollens' reagent)?",
      options: ["Glucose", "Maltose", "Lactose", "Sucrose"],
      correct: "D",
      topic: "Classification & Reducing Sugars",
      explanation:
        "In sucrose, the reducing groups (C1 of α-D-glucose and C2 of β-D-fructose) are involved in the glycosidic bond, so there is no free hemiacetal/hemiketal group. Hence sucrose is non-reducing.",
    },
    {
      text: "On prolonged heating with HI, glucose yields n-hexane. What does this reaction prove about the structure of glucose?",
      options: [
        "Presence of an aldehyde group",
        "All six carbon atoms are linked in a straight chain",
        "Presence of five –OH groups",
        "Cyclic pyranose ring",
      ],
      correct: "B",
      topic: "Glucose Structure & Cyclic Anomers",
      explanation:
        "Reduction of glucose with HI gives n-hexane, proving that all 6 carbons are arranged in an unbranched straight chain.",
    },
    {
      text: "Reaction of glucose with mild oxidising agent bromine water (Br2/H2O) gives gluconic acid. This proves that:",
      options: [
        "Glucose has a ketone group",
        "The carbonyl group in glucose is present as an aldehydic (–CHO) group",
        "Glucose has a primary alcoholic group",
        "Glucose is a disaccharide",
      ],
      correct: "B",
      topic: "Glucose Structure & Cyclic Anomers",
      explanation:
        "Bromine water oxidises only an aldehyde (–CHO) to –COOH (gluconic acid), not a ketone or primary alcohol.",
    },
    {
      text: "Oxidation of glucose (or gluconic acid) with concentrated HNO3 yields saccharic acid (a dicarboxylic acid). This indicates the presence of:",
      options: [
        "A secondary alcohol",
        "A primary alcoholic (–OH) group at C-6 in addition to –CHO",
        "Five –OH groups",
        "A glycosidic linkage",
      ],
      correct: "B",
      topic: "Glucose Structure & Cyclic Anomers",
      explanation:
        "HNO3 oxidises both the –CHO at C-1 and the primary –CH2OH at C-6 to –COOH groups, forming saccharic acid.",
    },
    {
      text: "Why does glucose pentaacetate NOT react with hydroxylamine (NH2OH) to form an oxime?",
      options: [
        "It decomposes in water",
        "It indicates the absence of a free –CHO group, supporting the cyclic hemiacetal structure of glucose",
        "Acetic anhydride oxidises –CHO",
        "NH2OH is too weak",
      ],
      correct: "B",
      topic: "Glucose Structure & Cyclic Anomers",
      explanation:
        "In the cyclic hemiacetal form, C-1 –OH is acetylated in glucose pentaacetate, locking the ring so it cannot open to form a free –CHO group.",
    },
    {
      text: "α-D-(+)-Glucose and β-D-(+)-Glucose differ only in the configuration of the hydroxyl group at C-1. Such stereoisomers are called:",
      options: ["Enantiomers", "Anomers", "Racemates", "Structural isomers"],
      correct: "B",
      topic: "Glucose Structure & Cyclic Anomers",
      explanation:
        "Cyclic monosaccharides differing in configuration only at the anomeric carbon (C-1 in aldoses) are called anomers.",
    },
    {
      text: "In the symbol 'D-(+)-Glucose', what do 'D' and '(+)' represent respectively?",
      options: [
        "D = dextrorotatory; (+) = configuration relative to glyceraldehyde",
        "D = relative configuration (–OH on right at lowest asymmetric carbon, like D-glyceraldehyde); (+) = dextrorotatory",
        "D = double bond; (+) = positive charge",
        "Both mean dextrorotatory",
      ],
      correct: "B",
      topic: "Glucose Structure & Cyclic Anomers",
      explanation:
        "D/L denotes relative configuration compared to (+)-glyceraldehyde, whereas (+)/(–) indicates the actual sign of optical rotation (dextro/laevo). Note: D-(–)-fructose is laevorotatory!",
    },
    {
      text: "Fructose is a ketohexose that exists predominantly in the cyclic form as a five-membered ring called:",
      options: [
        "Pyranose",
        "Furanose (D-(–)-fructofuranose)",
        "Glucopyranose",
        "Amylose",
      ],
      correct: "B",
      topic: "Fructose & Monosaccharides",
      explanation:
        "Fructose forms a five-membered cyclic hemiketal ring analogous to furan (α- and β-D-(–)-fructofuranose).",
    },
    {
      text: "Why is hydrolysed sucrose called 'invert sugar'?",
      options: [
        "Its molecular formula inverts",
        "Sucrose is dextrorotatory (+66.5°), but after hydrolysis it yields an equimolar mixture of D-(+)-glucose (+52.5°) and D-(–)-fructose (–92.4°), making the mixture laevorotatory",
        "It changes from reducing to non-reducing",
        "It forms an enantiomer",
      ],
      correct: "B",
      topic: "Disaccharides & Invert Sugar",
      explanation:
        "Because the laevorotation of fructose (–92.4°) exceeds the dextrorotation of glucose (+52.5°), hydrolysis inverts the sign of optical rotation from (+) to (–).",
    },
    {
      text: "Maltose is composed of two units of:",
      options: [
        "α-D-Glucose linked by C1–C4 glycosidic linkage",
        "β-D-Glucose linked by C1–C4 linkage",
        "α-D-Glucose and β-D-Fructose",
        "β-D-Galactose and β-D-Glucose",
      ],
      correct: "A",
      topic: "Disaccharides & Invert Sugar",
      explanation:
        "Maltose consists of two α-D-glucose units where C-1 of one is linked to C-4 of the other; C-1 of the second glucose has a free aldehyde potential, making maltose a reducing sugar.",
    },
    {
      text: "Lactose (milk sugar) is a disaccharide composed of:",
      options: [
        "Two α-D-glucose units",
        "β-D-Galactose and β-D-glucose (C1–C4 linkage)",
        "α-D-Glucose and β-D-fructose",
        "Two β-D-fructose units",
      ],
      correct: "B",
      topic: "Disaccharides & Invert Sugar",
      explanation:
        "Lactose consists of β-D-galactose and β-D-glucose linked between C-1 of galactose and C-4 of glucose (reducing sugar).",
    },
    {
      text: "Starch consists of two components: amylose and amylopectin. Which statement correctly compares them?",
      options: [
        "Amylose (15–20%) is water-soluble, unbranched C1–C4 α-D-glucose chain; Amylopectin (80–85%) is water-insoluble, branched with C1–C4 and C1–C6 linkages",
        "Amylose is branched and amylopectin is linear",
        "Both are made of β-D-glucose",
        "Amylose is 80–85% of starch",
      ],
      correct: "A",
      topic: "Polysaccharides (Starch, Cellulose, Glycogen)",
      explanation:
        "Amylose is a linear polymer of α-D-(+)-glucose (200–1000 units, C1–C4) soluble in water; amylopectin is branched at C1–C6 (80–85% of starch) and insoluble in water.",
    },
    {
      text: "Cellulose is a straight-chain polysaccharide composed exclusively of:",
      options: [
        "α-D-Glucose units (C1–C4)",
        "β-D-Glucose units joined by C1–C4 glycosidic linkages",
        "α-D-Fructose units",
        "β-D-Galactose units",
      ],
      correct: "B",
      topic: "Polysaccharides (Starch, Cellulose, Glycogen)",
      explanation:
        "Cellulose is a linear polymer of β-D-glucose units joined by C1–C4 glycosidic bonds.",
    },
    {
      text: "Which polysaccharide is known as 'animal starch' because its branched structure is similar to amylopectin (though even more highly branched)?",
      options: ["Cellulose", "Glycogen", "Amylose", "Inulin"],
      correct: "B",
      topic: "Polysaccharides (Starch, Cellulose, Glycogen)",
      explanation:
        "Carbohydrates are stored in animal bodies (liver, muscles, brain) as glycogen, whose structure resembles amylopectin but is more highly branched.",
    },
    {
      text: "Which of the following tests proves the presence of five –OH groups in glucose?",
      options: [
        "Reaction with HI",
        "Acetylation with acetic anhydride giving glucose pentaacetate",
        "Reaction with HCN",
        "Reaction with Br2 water",
      ],
      correct: "B",
      topic: "Glucose Structure & Cyclic Anomers",
      explanation:
        "Acetylation of glucose with acetic anhydride produces a pentaacetate derivative, confirming the presence of 5 –OH groups attached to different carbon atoms.",
    },
  ]
);

const u10Topic2 = buildSeedEntry(
  {
    id: "chem12-u10-t2",
    slug: "class-12-chemistry-u10-proteins-amino-acids-enzymes",
    title: "Biomolecules: Amino Acids, Proteins & Enzymes",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering α-amino acids, essential amino acids, zwitterions, peptide bonds, fibrous vs globular proteins, protein structures (1°–4°), denaturation & enzymes.",
    topics: [
      "Amino Acids & Zwitterion",
      "Essential & Optical Properties",
      "Peptide Bond & Fibrous/Globular Proteins",
      "Levels of Protein Structure & Denaturation",
      "Enzymes & Catalysis",
    ],
    tags: ["Class 12", "Chemistry", "Unit 10", "Proteins", "Amino Acids", "Enzymes"],
  },
  [
    {
      text: "Which naturally occurring α-amino acid is optically INACTIVE?",
      options: ["Alanine", "Valine", "Glycine", "Leucine"],
      correct: "C",
      topic: "Essential & Optical Properties",
      explanation:
        "Glycine (H2N–CH2–COOH) has two hydrogens on the α-carbon, so it has no chiral carbon and is optically inactive. All other naturally occurring α-amino acids have L-configuration.",
    },
    {
      text: "In aqueous solution, an amino acid exists as a dipolar ion called a zwitterion (+H3N–CHR–COO–). In this form, it behaves as:",
      options: [
        "Only an acid",
        "Only a base",
        "Amphoteric (reacts with both acids and bases)",
        "A non-electrolyte",
      ],
      correct: "C",
      topic: "Amino Acids & Zwitterion",
      explanation:
        "Because the zwitterion contains both an acidic –NH3+ group and a basic –COO– group, amino acids show amphoteric behaviour.",
    },
    {
      text: "Why do α-amino acids generally have high melting points and are water-soluble crystalline solids?",
      options: [
        "They are covalent gases",
        "They exist as dipolar zwitterions (salts) with strong electrostatic attractions",
        "They have very low molar mass",
        "They form only van der Waals forces",
      ],
      correct: "B",
      topic: "Amino Acids & Zwitterion",
      explanation:
        "Zwitterionic salt-like character gives amino acids high melting points and solubility in water.",
    },
    {
      text: "Which of the following is an ESSENTIAL amino acid (cannot be synthesised by the human body and must be obtained in diet)?",
      options: ["Glycine", "Alanine", "Valine", "Glutamic acid"],
      correct: "C",
      topic: "Essential & Optical Properties",
      explanation:
        "Valine (along with Leucine, Isoleucine, Arginine, Lysine, Threonine, Methionine, Phenylalanine, Tryptophan, Histidine) is an essential amino acid.",
    },
    {
      text: "A peptide linkage (–CO–NH–) formed between two α-amino acid molecules is chemically an:",
      options: ["Ester bond", "Amide bond", "Glycosidic bond", "Phosphodiester bond"],
      correct: "B",
      topic: "Peptide Bond & Fibrous/Globular Proteins",
      explanation:
        "Reaction between –COOH of one amino acid and –NH2 of another eliminates H2O to form an amide bond (–CO–NH–), called a peptide linkage.",
    },
    {
      text: "Which pair of proteins consists of FIBROUS proteins (polypeptide chains running parallel, held by H- and disulphide bonds, insoluble in water)?",
      options: [
        "Insulin and Albumin",
        "Keratin (hair, wool, silk) and Myosin (muscles)",
        "Haemoglobin and Insulin",
        "Albumin and Myosin",
      ],
      correct: "B",
      topic: "Peptide Bond & Fibrous/Globular Proteins",
      explanation:
        "Keratin and myosin are fibrous proteins (water-insoluble); insulin and albumins are globular proteins (water-soluble, spherical).",
    },
    {
      text: "What defines the PRIMARY structure of a protein?",
      options: [
        "Coiling into an α-helix",
        "The specific sequence in which various α-amino acids are linked together in a polypeptide chain",
        "3D folding of the chain",
        "Spatial arrangement of two or more subunits",
      ],
      correct: "B",
      topic: "Levels of Protein Structure & Denaturation",
      explanation:
        "Primary structure is the exact linear sequence of amino acids; changing even a single amino acid can create a different protein (e.g., sickle cell anaemia).",
    },
    {
      text: "The α-helix and β-pleated sheet are two common forms of which level of protein structure?",
      options: [
        "Primary structure",
        "Secondary structure",
        "Tertiary structure",
        "Quaternary structure",
      ],
      correct: "B",
      topic: "Levels of Protein Structure & Denaturation",
      explanation:
        "Secondary structure refers to the local regular folding of the polypeptide backbone (α-helix via intramolecular H-bonding; β-pleated sheet via intermolecular H-bonding).",
    },
    {
      text: "During denaturation of a protein (e.g., coagulation of egg white on boiling or curdling of milk by lactic acid), which structures are destroyed and which remains intact?",
      options: [
        "Primary structure is destroyed; secondary and tertiary remain intact",
        "Secondary and tertiary structures are destroyed, while primary structure remains intact",
        "All structures including peptide bonds are hydrolysed",
        "Only quaternary structure changes",
      ],
      correct: "B",
      topic: "Levels of Protein Structure & Denaturation",
      explanation:
        "Denaturation unfolds the globules and uncoils the helices (destroying 2° and 3° structures and biological activity) without breaking peptide bonds (1° structure stays intact).",
    },
    {
      text: "Which forces stabilise the 2° and 3° structures of proteins?",
      options: [
        "Hydrogen bonds, disulphide linkages, van der Waals, and electrostatic forces of attraction",
        "Peptide bonds only",
        "Glycosidic bonds",
        "Phosphodiester bonds",
      ],
      correct: "A",
      topic: "Levels of Protein Structure & Denaturation",
      explanation:
        "Hydrogen bonds, disulphide (–S–S–) bridges, van der Waals interactions, and ionic (salt-bridge) attractions stabilise 2° and 3° structures.",
    },
    {
      text: "Chemically, almost all enzymes are:",
      options: [
        "Carbohydrates",
        "Globular proteins",
        "Fibrous proteins",
        "Nucleic acids only",
      ],
      correct: "B",
      topic: "Enzymes & Catalysis",
      explanation:
        "Enzymes are biological catalysts that are almost all globular proteins.",
    },
    {
      text: "How do enzymes accelerate biochemical reactions?",
      options: [
        "By increasing the equilibrium constant",
        "By providing an alternative pathway with lower activation energy",
        "By raising body temperature",
        "By shifting ΔG to be more negative",
      ],
      correct: "B",
      topic: "Enzymes & Catalysis",
      explanation:
        "Like all catalysts, enzymes reduce the magnitude of activation energy (e.g., sucrose hydrolysis activation energy drops from 6.22 to 2.15 kJ/mol with sucrase).",
    },
    {
      text: "The enzyme 'maltase' catalyses the hydrolysis of:",
      options: [
        "Sucrose to glucose + fructose",
        "Maltose to two molecules of glucose",
        "Starch to maltose",
        "Lactose to galactose + glucose",
      ],
      correct: "B",
      topic: "Enzymes & Catalysis",
      explanation:
        "Enzymes are highly specific and generally named after the substrate or reaction: maltase hydrolyses maltose to glucose.",
    },
    {
      text: "An α-amino acid with a basic side chain (more –NH2 groups than –COOH groups), such as lysine, is classified as:",
      options: [
        "Acidic amino acid",
        "Basic amino acid",
        "Neutral amino acid",
        "Essential sugar",
      ],
      correct: "B",
      topic: "Amino Acids & Zwitterion",
      explanation:
        "Equal –NH2 and –COOH gives neutral (e.g. glycine); more –COOH gives acidic (e.g. aspartic/glutamic acid); more –NH2 gives basic (e.g. lysine, arginine).",
    },
    {
      text: "How many amino acid residues and peptide bonds are present in a tripeptide?",
      options: [
        "3 amino acids, 3 peptide bonds",
        "3 amino acids, 2 peptide bonds",
        "2 amino acids, 3 peptide bonds",
        "4 amino acids, 3 peptide bonds",
      ],
      correct: "B",
      topic: "Peptide Bond & Fibrous/Globular Proteins",
      explanation:
        "A tripeptide has 3 amino acid units linked by 2 peptide (–CO–NH–) bonds.",
    },
  ]
);

const u10Topic3 = buildSeedEntry(
  {
    id: "chem12-u10-t3",
    slug: "class-12-chemistry-u10-vitamins-nucleic-acids-hormones",
    title: "Biomolecules: Vitamins, Nucleic Acids (DNA/RNA) & Hormones",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering fat- vs water-soluble vitamins and deficiency diseases, DNA vs RNA bases & sugars, nucleosides vs nucleotides, double helix, and hormones.",
    topics: [
      "Vitamins & Deficiency Diseases",
      "Nucleosides, Nucleotides & Phosphodiester Bond",
      "DNA vs RNA Structure & Base Pairing",
      "Types of RNA & DNA Fingerprinting",
      "Hormones & Endocrine Functions",
    ],
    tags: ["Class 12", "Chemistry", "Unit 10", "Vitamins", "Nucleic Acids", "Hormones"],
  },
  [
    {
      text: "Which group of vitamins is FAT-SOLUBLE and stored in the liver and adipose tissues?",
      options: [
        "Vitamins B and C",
        "Vitamins A, D, E, and K",
        "Vitamins B1, B2, B6, and B12",
        "Vitamins C and K only",
      ],
      correct: "B",
      topic: "Vitamins & Deficiency Diseases",
      explanation:
        "Vitamins A, D, E, and K are fat-soluble. Vitamins of B-complex (except B12 which can be stored) and Vitamin C are water-soluble and excreted in urine.",
    },
    {
      text: "Why can Vitamin C (ascorbic acid) NOT be stored in our body and must be supplied regularly in the diet?",
      options: [
        "It is fat-soluble",
        "It is water-soluble and readily excreted in urine",
        "It decomposes at 37 °C",
        "It is toxic in liver",
      ],
      correct: "B",
      topic: "Vitamins & Deficiency Diseases",
      explanation:
        "Water-soluble vitamins like Vitamin C cannot be stored (except B12) and are excreted through urine.",
    },
    {
      text: "Deficiency of Vitamin A causes _____, while deficiency of Vitamin C causes _____.",
      options: [
        "Rickets; Beri-beri",
        "Xerophthalmia / Night blindness; Scurvy (bleeding gums)",
        "Pernicious anaemia; Rickets",
        "Osteomalacia; Convulsions",
      ],
      correct: "B",
      topic: "Vitamins & Deficiency Diseases",
      explanation:
        "According to NCERT Table 10.3: Vitamin A deficiency causes xerophthalmia & night blindness; Vitamin C deficiency causes scurvy.",
    },
    {
      text: "Deficiency of Vitamin B12 causes _____, and deficiency of Vitamin K causes _____.",
      options: [
        "Pernicious anaemia; Increased blood clotting time",
        "Beri-beri; Scurvy",
        "Rickets; Muscular weakness",
        "Cheilosis; Night blindness",
      ],
      correct: "A",
      topic: "Vitamins & Deficiency Diseases",
      explanation:
        "Vitamin B12 deficiency leads to pernicious anaemia (RBC deficiency in haemoglobin); Vitamin K deficiency increases blood clotting time.",
    },
    {
      text: "Which pentose sugar is present in DNA vs RNA?",
      options: [
        "DNA has β-D-ribose; RNA has β-D-2-deoxyribose",
        "DNA has β-D-2-deoxyribose; RNA has β-D-ribose",
        "Both have α-D-glucose",
        "DNA has fructose; RNA has ribose",
      ],
      correct: "B",
      topic: "DNA vs RNA Structure & Base Pairing",
      explanation:
        "DNA contains β-D-2-deoxyribose (lacking oxygen at C-2), while RNA contains β-D-ribose.",
    },
    {
      text: "Which nitrogenous base is found in RNA but NOT in DNA?",
      options: ["Adenine (A)", "Guanine (G)", "Cytosine (C)", "Uracil (U)"],
      correct: "D",
      topic: "DNA vs RNA Structure & Base Pairing",
      explanation:
        "DNA contains A, G, C, and Thymine (T). RNA contains A, G, C, and Uracil (U) instead of thymine.",
    },
    {
      text: "What is the structural difference between a nucleoside and a nucleotide?",
      options: [
        "Nucleoside = Base + Sugar; Nucleotide = Base + Sugar + Phosphate group",
        "Nucleoside = Base + Phosphate; Nucleotide = Base + Sugar",
        "Nucleoside has DNA; Nucleotide has RNA",
        "They are identical",
      ],
      correct: "A",
      topic: "Nucleosides, Nucleotides & Phosphodiester Bond",
      explanation:
        "A nucleoside is formed by attaching a nitrogenous base to C-1' of a pentose sugar. When a phosphate group is linked to the 5'-position of the sugar, it becomes a nucleotide.",
    },
    {
      text: "Nucleotides are joined together in nucleic acids by which linkage?",
      options: [
        "Peptide linkage",
        "Glycosidic linkage",
        "5'–3' Phosphodiester linkage",
        "Hydrogen bond",
      ],
      correct: "C",
      topic: "Nucleosides, Nucleotides & Phosphodiester Bond",
      explanation:
        "Nucleotides polymerise via phosphodiester linkages between the 5'-carbon of one pentose sugar and the 3'-carbon of the next.",
    },
    {
      text: "In the Watson-Crick double-strand helix model of DNA, how do the complementary bases pair via hydrogen bonds?",
      options: [
        "Adenine pairs with Guanine; Cytosine pairs with Thymine",
        "Adenine pairs with Thymine (2 H-bonds); Cytosine pairs with Guanine (3 H-bonds)",
        "Adenine pairs with Cytosine; Guanine pairs with Thymine",
        "Adenine pairs with Uracil",
      ],
      correct: "B",
      topic: "DNA vs RNA Structure & Base Pairing",
      explanation:
        "A=T (2 hydrogen bonds) and C≡G (3 hydrogen bonds) hold the two antiparallel DNA strands together.",
    },
    {
      text: "Which three types of RNA molecules perform different roles during protein synthesis?",
      options: [
        "m-RNA (messenger), r-RNA (ribosomal), and t-RNA (transfer)",
        "α-RNA, β-RNA, and γ-RNA",
        "d-RNA, l-RNA, and r-RNA",
        "DNA, m-RNA, and ATP",
      ],
      correct: "A",
      topic: "Types of RNA & DNA Fingerprinting",
      explanation:
        "RNA molecules are of three types: messenger RNA (m-RNA), ribosomal RNA (r-RNA), and transfer RNA (t-RNA).",
    },
    {
      text: "Why is DNA fingerprinting reliable in forensic science and paternity testing?",
      options: [
        "DNA sequence is identical in all humans",
        "Every individual has a unique sequence of bases on DNA that cannot be altered by any known treatment",
        "DNA is present only in blood cells",
        "DNA changes every year",
      ],
      correct: "B",
      topic: "Types of RNA & DNA Fingerprinting",
      explanation:
        "Every individual's DNA base sequence is unique and identical across all their cells, making DNA fingerprinting definitive for identification and paternity.",
    },
    {
      text: "Which hormone is produced by the pancreas to lower blood glucose levels, and which hormone raises them?",
      options: [
        "Insulin lowers blood glucose; Glucagon raises it",
        "Glucagon lowers blood glucose; Insulin raises it",
        "Thyroxine lowers blood glucose; Adrenaline raises it",
        "Testosterone lowers blood glucose",
      ],
      correct: "A",
      topic: "Hormones & Endocrine Functions",
      explanation:
        "Insulin is released in response to rapid rise in blood glucose to lower it; glucagon tends to increase glucose levels in the blood.",
    },
    {
      text: "Low levels of thyroxine (hypothyroidism) in the body lead to lethargy and obesity; iodised salt is added to diet because:",
      options: [
        "Thyroxine is an iodinated derivative of the amino acid tyrosine",
        "Iodine is needed for insulin",
        "Iodine prevents scurvy",
        "Iodine strengthens bones",
      ],
      correct: "A",
      topic: "Hormones & Endocrine Functions",
      explanation:
        "Thyroxine, produced by the thyroid gland, is an iodinated derivative of amino acid tyrosine; low iodine causes hypothyroidism and enlargement of the thyroid gland.",
    },
    {
      text: "Hypofunction of the adrenal cortex (low glucocorticoids/mineralocorticoids) causes which disease characterised by hypoglycaemia, weakness, and stress susceptibility?",
      options: ["Scurvy", "Addison's disease", "Rickets", "Beri-beri"],
      correct: "B",
      topic: "Hormones & Endocrine Functions",
      explanation:
        "Inadequate functioning of the adrenal cortex results in Addison's disease.",
    },
    {
      text: "Which of the following are examples of STEROID hormones?",
      options: [
        "Insulin and Glucagon",
        "Estrogens (estradiol), Testosterone, and Progesterone",
        "Epinephrine and Norepinephrine",
        "Thyroxine",
      ],
      correct: "B",
      topic: "Hormones & Endocrine Functions",
      explanation:
        "Testosterone, estradiol, and progesterone (along with glucocorticoids/mineralocorticoids) are steroid hormones; insulin/glucagon are polypeptides; epinephrine/thyroxine are amino acid derivatives.",
    },
  ]
);

const u10Chapter = buildSeedEntry(
  {
    id: "chem12-u10-ch",
    slug: "class-12-chemistry-u10-complete-chapter-test",
    title: "Unit 10 Complete Chapter Test: Biomolecules",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Unit 10 chapter test covering carbohydrates, amino acids, proteins, enzymes, vitamins, nucleic acids, and hormones.",
    topics: [
      "Carbohydrates",
      "Proteins & Amino Acids",
      "Enzymes & Vitamins",
      "Nucleic Acids",
      "Hormones",
    ],
    tags: ["Class 12", "Chemistry", "Unit 10", "Chapter Test", "Biomolecules"],
  },
  [
    {
      text: "Which of the following monosaccharides is a ketohexose?",
      options: ["Glucose", "Fructose", "Ribose", "Galactose"],
      correct: "B",
      topic: "Carbohydrates",
      explanation:
        "Fructose contains 6 carbons and a keto (>C=O) functional group, so it is a ketohexose.",
    },
    {
      text: "Reaction of glucose with hydroxylamine (NH2OH) forms an oxime, confirming the presence of:",
      options: [
        "A carbonyl (>C=O) group",
        "Five –OH groups",
        "A primary alcohol",
        "A straight 6-carbon chain",
      ],
      correct: "A",
      topic: "Carbohydrates",
      explanation:
        "Formation of an oxime with NH2OH and a cyanohydrin with HCN confirms the presence of a carbonyl group in glucose.",
    },
    {
      text: "Which disaccharide is non-reducing and yields equimolar D-glucose and D-fructose upon hydrolysis?",
      options: ["Maltose", "Lactose", "Sucrose", "Cellobiose"],
      correct: "C",
      topic: "Carbohydrates",
      explanation:
        "Sucrose is a non-reducing disaccharide made of α-D-glucose (C1) and β-D-fructose (C2).",
    },
    {
      text: "In amylopectin, branching occurs at:",
      options: [
        "C1–C4 glycosidic linkage",
        "C1–C6 glycosidic linkage",
        "C2–C5 glycosidic linkage",
        "C1–C2 glycosidic linkage",
      ],
      correct: "B",
      topic: "Carbohydrates",
      explanation:
        "Amylopectin has linear α-D-glucose chains (C1–C4) with branching occurring through C1–C6 glycosidic linkages.",
    },
    {
      text: "Which polysaccharide forms the cell walls of plants and is the most abundant organic substance in the plant kingdom?",
      options: ["Starch", "Glycogen", "Cellulose", "Amylose"],
      correct: "C",
      topic: "Carbohydrates",
      explanation:
        "Cellulose is the predominant constituent of plant cell walls.",
    },
    {
      text: "Which of the following amino acids is acidic?",
      options: ["Glycine", "Lysine", "Aspartic acid", "Valine"],
      correct: "C",
      topic: "Proteins & Amino Acids",
      explanation:
        "Aspartic acid and glutamic acid contain two –COOH groups and one –NH2 group, making them acidic amino acids.",
    },
    {
      text: "Why is glycine optically inactive while all other natural α-amino acids are optically active?",
      options: [
        "Glycine has no asymmetric (chiral) carbon atom",
        "Glycine is a racemic mixture",
        "Glycine does not form zwitterions",
        "Glycine is a D-amino acid",
      ],
      correct: "A",
      topic: "Proteins & Amino Acids",
      explanation:
        "Glycine's α-carbon is bonded to two identical H atoms, so it is achiral.",
    },
    {
      text: "The secondary structure of a protein refers to:",
      options: [
        "Sequence of amino acids",
        "Regular folding of the polypeptide backbone (α-helix or β-pleated sheet) stabilised by H-bonds",
        "Overall 3D folding",
        "Subunit assembly",
      ],
      correct: "B",
      topic: "Proteins & Amino Acids",
      explanation:
        "Secondary structure describes the shape in which a long polypeptide chain exists locally (α-helix or β-pleated sheet) due to hydrogen bonding between >C=O and –NH– groups.",
    },
    {
      text: "Curdling of milk is an example of:",
      options: [
        "Saponification",
        "Denaturation of proteins",
        "Esterification",
        "Fermentation of cellulose",
      ],
      correct: "B",
      topic: "Proteins & Amino Acids",
      explanation:
        "Lactic acid produced by bacteria lowers the pH, causing denaturation of milk proteins (loss of 2° and 3° structures).",
    },
    {
      text: "Which of the following is a globular protein?",
      options: ["Keratin", "Myosin", "Insulin", "Collagen"],
      correct: "C",
      topic: "Proteins & Amino Acids",
      explanation:
        "Insulin and albumins are globular proteins; keratin and myosin are fibrous proteins.",
    },
    {
      text: "Vitamin B1 (Thiamine) deficiency leads to:",
      options: ["Scurvy", "Beri-beri (loss of appetite, retarded growth)", "Rickets", "Night blindness"],
      correct: "B",
      topic: "Enzymes & Vitamins",
      explanation:
        "Vitamin B1 deficiency causes beri-beri.",
    },
    {
      text: "Deficiency of Vitamin D causes _____ in children and _____ in adults.",
      options: [
        "Rickets; osteomalacia",
        "Scurvy; beri-beri",
        "Cheilosis; convulsions",
        "Night blindness; anaemia",
      ],
      correct: "A",
      topic: "Enzymes & Vitamins",
      explanation:
        "Vitamin D deficiency results in rickets (bone deformities in children) and osteomalacia (soft bones/joint pain in adults).",
    },
    {
      text: "Which vitamin's deficiency leads to increased fragility of RBCs and muscular weakness?",
      options: ["Vitamin A", "Vitamin E", "Vitamin K", "Vitamin B6"],
      correct: "B",
      topic: "Enzymes & Vitamins",
      explanation:
        "NCERT Table 10.3: Vitamin E deficiency causes increased fragility of RBCs and muscular weakness.",
    },
    {
      text: "Which statement about enzymes is INCORRECT?",
      options: [
        "Enzymes are biological catalysts",
        "Enzymes are highly specific for a particular reaction and substrate",
        "Enzymes increase the activation energy of a reaction",
        "Most enzymes are globular proteins",
      ],
      correct: "C",
      topic: "Enzymes & Vitamins",
      explanation:
        "Enzymes LOWER the activation energy of a reaction, thereby increasing the reaction rate.",
    },
    {
      text: "The base present in DNA but absent in RNA is:",
      options: ["Adenine", "Guanine", "Thymine", "Cytosine"],
      correct: "C",
      topic: "Nucleic Acids",
      explanation:
        "Thymine is present in DNA; RNA has uracil in place of thymine.",
    },
    {
      text: "A nucleotide consists of:",
      options: [
        "Pentose sugar + nitrogenous base only",
        "Pentose sugar + nitrogenous base + phosphoric acid",
        "Amino acid + sugar",
        "Fatty acid + glycerol",
      ],
      correct: "B",
      topic: "Nucleic Acids",
      explanation:
        "A nucleotide has three components: a pentose sugar, a heterocyclic nitrogenous base, and a phosphate group.",
    },
    {
      text: "Two nucleic acid strands in a DNA double helix are:",
      options: [
        "Identical to each other",
        "Complementary to each other (A=T, C≡G)",
        "Linked by covalent peptide bonds",
        "Single-stranded",
      ],
      correct: "B",
      topic: "Nucleic Acids",
      explanation:
        "The two strands are complementary because A always pairs with T and C always pairs with G via hydrogen bonds.",
    },
    {
      text: "What are the two main biological functions of nucleic acids?",
      options: [
        "Energy storage and insulation",
        "Replication (transfer of genetic information) and protein synthesis",
        "Oxygen transport and blood clotting",
        "Digestion of cellulose",
      ],
      correct: "B",
      topic: "Nucleic Acids",
      explanation:
        "DNA is the chemical basis of heredity (replication), and both DNA and RNA direct protein synthesis in the cell.",
    },
    {
      text: "Which hormone prepares the uterus for implantation of the fertilised egg?",
      options: ["Testosterone", "Progesterone", "Adrenaline", "Insulin"],
      correct: "B",
      topic: "Hormones",
      explanation:
        "Progesterone is responsible for preparing the uterus for implantation of the fertilised egg.",
    },
    {
      text: "Epinephrine and norepinephrine are hormones secreted by the adrenal medulla that:",
      options: [
        "Mediate responses to external stimuli (fight-or-flight)",
        "Control water excretion by kidneys",
        "Regulate calcium in bones",
        "Digest proteins",
      ],
      correct: "A",
      topic: "Hormones",
      explanation:
        "Epinephrine (adrenaline) and norepinephrine are amino acid derivative hormones that mediate rapid responses to stress/external stimuli.",
    },
    {
      text: "Which type of bond is broken when a dipeptide is hydrolysed into two amino acids?",
      options: [
        "Glycosidic bond",
        "Peptide (amide) bond",
        "Disulphide bond",
        "Hydrogen bond",
      ],
      correct: "B",
      topic: "Proteins & Amino Acids",
      explanation:
        "Hydrolysis of a peptide cleaves the –CO–NH– amide (peptide) bond.",
    },
    {
      text: "In an aqueous solution at its isoelectric point, an amino acid exists predominantly as:",
      options: [
        "Cation (+H3N–CHR–COOH)",
        "Anion (H2N–CHR–COO–)",
        "Zwitterion (+H3N–CHR–COO–)",
        "Neutral unionised molecule (H2N–CHR–COOH)",
      ],
      correct: "C",
      topic: "Proteins & Amino Acids",
      explanation:
        "At neutral pH / isoelectric point, amino acids exist predominantly as dipolar zwitterions.",
    },
    {
      text: "Which of the following is NOT a polymer of α-D-glucose?",
      options: ["Amylose", "Amylopectin", "Glycogen", "Cellulose"],
      correct: "D",
      topic: "Carbohydrates",
      explanation:
        "Amylose, amylopectin, and glycogen are polymers of α-D-glucose, whereas cellulose is a polymer of β-D-glucose.",
    },
    {
      text: "Which vitamin is rich in citrus fruits, amla, and green leafy vegetables?",
      options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
      correct: "B",
      topic: "Enzymes & Vitamins",
      explanation:
        "Citrus fruits, amla, and green leafy vegetables are primary sources of Vitamin C (ascorbic acid).",
    },
    {
      text: "In DNA, if one strand has the sequence 5'-A-T-G-C-3', what is the complementary sequence?",
      options: [
        "3'-T-A-C-G-5'",
        "3'-U-A-C-G-5'",
        "3'-A-T-G-C-5'",
        "3'-G-C-A-T-5'",
      ],
      correct: "A",
      topic: "Nucleic Acids",
      explanation:
        "By complementary base pairing (A↔T, G↔C), 5'-A-T-G-C-3' pairs with 3'-T-A-C-G-5'.",
    },
  ]
);

export const UNIT10_TESTS: SeedTestEntry[] = [u10Topic1, u10Topic2, u10Topic3, u10Chapter];
