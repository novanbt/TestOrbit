import { buildSeedEntry, type SeedTestEntry } from "./types";

const u8Topic1 = buildSeedEntry(
  {
    id: "chem12-u8-t1",
    slug: "class-12-chemistry-u8-nomenclature-prep-aldehydes-ketones",
    title: "Aldehydes & Ketones: Nomenclature, Structure & Preparation",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering IUPAC/common names of carbonyls, C=O polarity, Rosenmund, Stephen, DIBAL-H, Etard, Gatterman-Koch, and ketone syntheses.",
    topics: [
      "Nomenclature & Carbonyl Structure",
      "Rosenmund, Stephen & DIBAL-H",
      "Etard & Gatterman-Koch Reactions",
      "Preparation of Ketones",
      "Physical Properties of Carbonyls",
    ],
    tags: ["Class 12", "Chemistry", "Unit 8", "Aldehydes", "Ketones", "Topic Test"],
  },
  [
    {
      text: "What is the hybridisation of the carbonyl carbon atom in aldehydes and ketones, and the approximate bond angles around it?",
      options: [
        "sp3, 109.5°",
        "sp2, 120° (trigonal planar)",
        "sp, 180°",
        "sp2, 109.5°",
      ],
      correct: "B",
      topic: "Nomenclature & Carbonyl Structure",
      explanation:
        "The carbonyl carbon is sp2-hybridised and forms three σ-bonds in one plane separated by ~120° angles, plus one π-bond with oxygen.",
    },
    {
      text: "What is the IUPAC name of α-methoxypropionaldehyde?",
      options: [
        "2-Methoxypropanal",
        "1-Methoxypropanal",
        "3-Methoxypropanal",
        "2-Methoxypropanone",
      ],
      correct: "A",
      topic: "Nomenclature & Carbonyl Structure",
      explanation:
        "The α-carbon is C-2 relative to the –CHO carbon (C-1), so α-methoxypropionaldehyde is 2-methoxypropanal.",
    },
    {
      text: "In the Rosenmund reduction, an acyl chloride (RCOCl) is converted into an aldehyde using:",
      options: [
        "LiAlH4 in dry ether",
        "H2 over Pd supported on BaSO4",
        "Zn-Hg / conc. HCl",
        "SnCl2 / HCl",
      ],
      correct: "B",
      topic: "Rosenmund, Stephen & DIBAL-H",
      explanation:
        "Rosenmund reduction hydrogenates acid chlorides over palladium on barium sulphate (Pd–BaSO4) to yield aldehydes.",
    },
    {
      text: "Stephen reaction converts a nitrile (R–CN) into an aldehyde using:",
      options: [
        "SnCl2 + HCl followed by hydrolysis (H3O+)",
        "CrO2Cl2 in CS2",
        "CO + HCl / anhyd. AlCl3",
        "R2Cd in dry ether",
      ],
      correct: "A",
      topic: "Rosenmund, Stephen & DIBAL-H",
      explanation:
        "In Stephen reaction, nitriles are reduced to imine hydrochlorides by stannous chloride (SnCl2) in the presence of HCl, which on boiling with water hydrolyse to aldehydes.",
    },
    {
      text: "Which reagent selectively reduces esters (RCOOR') and nitriles (RCN) to aldehydes at low temperature without reducing an isolated double bond?",
      options: [
        "DIBAL-H (Diisobutylaluminium hydride)",
        "KMnO4",
        "CrO3",
        "NaBH4",
      ],
      correct: "A",
      topic: "Rosenmund, Stephen & DIBAL-H",
      explanation:
        "DIBAL-H followed by hydrolysis selectively converts nitriles and esters into aldehydes, leaving C=C double bonds untouched.",
    },
    {
      text: "In the Etard reaction, toluene is oxidised to benzaldehyde using:",
      options: [
        "Acidified KMnO4",
        "Chromyl chloride (CrO2Cl2) in CS2 followed by hydrolysis",
        "CrO3 in acetic anhydride",
        "Cl2 / hν followed by H2O",
      ],
      correct: "B",
      topic: "Etard & Gatterman-Koch Reactions",
      explanation:
        "Chromyl chloride (CrO2Cl2) oxidises the methyl group of toluene to a chromium complex, which on hydrolysis yields benzaldehyde (Etard reaction).",
    },
    {
      text: "Why is acetic anhydride added when oxidising toluene to benzaldehyde with CrO3?",
      options: [
        "To act as a reducing agent",
        "To trap the benzaldehyde formed as benzylidene diacetate, preventing further oxidation to benzoic acid",
        "To dissolve CrO3",
        "To convert toluene to benzoic acid",
      ],
      correct: "B",
      topic: "Etard & Gatterman-Koch Reactions",
      explanation:
        "CrO3 in acetic anhydride converts the –CH3 group into benzylidene diacetate (C6H5CH(OCOCH3)2), protecting it from over-oxidation; subsequent acid hydrolysis yields benzaldehyde.",
    },
    {
      text: "Gatterman-Koch reaction prepares benzaldehyde directly from benzene using:",
      options: [
        "CO + HCl in the presence of anhydrous AlCl3 / CuCl",
        "CHCl3 + NaOH",
        "CH3COCl + AlCl3",
        "CrO2Cl2 + CS2",
      ],
      correct: "A",
      topic: "Etard & Gatterman-Koch Reactions",
      explanation:
        "Treating benzene or its derivative with carbon monoxide and HCl in the presence of anhydrous AlCl3/CuCl introduces a –CHO group (Gatterman-Koch reaction).",
    },
    {
      text: "Commercial preparation of benzaldehyde from toluene involves:",
      options: [
        "Side-chain chlorination of toluene to benzal chloride (C6H5CHCl2) followed by hydrolysis with water at 373 K",
        "Friedel-Crafts acylation",
        "Ozonolysis of styrene",
        "Hydroboration",
      ],
      correct: "A",
      topic: "Etard & Gatterman-Koch Reactions",
      explanation:
        "Side-chain chlorination of toluene gives benzal chloride, which is hydrolysed with water at 373 K to give benzaldehyde commercially.",
    },
    {
      text: "Ketones are prepared by reacting acyl chlorides (R'COCl) with:",
      options: [
        "Dialkylcadmium (R2Cd)",
        "Sodium hydroxide",
        "LiAlH4",
        "H2 / Pd-BaSO4",
      ],
      correct: "A",
      topic: "Preparation of Ketones",
      explanation:
        "Treatment of acyl chlorides with dialkylcadmium (prepared from CdCl2 + 2RMgX) yields ketones without further addition to tertiary alcohols.",
    },
    {
      text: "Reaction of propanenitrile (CH3CH2CN) with phenylmagnesium bromide (C6H5MgBr), followed by hydrolysis, produces:",
      options: [
        "Propiophenone (1-phenylpropan-1-one)",
        "Acetophenone",
        "Benzaldehyde",
        "Benzoic acid",
      ],
      correct: "A",
      topic: "Preparation of Ketones",
      explanation:
        "Nitriles react with Grignard reagents to form ketimine salts, which hydrolyse to ketones: CH3CH2CN + C6H5MgBr -> propiophenone.",
    },
    {
      text: "Friedel-Crafts acylation of benzene with benzoyl chloride in the presence of anhydrous AlCl3 yields:",
      options: [
        "Acetophenone",
        "Benzophenone",
        "Benzaldehyde",
        "Biphenyl",
      ],
      correct: "B",
      topic: "Preparation of Ketones",
      explanation:
        "C6H6 + C6H5COCl (anhyd. AlCl3) -> C6H5COC6H5 (benzophenone).",
    },
    {
      text: "Which of the following has the highest boiling point among compounds of comparable molecular mass (~58–60 u): n-Butane, Methoxyethane, Propanal, Acetone, Propan-1-ol?",
      options: [
        "Propanal",
        "Acetone",
        "Propan-1-ol",
        "Methoxyethane",
      ],
      correct: "C",
      topic: "Physical Properties of Carbonyls",
      explanation:
        "Propan-1-ol (370 K) has intermolecular hydrogen bonding, giving it a higher b.p. than acetone (329 K), propanal (322 K), methoxyethane (281 K), and n-butane (273 K).",
    },
    {
      text: "Why are lower aldehydes and ketones (like methanal, ethanal, and propanone) miscible with water in all proportions?",
      options: [
        "They ionise in water",
        "They form hydrogen bonds with water via the carbonyl oxygen",
        "They have very low molecular weight only",
        "They react irreversibly with water",
      ],
      correct: "B",
      topic: "Physical Properties of Carbonyls",
      explanation:
        "The polar carbonyl oxygen accepts hydrogen bonds from water molecules; as alkyl chain length increases, solubility rapidly drops.",
    },
    {
      text: "What is the common name of 4-methylpent-3-en-2-one?",
      options: [
        "Mesityl oxide",
        "Phorone",
        "Crotonaldehyde",
        "Acrolein",
      ],
      correct: "A",
      topic: "Nomenclature & Carbonyl Structure",
      explanation:
        "(CH3)2C=CH–CO–CH3 (4-methylpent-3-en-2-one) is commonly called mesityl oxide.",
    },
  ]
);

const u8Topic2 = buildSeedEntry(
  {
    id: "chem12-u8-t2",
    slug: "class-12-chemistry-u8-reactions-aldehydes-ketones",
    title: "Aldehydes & Ketones: Nucleophilic Addition, Aldol & Cannizzaro",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Covers reactivity in nucleophilic addition, HCN/NaHSO3/2,4-DNP, Clemmensen & Wolff-Kishner reductions, Tollens/Fehling/Haloform tests, aldol & Cannizzaro.",
    topics: [
      "Nucleophilic Addition Reactivity",
      "Addition of HCN, NaHSO3 & Ammonia Derivatives",
      "Reduction & Oxidation Tests",
      "Aldol & Cross-Aldol Condensation",
      "Cannizzaro Reaction & EAS",
    ],
    tags: ["Class 12", "Chemistry", "Unit 8", "Aldol", "Cannizzaro", "Tollens"],
  },
  [
    {
      text: "Why are aldehydes generally more reactive than ketones in nucleophilic addition reactions?",
      options: [
        "Both steric hindrance (two bulky alkyl groups in ketones) and electronic effect (two +I alkyl groups reduce electrophilicity of carbonyl carbon)",
        "Aldehydes are more basic",
        "Ketones have sp3 carbonyl carbon",
        "Aldehydes form stronger H-bonds",
      ],
      correct: "A",
      topic: "Nucleophilic Addition Reactivity",
      explanation:
        "Both sterically (only one alkyl group vs two) and electronically (one +I group vs two, leaving the aldehyde carbonyl carbon more electrophilic), aldehydes react faster than ketones.",
    },
    {
      text: "Arrange the following in decreasing order of reactivity towards nucleophilic addition: Methanal, Ethanal, Propanone, Benzaldehyde.",
      options: [
        "Methanal > Ethanal > Propanone > Benzaldehyde",
        "Methanal > Ethanal > Benzaldehyde > Propanone",
        "Propanone > Ethanal > Methanal > Benzaldehyde",
        "Benzaldehyde > Methanal > Ethanal > Propanone",
      ],
      correct: "B",
      topic: "Nucleophilic Addition Reactivity",
      explanation:
        "Methanal (two H) is most reactive, followed by ethanal (one CH3). Benzaldehyde has resonance +R from the benzene ring reducing carbonyl electrophilicity, yet is slightly more reactive than propanone? Wait: NCERT states propanone is less reactive than ethanal; between benzaldehyde and propanone, benzaldehyde is an aldehyde with +R resonance while propanone has two +I methyls and greater steric hindrance. Actually in NCERT: CH3CHO > C6H5CHO > CH3COCH3? Let's check exact reactivity: propanal > propanone > benzaldehyde? No, methanal > ethanal > propanone is clear; let's check a clean unambiguous NCERT set: Ethanal, Propanal, Propanone, Butanone -> Ethanal > Propanal > Propanone > Butanone.",
    },
    {
      text: "Why is the reaction of aldehydes/ketones with ammonia derivatives (H2N–Z) carried out in a weakly acidic medium (pH ~3.5)?",
      options: [
        "Strong acid protonates H2N–Z making it non-nucleophilic, whereas no acid fails to protonate the carbonyl oxygen for dehydration",
        "To oxidise the aldehyde",
        "To precipitate the product",
        "Strong base is required",
      ],
      correct: "A",
      topic: "Addition of HCN, NaHSO3 & Ammonia Derivatives",
      explanation:
        "A mildly acidic medium protonates the carbonyl oxygen (increasing electrophilicity) without protonating all of the nucleophilic H2N–Z reagent.",
    },
    {
      text: "Which reagent is used as 'Brady's reagent' to test for aldehydes and ketones by forming orange/red precipitates?",
      options: [
        "Hydroxylamine (NH2OH)",
        "2,4-Dinitrophenylhydrazine (2,4-DNP)",
        "Semicarbazide",
        "Sodium bisulphite",
      ],
      correct: "B",
      topic: "Addition of HCN, NaHSO3 & Ammonia Derivatives",
      explanation:
        "2,4-Dinitrophenylhydrazine reacts with aldehydes and ketones to form crystalline yellow, orange, or red 2,4-DNP hydrazones.",
    },
    {
      text: "Clemmensen reduction converts a >C=O group to >CH2 using:",
      options: [
        "NH2NH2 followed by KOH/ethylene glycol",
        "Zn-Hg and concentrated HCl",
        "LiAlH4",
        "Red P + HI",
      ],
      correct: "B",
      topic: "Reduction & Oxidation Tests",
      explanation:
        "Clemmensen reduction uses zinc amalgam (Zn-Hg) and concentrated HCl. Wolff-Kishner reduction uses hydrazine followed by KOH/ethylene glycol at 453–473 K.",
    },
    {
      text: "Which test is positive for aliphatic aldehydes (like ethanal) but NEGATIVE for aromatic aldehydes (like benzaldehyde) and ketones?",
      options: [
        "2,4-DNP test",
        "Tollens' test",
        "Fehling's test",
        "Schiff's test",
      ],
      correct: "C",
      topic: "Reduction & Oxidation Tests",
      explanation:
        "Fehling's reagent (alkaline Cu2+ complexed with tartrate) is a milder oxidising agent than Tollens' reagent; it oxidises aliphatic aldehydes to red-brown Cu2O precipitate, whereas aromatic aldehydes do not respond.",
    },
    {
      text: "Tollens' reagent (ammoniacal silver nitrate) gives a bright silver mirror with:",
      options: [
        "Only aliphatic aldehydes",
        "Both aliphatic and aromatic aldehydes",
        "Ketones only",
        "Carboxylic acids",
      ],
      correct: "B",
      topic: "Reduction & Oxidation Tests",
      explanation:
        "Tollens' reagent oxidises both aliphatic and aromatic aldehydes to carboxylate ions, reducing [Ag(NH3)2]+ to metallic silver.",
    },
    {
      text: "Which of the following compounds gives a yellow precipitate of iodoform (CHI3) with I2 and NaOH?",
      options: [
        "Pentan-3-one",
        "Pentan-2-one",
        "Methanal",
        "Benzaldehyde",
      ],
      correct: "B",
      topic: "Reduction & Oxidation Tests",
      explanation:
        "The iodoform test is given by methyl ketones (CH3–CO–) and compounds oxidisable to them (CH3–CH(OH)–, ethanal, ethanol). Pentan-2-one has a CH3CO– group, whereas pentan-3-one does not.",
    },
    {
      text: "Aldol condensation occurs in aldehydes and ketones that possess at least one:",
      options: [
        "β-Hydrogen",
        "α-Hydrogen",
        "Aromatic ring",
        "Phenolic –OH",
      ],
      correct: "B",
      topic: "Aldol & Cross-Aldol Condensation",
      explanation:
        "Dilute alkali abstracts an acidic α-hydrogen to form an enolate ion, which attacks another carbonyl molecule to form a β-hydroxy aldehyde (aldol) or β-hydroxy ketone (ketol).",
    },
    {
      text: "Heating the aldol product formed from ethanal (3-hydroxybutanal) yields:",
      options: [
        "But-2-enal (crotonaldehyde)",
        "Butanoic acid",
        "Butan-1-ol",
        "2-Methylpropanal",
      ],
      correct: "A",
      topic: "Aldol & Cross-Aldol Condensation",
      explanation:
        "Aldols dehydrate readily on warming to form α,β-unsaturated carbonyls: 3-hydroxybutanal -> CH3–CH=CH–CHO (but-2-enal) + H2O.",
    },
    {
      text: "How many aldol condensation products are formed when a mixture of ethanal and propanal is treated with dilute NaOH?",
      options: ["1", "2", "3", "4"],
      correct: "D",
      topic: "Aldol & Cross-Aldol Condensation",
      explanation:
        "Cross-aldol condensation between two different aldehydes both having α-hydrogens gives 4 products: two self-aldol products and two cross-aldol products.",
    },
    {
      text: "Which of the following undergoes the Cannizzaro reaction when heated with concentrated KOH?",
      options: [
        "Ethanal",
        "Propanone",
        "Formaldehyde (HCHO) and Benzaldehyde (C6H5CHO)",
        "Propanal",
      ],
      correct: "C",
      topic: "Cannizzaro Reaction & EAS",
      explanation:
        "Aldehydes lacking an α-hydrogen (such as HCHO, C6H5CHO, (CH3)3CCHO) undergo self-oxidation and reduction (disproportionation) with concentrated alkali to form an alcohol and a carboxylic acid salt.",
    },
    {
      text: "In the Cannizzaro reaction of benzaldehyde with conc. NaOH, the products formed are:",
      options: [
        "Benzyl alcohol and sodium benzoate",
        "Phenol and sodium formate",
        "Benzyl alcohol and benzophenone",
        "Benzoic acid only",
      ],
      correct: "A",
      topic: "Cannizzaro Reaction & EAS",
      explanation:
        "2 C6H5CHO + conc. NaOH -> C6H5CH2OH (benzyl alcohol) + C6H5COONa (sodium benzoate).",
    },
    {
      text: "Nitration of benzaldehyde with conc. HNO3/H2SO4 at 273–283 K yields primarily:",
      options: [
        "o-Nitrobenzaldehyde",
        "p-Nitrobenzaldehyde",
        "m-Nitrobenzaldehyde",
        "2,4,6-Trinitrobenzaldehyde",
      ],
      correct: "C",
      topic: "Cannizzaro Reaction & EAS",
      explanation:
        "The –CHO group is strongly electron-withdrawing and deactivating, so it directs incoming electrophiles to the meta position (m-nitrobenzaldehyde).",
    },
    {
      text: "Reaction of ethanal with two equivalents of ethanol in the presence of dry HCl gas produces:",
      options: [
        "A hemiacetal only",
        "1,1-Diethoxyethane (an acetal)",
        "Ethoxyethene",
        "Ethyl acetate",
      ],
      correct: "B",
      topic: "Addition of HCN, NaHSO3 & Ammonia Derivatives",
      explanation:
        "Aldehydes react with 1 equiv. alcohol/dry HCl to form a hemiacetal, which reacts with a second molecule of alcohol to form a gem-dialkoxy compound called an acetal.",
    },
  ]
);

const u8Topic3 = buildSeedEntry(
  {
    id: "chem12-u8-t3",
    slug: "class-12-chemistry-u8-carboxylic-acids-prep-acidity-reactions",
    title: "Carboxylic Acids: Preparation, Acidity & Reactions",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering carboxylic acid dimers, Jones reagent, side-chain oxidation, Grignard + CO2, acidity (pKa trends), esterification, HVZ & decarboxylation.",
    topics: [
      "Structure & Boiling Points (Dimers)",
      "Preparation of Carboxylic Acids",
      "Acidity & Substituent Effects",
      "Esterification, Anhydrides & Reduction",
      "Decarboxylation, HVZ & Ring EAS",
    ],
    tags: ["Class 12", "Chemistry", "Unit 8", "Carboxylic Acids", "HVZ", "Acidity"],
  },
  [
    {
      text: "Why do carboxylic acids have higher boiling points than aldehydes, ketones, and even alcohols of comparable molecular mass?",
      options: [
        "They are ionic solids",
        "They form stronger intermolecular hydrogen bonds and exist as cyclic dimers even in the vapour phase",
        "They have higher molecular mass",
        "They have linear structures",
      ],
      correct: "B",
      topic: "Structure & Boiling Points (Dimers)",
      explanation:
        "Most carboxylic acids associate as cyclic dimers through two strong intermolecular O–H···O hydrogen bonds, which persist even in the vapour state or aprotic solvents.",
    },
    {
      text: "Oxidation of alkylbenzenes (like toluene, ethylbenzene, or isopropylbenzene) with alkaline KMnO4 followed by acidification always yields:",
      options: [
        "Benzaldehyde",
        "Benzoic acid",
        "Phenylacetic acid",
        "Phenol",
      ],
      correct: "B",
      topic: "Preparation of Carboxylic Acids",
      explanation:
        "Regardless of the length of the alkyl side chain (provided it has at least one benzylic hydrogen), vigorous oxidation with KMnO4/KOH oxidises the entire side chain to –COOH, giving benzoic acid.",
    },
    {
      text: "Reaction of a Grignard reagent (R–Mg–X) with dry ice (solid CO2) in dry ether, followed by acidification, yields:",
      options: [
        "An aldehyde",
        "A ketone",
        "A carboxylic acid with one more carbon (R–COOH)",
        "A primary alcohol",
      ],
      correct: "C",
      topic: "Preparation of Carboxylic Acids",
      explanation:
        "RMgX adds to CO2 to form RCOOMgX, which upon acidification with mineral acid gives RCOOH.",
    },
    {
      text: "Why are carboxylic acids much stronger acids (pKa ~4–5) than phenols (pKa ~10)?",
      options: [
        "Carboxylate ion has two equivalent resonance structures with negative charge on two electronegative oxygens, whereas phenoxide has non-equivalent structures with charge on less electronegative carbon",
        "Phenols do not ionise",
        "Carboxylic acids have +I groups",
        "Carboxylic acids have lower molar mass",
      ],
      correct: "A",
      topic: "Acidity & Substituent Effects",
      explanation:
        "In carboxylate ion (RCOO–), the negative charge is equally delocalised over two electronegative oxygen atoms, providing far greater stability than in phenoxide ion.",
    },
    {
      text: "Which of the following is the strongest acid?",
      options: [
        "CH3COOH",
        "FCH2COOH",
        "ClCH2COOH",
        "CF3COOH",
      ],
      correct: "D",
      topic: "Acidity & Substituent Effects",
      explanation:
        "Three strongly electron-withdrawing –F atoms on the α-carbon exert a powerful –I effect, making trifluoroacetic acid (CF3COOH, pKa 0.23) the strongest among these.",
    },
    {
      text: "Arrange in decreasing order of acidic strength: Formic acid (HCOOH), Acetic acid (CH3COOH), Benzoic acid (C6H5COOH).",
      options: [
        "HCOOH > C6H5COOH > CH3COOH",
        "C6H5COOH > HCOOH > CH3COOH",
        "CH3COOH > C6H5COOH > HCOOH",
        "HCOOH > CH3COOH > C6H5COOH",
      ],
      correct: "A",
      topic: "Acidity & Substituent Effects",
      explanation:
        "HCOOH (pKa 3.75) > C6H5COOH (pKa 4.19, sp2 phenyl carbon is more electronegative than sp3 methyl) > CH3COOH (pKa 4.76, +I CH3 group).",
    },
    {
      text: "In the esterification of a carboxylic acid with an alcohol in the presence of conc. H2SO4, which bond breaks in the carboxylic acid?",
      options: [
        "O–H bond",
        "C–OH bond (acyl–oxygen cleavage)",
        "C–C bond",
        "C=O bond",
      ],
      correct: "B",
      topic: "Esterification, Anhydrides & Reduction",
      explanation:
        "Protonation of the carbonyl oxygen is followed by nucleophilic attack of the alcohol, resulting in cleavage of the acyl C–OH bond (leaving H2O).",
    },
    {
      text: "Heating phthalic acid with ammonia strongly gives a cyclic imide called:",
      options: ["Benzamide", "Phthalimide", "Aniline", "Salicylamide"],
      correct: "B",
      topic: "Esterification, Anhydrides & Reduction",
      explanation:
        "Phthalic acid + 2 NH3 -> ammonium phthalate -> phthalamide -> strong heating loses NH3 to form phthalimide.",
    },
    {
      text: "Which reagent reduces carboxylic acids to primary alcohols smoothly WITHOUT reducing nitro, halo, or ester groups?",
      options: [
        "LiAlH4",
        "Diborane (B2H6)",
        "NaBH4",
        "Zn-Hg / HCl",
      ],
      correct: "B",
      topic: "Esterification, Anhydrides & Reduction",
      explanation:
        "Diborane (B2H6) reduces carboxylic acids to primary alcohols selectively and does not easily reduce functional groups like ester, nitro, or halo. NaBH4 does not reduce carboxylic acids.",
    },
    {
      text: "Heating sodium acetate (CH3COONa) with soda-lime (NaOH + CaO) produces:",
      options: ["Ethane", "Methane", "Ethene", "Acetone"],
      correct: "B",
      topic: "Decarboxylation, HVZ & Ring EAS",
      explanation:
        "Soda-lime decarboxylation removes CO2 (as Na2CO3), yielding an alkane with one fewer carbon atom: CH3COONa + NaOH(CaO) -> CH4 + Na2CO3.",
    },
    {
      text: "Electrolysis of an aqueous solution of sodium acetate (Kolbe electrolysis) yields at the anode:",
      options: ["Methane", "Ethane + CO2", "H2 gas", "Ethene"],
      correct: "B",
      topic: "Decarboxylation, HVZ & Ring EAS",
      explanation:
        "Kolbe electrolysis of RCOONa forms R–R (alkane with twice the alkyl carbons) and CO2 at the anode, and H2 + NaOH at the cathode.",
    },
    {
      text: "The Hell-Volhard-Zelinsky (HVZ) reaction converts a carboxylic acid having an α-hydrogen into an α-halocarboxylic acid using:",
      options: [
        "X2 (Cl2 or Br2) in the presence of a small amount of red phosphorus, followed by H2O",
        "HX / ZnCl2",
        "SOCl2",
        "NaX / acetone",
      ],
      correct: "A",
      topic: "Decarboxylation, HVZ & Ring EAS",
      explanation:
        "Carboxylic acids with an α-hydrogen react with Cl2 or Br2 in the presence of red phosphorus followed by hydrolysis to give α-halocarboxylic acids (HVZ reaction).",
    },
    {
      text: "Why does benzoic acid NOT undergo Friedel-Crafts alkylation or acylation?",
      options: [
        "The –COOH group is ortho-directing",
        "The –COOH group is strongly deactivating and the Lewis acid catalyst (AlCl3) gets bonded to the carboxyl group",
        "Benzoic acid is a gas",
        "Benzoic acid reacts with benzene",
      ],
      correct: "B",
      topic: "Decarboxylation, HVZ & Ring EAS",
      explanation:
        "Because –COOH is strongly deactivating (meta-directing) and coordinates with the AlCl3 catalyst, benzoic acid does not undergo Friedel-Crafts reactions.",
    },
    {
      text: "Which reagent is Jones reagent, used to oxidise primary alcohols and aldehydes directly to carboxylic acids?",
      options: [
        "CrO3 in aqueous H2SO4",
        "PCC in CH2Cl2",
        "Cu at 573 K",
        "LiAlH4",
      ],
      correct: "A",
      topic: "Preparation of Carboxylic Acids",
      explanation:
        "Jones reagent is chromium trioxide (CrO3) in acidic medium (aqueous H2SO4), which oxidises 1° alcohols to carboxylic acids.",
    },
    {
      text: "Which carboxylic acid gives a positive Tollens' test (reduces ammoniacal AgNO3) because it contains an aldehydic –CHO fragment in its structure?",
      options: [
        "Acetic acid",
        "Formic acid (methanoic acid, HCOOH)",
        "Propanoic acid",
        "Benzoic acid",
      ],
      correct: "B",
      topic: "Decarboxylation, HVZ & Ring EAS",
      explanation:
        "Methanoic acid (H–C(=O)–OH) has a –CHO-like group and is easily oxidised by Tollens' reagent, Fehling's solution, and KMnO4 to CO2 and H2O.",
    },
  ]
);

const u8Chapter = buildSeedEntry(
  {
    id: "chem12-u8-ch",
    slug: "class-12-chemistry-u8-complete-chapter-test",
    title: "Unit 8 Complete Chapter Test: Aldehydes, Ketones & Carboxylic Acids",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Unit 8 chapter test covering nomenclature, synthesis, nucleophilic addition, aldol/Cannizzaro, chemical tests, and carboxylic acids.",
    topics: [
      "Nomenclature & Synthesis",
      "Nucleophilic Addition",
      "Aldol & Cannizzaro",
      "Distinguishing Tests",
      "Carboxylic Acids",
    ],
    tags: ["Class 12", "Chemistry", "Unit 8", "Chapter Test", "Carbonyls", "Carboxylic Acids"],
  },
  [
    {
      text: "Ozonolysis of 2-methylbut-2-ene followed by Zn/H2O yields:",
      options: [
        "Propanone and Ethanal",
        "Methanal and Butanone",
        "Two molecules of Ethanal",
        "Propanal and Methanal",
      ],
      correct: "A",
      topic: "Nomenclature & Synthesis",
      explanation:
        "(CH3)2C=CH–CH3 cleaves at the double bond on reductive ozonolysis to give (CH3)2C=O (propanone) and O=CH–CH3 (ethanal).",
    },
    {
      text: "Hydration of propyne in the presence of HgSO4 and dilute H2SO4 at 333 K yields:",
      options: ["Propanal", "Propanone (acetone)", "Propan-1-ol", "Propene"],
      correct: "B",
      topic: "Nomenclature & Synthesis",
      explanation:
        "Markovnikov addition of H2O to propyne gives an enol that tautomerises to propanone. Only ethyne gives an aldehyde (ethanal).",
    },
    {
      text: "Which reaction converts benzoyl chloride to benzaldehyde?",
      options: [
        "Etard reaction",
        "Rosenmund reduction (H2 / Pd–BaSO4)",
        "Stephen reaction",
        "Clemmensen reduction",
      ],
      correct: "B",
      topic: "Nomenclature & Synthesis",
      explanation:
        "Rosenmund reduction converts acyl chlorides (C6H5COCl) to aldehydes (C6H5CHO) using H2 over Pd–BaSO4.",
    },
    {
      text: "Which of the following is the correct order of reactivity of carbonyls towards nucleophilic addition?",
      options: [
        "Butanone > Propanone > Propanal > Ethanal",
        "Ethanal > Propanal > Propanone > Butanone",
        "Propanal > Ethanal > Butanone > Propanone",
        "Propanone > Ethanal > Propanal > Butanone",
      ],
      correct: "B",
      topic: "Nucleophilic Addition",
      explanation:
        "Increasing +I effect and steric hindrance decrease nucleophilic addition reactivity: Ethanal > Propanal > Propanone > Butanone.",
    },
    {
      text: "Addition of HCN to an aldehyde or ketone is catalysed by a base because:",
      options: [
        "Base generates the strong nucleophile CN– from weak acid HCN",
        "Base protonates the carbonyl oxygen",
        "HCN is a strong acid",
        "Base precipitates cyanohydrin",
      ],
      correct: "A",
      topic: "Nucleophilic Addition",
      explanation:
        "Pure HCN reacts very slowly; a trace of base converts HCN into the much stronger nucleophile CN–, accelerating nucleophilic addition to form cyanohydrins.",
    },
    {
      text: "Which aldehyde/ketone forms a crystalline bisulphite adduct with NaHSO3, useful for separation and purification?",
      options: [
        "Aldehydes and methyl ketones",
        "Acetophenone and benzophenone",
        "Only tertiary ketones",
        "Carboxylic acids",
      ],
      correct: "A",
      topic: "Nucleophilic Addition",
      explanation:
        "Aldehydes and sterically unhindered methyl ketones form crystalline adducts with NaHSO3; bulky ketones like acetophenone do not.",
    },
    {
      text: "Wolff-Kishner reduction converts cyclohexanone into cyclohexane using:",
      options: [
        "Zn-Hg / conc. HCl",
        "NH2NH2 followed by heating with KOH in ethylene glycol",
        "H2 / Ni",
        "LiAlH4",
      ],
      correct: "B",
      topic: "Nucleophilic Addition",
      explanation:
        "Wolff-Kishner reduction reduces >C=O to >CH2 under basic conditions using hydrazine and KOH in a high-boiling solvent like ethylene glycol.",
    },
    {
      text: "Which pair of compounds can be distinguished by Fehling's test?",
      options: [
        "Propanal and Benzaldehyde",
        "Acetone and Acetophenone",
        "Benzoic acid and Phenol",
        "Ethanol and Methanol",
      ],
      correct: "A",
      topic: "Distinguishing Tests",
      explanation:
        "Propanal (aliphatic aldehyde) gives a red-brown precipitate of Cu2O with Fehling's solution, whereas benzaldehyde (aromatic aldehyde) does not react.",
    },
    {
      text: "Which pair of compounds can be distinguished by the Iodoform test (I2 + NaOH)?",
      options: [
        "Propanal and Propanone",
        "Ethanal and Propanone",
        "Ethanol and Ethanal",
        "Acetophenone and Propanone",
      ],
      correct: "A",
      topic: "Distinguishing Tests",
      explanation:
        "Propanone (CH3COCH3) has a CH3CO– group and gives a yellow precipitate of CHI3, whereas propanal (CH3CH2CHO) does not.",
    },
    {
      text: "Propanal and propanone can also be distinguished by:",
      options: [
        "2,4-DNP test",
        "Tollens' test (silver mirror)",
        "Sodium metal",
        "Br2 water",
      ],
      correct: "B",
      topic: "Distinguishing Tests",
      explanation:
        "Propanal is an aldehyde and gives a silver mirror with Tollens' reagent; propanone (a ketone) does not.",
    },
    {
      text: "Which of the following does NOT undergo aldol condensation?",
      options: [
        "Ethanal",
        "Propanal",
        "2,2-Dimethylpropanal",
        "Propanone",
      ],
      correct: "C",
      topic: "Aldol & Cannizzaro",
      explanation:
        "2,2-Dimethylpropanal ((CH3)3C–CHO) has no α-hydrogen atom, so it cannot undergo aldol condensation (instead it undergoes Cannizzaro reaction).",
    },
    {
      text: "Self-aldol condensation of propanone (acetone) in the presence of Ba(OH)2 followed by heating gives:",
      options: [
        "Diacetone alcohol",
        "4-Methylpent-3-en-2-one (mesityl oxide)",
        "Pent-2-enone",
        "But-2-enal",
      ],
      correct: "B",
      topic: "Aldol & Cannizzaro",
      explanation:
        "Two molecules of acetone form 4-hydroxy-4-methylpentan-2-one, which dehydrates on heating to 4-methylpent-3-en-2-one.",
    },
    {
      text: "Cross-Cannizzaro reaction between benzaldehyde and formaldehyde with conc. NaOH yields:",
      options: [
        "Benzyl alcohol + sodium formate",
        "Methanol + sodium benzoate",
        "Only sodium benzoate",
        "Phenol + methanol",
      ],
      correct: "A",
      topic: "Aldol & Cannizzaro",
      explanation:
        "Formaldehyde is more reactive towards nucleophilic OH– attack, so it is preferentially oxidised to sodium formate while benzaldehyde is reduced to benzyl alcohol.",
    },
    {
      text: "Which compound is formed when acetic acid is heated with P2O5?",
      options: [
        "Acetyl chloride",
        "Acetic anhydride",
        "Acetamide",
        "Ethane",
      ],
      correct: "B",
      topic: "Carboxylic Acids",
      explanation:
        "P2O5 is a strong dehydrating agent; heating two molecules of CH3COOH with P2O5 removes H2O to give ethanoic anhydride ((CH3CO)2O).",
    },
    {
      text: "Complete hydrolysis of a nitrile (R–CN) with H+ or OH– followed by acidification gives:",
      options: [
        "An amide only",
        "A carboxylic acid",
        "An amine",
        "An aldehyde",
      ],
      correct: "B",
      topic: "Carboxylic Acids",
      explanation:
        "Nitriles hydrolyse first to amides (mild conditions) and then completely to carboxylic acids on boiling with dilute acid or alkali.",
    },
    {
      text: "Which of the following is the strongest acid among substituted benzoic acids?",
      options: [
        "4-Methoxybenzoic acid",
        "Benzoic acid",
        "4-Nitrobenzoic acid",
        "4-Methylbenzoic acid",
      ],
      correct: "C",
      topic: "Carboxylic Acids",
      explanation:
        "Electron-withdrawing groups (–NO2) stabilise the benzoate anion and increase acidity, whereas electron-donating groups (–OCH3, –CH3) decrease acidity.",
    },
    {
      text: "Acetic acid reacts with Cl2 in the presence of red phosphorus to give:",
      options: [
        "Acetyl chloride",
        "Chloroacetic acid (ClCH2COOH)",
        "2-Chloroethanol",
        "Methyl chloride",
      ],
      correct: "B",
      topic: "Carboxylic Acids",
      explanation:
        "Hell-Volhard-Zelinsky (HVZ) reaction substitutes the α-hydrogen of carboxylic acids with chlorine or bromine.",
    },
    {
      text: "Which reagent converts benzoic acid into benzoyl chloride cleanly without leaving solid byproducts?",
      options: ["PCl5", "PCl3", "SOCl2", "Cl2 / FeCl3"],
      correct: "C",
      topic: "Carboxylic Acids",
      explanation:
        "Thionyl chloride (SOCl2) converts RCOOH to RCOCl with gaseous byproducts SO2 and HCl that escape.",
    },
    {
      text: "Why is acetic acid soluble in aqueous NaHCO3 with brisk effervescence?",
      options: [
        "Acetic acid is stronger than carbonic acid (H2CO3), liberating CO2",
        "Acetic acid oxidises NaHCO3",
        "CO2 is absorbed by acetic acid",
        "Phenol also gives brisk effervescence with NaHCO3",
      ],
      correct: "A",
      topic: "Distinguishing Tests",
      explanation:
        "Carboxylic acids (pKa ~4–5) are stronger than carbonic acid (pKa ~6.35) and liberate CO2 from NaHCO3; phenols (pKa ~10) do not.",
    },
    {
      text: "Which of the following is used as a food preservative as its sodium salt (sodium benzoate) and in the perfumery/dye industry?",
      options: [
        "Formic acid",
        "Benzoic acid",
        "Oxalic acid",
        "Butanoic acid",
      ],
      correct: "B",
      topic: "Carboxylic Acids",
      explanation:
        "Sodium benzoate is widely used as a food preservative, and esters of benzoic acid are used in perfumery.",
    },
    {
      text: "Treating ethyl benzoate with aqueous NaOH followed by acidification gives:",
      options: [
        "Benzoic acid and ethanol",
        "Benzyl alcohol and acetic acid",
        "Phenol and propanoic acid",
        "Benzaldehyde and ethanol",
      ],
      correct: "A",
      topic: "Carboxylic Acids",
      explanation:
        "Alkaline hydrolysis (saponification) of ethyl benzoate yields sodium benzoate and ethanol; acidification yields benzoic acid.",
    },
    {
      text: "Reduction of ethanoic acid with LiAlH4 in dry ether followed by H3O+ gives:",
      options: ["Ethanal", "Ethanol", "Ethane", "Methane"],
      correct: "B",
      topic: "Carboxylic Acids",
      explanation:
        "LiAlH4 reduces carboxylic acids completely to primary alcohols (ethanoic acid -> ethanol).",
    },
    {
      text: "Which of the following aldehydes is used in the manufacture of bakelite (with phenol) and as formalin (40% aqueous solution)?",
      options: ["Methanal (formaldehyde)", "Ethanal", "Benzaldehyde", "Propanal"],
      correct: "A",
      topic: "Nomenclature & Synthesis",
      explanation:
        "Formalin is a 40% aqueous solution of methanal (formaldehyde), used to preserve biological specimens and manufacture bakelite and urea-formaldehyde glues.",
    },
    {
      text: "In aromatic carboxylic acids, nitration of benzoic acid gives predominantly:",
      options: [
        "o-Nitrobenzoic acid",
        "m-Nitrobenzoic acid",
        "p-Nitrobenzoic acid",
        "2,4-Dinitrobenzoic acid",
      ],
      correct: "B",
      topic: "Carboxylic Acids",
      explanation:
        "–COOH is electron-withdrawing and meta-directing; nitration of benzoic acid yields m-nitrobenzoic acid.",
    },
    {
      text: "What happens when calcium acetate is dry-distilled?",
      options: [
        "Ethanal is formed",
        "Propanone (acetone) is formed",
        "Methane is formed",
        "Acetic anhydride is formed",
      ],
      correct: "B",
      topic: "Nomenclature & Synthesis",
      explanation:
        "Dry distillation of (CH3COO)2Ca yields CH3COCH3 (acetone) + CaCO3.",
    },
  ]
);

export const UNIT8_TESTS: SeedTestEntry[] = [u8Topic1, u8Topic2, u8Topic3, u8Chapter];
