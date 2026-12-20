import { buildSeedEntry, type SeedTestEntry } from "./types";

export const UNIT5_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "test-chem12-u5-t1",
      slug: "class-12-chem-u5-t1-werner-ligands-iupac",
      title: "Class 12 Chemistry Unit 5 (Topic 1): Werner's Theory, Ligands & IUPAC Naming",
      difficulty: "Beginner",
      durationMinutes: 20,
      tags: ["Class 12 Chemistry", "Unit 5", "Coordination Compounds", "IUPAC", "Topic Test"],
      topics: [
        "Werner's Theory (Primary & Secondary Valencies)",
        "Double Salts vs Coordination Complexes",
        "Ligands, Denticity, Chelation & Ambidentate Ligands",
        "Coordination Number & Oxidation Number",
        "IUPAC Nomenclature of Coordination Entities",
      ],
      description:
        "Topic test on Werner's coordination theory, ligand classification (didendate, hexadentate EDTA, ambidentate), coordination numbers, and IUPAC nomenclature rules.",
    },
    [
      {
        text: "According to Werner's theory, primary and secondary valencies of a central metal atom in a complex are:",
        options: [
          "Both ionisable and directional",
          "Primary is ionisable & non-directional; secondary is non-ionisable & directional",
          "Primary is non-ionisable; secondary is ionisable",
          "Both are non-ionisable",
        ],
        correct: "B",
        topic: "Werner's Theory",
        explanation:
          "Primary valency corresponds to oxidation state (ionisable, satisfied by negative ions); secondary valency corresponds to coordination number (non-ionisable, directional).",
      },
      {
        text: "When 1 mole of CoCl₃·5NH₃ is treated with excess AgNO₃ solution, how many moles of AgCl are precipitated?",
        options: ["3 moles", "2 moles", "1 mole", "0 moles"],
        correct: "B",
        topic: "Werner's Theory",
        explanation:
          "CoCl₃·5NH₃ is formulated as [Co(NH₃)₅Cl]Cl₂, which has 2 ionisable Cl⁻ ions outside the coordination sphere, precipitating 2 mol AgCl.",
      },
      {
        text: "How does a double salt (like Mohr's salt or carnallite) differ from a coordination complex (like K₄[Fe(CN)₆])?",
        options: [
          "Double salts retain complex ions in water",
          "Double salts dissociate completely into simple ions in water, whereas complex ions remain intact",
          "Complex compounds are always insoluble",
          "Double salts contain ligands with coordinate bonds",
        ],
        correct: "B",
        topic: "Double Salts vs Complexes",
        explanation:
          "Mohr's salt FeSO₄·(NH₄)₂SO₄·6H₂O dissociates into Fe²⁺, NH₄⁺, and SO₄²⁻ ions, while K₄[Fe(CN)₆] gives K⁺ and intact [Fe(CN)₆]⁴⁻.",
      },
      {
        text: "What is the denticity of EDTA⁴⁻ (ethylenediaminetetraacetate ion)?",
        options: ["2 (bidentate)", "4 (tetradentate)", "6 (hexadentate)", "1 (unidentate)"],
        correct: "C",
        topic: "Ligands & Denticity",
        explanation:
          "EDTA⁴⁻ binds through 2 nitrogen atoms and 4 carboxylate oxygen atoms, making it a hexadentate ligand.",
      },
      {
        text: "Which of the following is an ambidentate ligand?",
        options: ["NH₃", "en (ethane-1,2-diamine)", "SCN⁻ (thiocyanate)", "C₂O₄²⁻ (oxalate)"],
        correct: "C",
        topic: "Ambidentate Ligands",
        explanation:
          "Ambidentate ligands can coordinate through two different donor atoms: SCN⁻ can bind via S (thiocyanato-S) or N (thiocyanato-N); similarly NO₂⁻.",
      },
      {
        text: "What is the chelate effect?",
        options: [
          "Instability of complexes with polydentate ligands",
          "Extra thermodynamic stability of complexes formed by di- or polydentate ligands forming rings",
          "Splitting of d-orbitals in octahedral field",
          "Ionisation of counter ions",
        ],
        correct: "B",
        topic: "Chelate Effect",
        explanation:
          "Di- or polydentate ligands form 5- or 6-membered rings with the central metal, increasing stability (chelate effect).",
      },
      {
        text: "What is the coordination number of Pt in [Pt(en)₂Cl₂]?",
        options: ["2", "4", "6", "8"],
        correct: "C",
        topic: "Coordination Number",
        explanation:
          "Each 'en' is bidentate (2 × 2 = 4) and two Cl⁻ are unidentate (2 × 1 = 2), giving total coordination number = 6.",
      },
      {
        text: "What is the oxidation state of Co in [Co(NH₃)₅(CO₃)]Cl?",
        options: ["+1", "+2", "+3", "+4"],
        correct: "C",
        topic: "Oxidation Number",
        explanation:
          "x + 5(0) + (−2) + (−1) = 0 => x = +3.",
      },
      {
        text: "Which of the following is a homoleptic complex?",
        options: [
          "[Co(NH₃)₄Cl₂]⁺",
          "[Pt(NH₃)₂Cl₂]",
          "[Co(NH₃)₆]³⁺",
          "[Cr(H₂O)₄Cl₂]⁺",
        ],
        correct: "C",
        topic: "Homoleptic vs Heteroleptic",
        explanation:
          "Homoleptic complexes contain only one kind of donor group/ligand around the metal atom, as in [Co(NH₃)₆]³⁺.",
      },
      {
        text: "What is the correct IUPAC name for K₃[Fe(C₂O₄)₃]?",
        options: [
          "Potassium trioxalatoferrate(III)",
          "Tripotassium trioxalatoiron(III)",
          "Potassium trioxalatoferrate(II)",
          "Potassium tris(oxalato)iron(III)",
        ],
        correct: "A",
        topic: "IUPAC Nomenclature",
        explanation:
          "Cation is named first without numerical prefix; anionic complex uses '-ate' ending (ferrate) with Fe oxidation state +3: potassium trioxalatoferrate(III).",
      },
      {
        text: "What is the correct IUPAC name for [Pt(NH₃)₂Cl(NH₂CH₃)]Cl?",
        options: [
          "Diamminechlorido(methylamine)platinum(II) chloride",
          "Chloridodiammine(methylamine)platinum(II) chloride",
          "Diamminechloridomethylammineplatinum(IV) chloride",
          "Platinum(II) diamminechloridomethylamine chloride",
        ],
        correct: "A",
        topic: "IUPAC Nomenclature",
        explanation:
          "Ligands are listed alphabetically: ammine (di-), chlorido, methylamine (methanamine), followed by platinum(II) chloride.",
      },
      {
        text: "Write the formula for tetraammineaquachloridocobalt(III) chloride:",
        options: [
          "[Co(NH₃)₄(H₂O)Cl]Cl₂",
          "[Co(NH₃)₄(H₂O)Cl]Cl",
          "[Co(NH₃)₄(H₂O)Cl₂]Cl",
          "[Co(NH₃)₃(H₂O)Cl₂]Cl",
        ],
        correct: "A",
        topic: "Formula from IUPAC Name",
        explanation:
          "Co is +3, Cl⁻ inside is −1, NH₃ and H₂O are neutral, so complex cation has +2 charge requiring 2 Cl⁻ counter ions.",
      },
      {
        text: "Why is the prefix 'tris-' used instead of 'tri-' in [Co(en)₃]Cl₃?",
        options: [
          "Because 'en' is neutral",
          "Because the ligand name 'ethane-1,2-diamine' already contains a numerical prefix 'di'",
          "Because Co has +3 charge",
          "Because there are 3 chloride ions",
        ],
        correct: "B",
        topic: "IUPAC Nomenclature",
        explanation:
          "When a ligand name includes a numerical prefix (like ethane-1,2-diamine), bis-, tris-, tetrakis- are used with the ligand name in parentheses.",
      },
      {
        text: "What is the IUPAC name of [Ni(CO)₄]?",
        options: [
          "Tetracarbonylnickelate(0)",
          "Tetracarbonylnickel(0)",
          "Nickel tetracarbonyl(II)",
          "Tetracarbonylnickel(II)",
        ],
        correct: "B",
        topic: "IUPAC Nomenclature",
        explanation:
          "Neutral complex with CO (carbonyl) ligands and Ni in oxidation state 0: tetracarbonylnickel(0).",
      },
      {
        text: "What is the oxidation state of Fe in [Fe(H₂O)₅(NO)]SO₄ (brown ring complex)?",
        options: ["0", "+1", "+2", "+3"],
        correct: "B",
        topic: "Oxidation Number",
        explanation:
          "In the brown ring complex [Fe(H₂O)₅(NO)]²⁺, NO coordinates as NO⁺ (+1), making Fe's oxidation state +1 (x + 0 + 1 = +2 => x = +1).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u5-t2",
      slug: "class-12-chem-u5-t2-isomerism-in-complexes",
      title: "Class 12 Chemistry Unit 5 (Topic 2): Isomerism in Coordination Compounds",
      difficulty: "Intermediate",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 5", "Isomerism", "Stereoisomerism", "Topic Test"],
      topics: [
        "Geometrical Isomerism (cis/trans & fac/mer)",
        "Optical Isomerism & Chirality in Octahedral Complexes",
        "Linkage Isomerism",
        "Coordination, Ionisation & Solvate (Hydrate) Isomerism",
      ],
      description:
        "Master structural isomerism (linkage, coordination, ionisation, solvate) and stereoisomerism (cis/trans, fac/mer, optical activity) in CN=4 and CN=6 complexes.",
    },
    [
      {
        text: "Why do tetrahedral complexes of the type [MA₂B₂] NOT exhibit geometrical isomerism?",
        options: [
          "Tetrahedral complexes are always optically active",
          "All four positions around the central metal are equivalent with identical 109.5° bond angles",
          "Ligands rotate freely",
          "Coordination number 4 is unstable",
        ],
        correct: "B",
        topic: "Geometrical Isomerism",
        explanation:
          "In a tetrahedral geometry, the relative positions of any two unidentate ligands attached to the central atom are identical, so cis/trans isomers do not exist.",
      },
      {
        text: "Which square planar complex exhibits cis-trans isomerism, with its cis-isomer used as the anticancer drug cisplatin?",
        options: [
          "[Pt(NH₃)₃Cl]⁺",
          "[Pt(NH₃)₂Cl₂]",
          "[Ni(CO)₄]",
          "[PtCl₄]²⁻",
        ],
        correct: "B",
        topic: "Geometrical Isomerism",
        explanation:
          "Square planar [MA₂X₂] complexes like [Pt(NH₃)₂Cl₂] show cis and trans isomers; cis-[Pt(NH₃)₂Cl₂] is cisplatin.",
      },
      {
        text: "How many geometrical isomers are possible for a square planar complex [Mabcd] with four different unidentate ligands?",
        options: ["2", "3", "4", "6"],
        correct: "B",
        topic: "Geometrical Isomerism",
        explanation:
          "Fixing ligand 'a' at one position, any of b, c, or d can be placed trans to 'a', yielding 3 distinct geometrical isomers.",
      },
      {
        text: "Facial (fac) and meridional (mer) isomerism is exhibited by octahedral complexes of the general formula:",
        options: ["[MA₄B₂]", "[MA₃B₃]", "[M(AA)₃]", "[MA₅B]"],
        correct: "B",
        topic: "fac-mer Isomerism",
        explanation:
          "Octahedral [MA₃B₃] complexes (like [Co(NH₃)₃(NO₂)₃]) show fac (three identical ligands on one triangular face) and mer (around a meridian) isomers.",
      },
      {
        text: "Which isomer of [Co(en)₂Cl₂]⁺ is optically active (chiral)?",
        options: [
          "trans-[Co(en)₂Cl₂]⁺",
          "cis-[Co(en)₂Cl₂]⁺",
          "Both cis and trans",
          "Neither cis nor trans",
        ],
        correct: "B",
        topic: "Optical Isomerism",
        explanation:
          "trans-[Co(en)₂Cl₂]⁺ has a plane of symmetry (optically inactive), whereas cis-[Co(en)₂Cl₂]⁺ lacks symmetry and exists as d and l enantiomers.",
      },
      {
        text: "How many stereoisomers (including optical isomers) exist for [Co(en)₃]³⁺?",
        options: ["1", "2 (a pair of d/l enantiomers)", "3", "4"],
        correct: "B",
        topic: "Optical Isomerism",
        explanation:
          "[Co(en)₃]³⁺ has no geometrical isomers, but it is chiral and exists as two non-superimposable mirror images (d and l).",
      },
      {
        text: "[Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅(ONO)]Cl₂ are examples of:",
        options: [
          "Ionisation isomerism",
          "Linkage isomerism",
          "Coordination isomerism",
          "Solvate isomerism",
        ],
        correct: "B",
        topic: "Linkage Isomerism",
        explanation:
          "NO₂⁻ is an ambidentate ligand binding via N (nitro, yellow) or via O (nitrito, red), giving linkage isomers.",
      },
      {
        text: "[Co(NH₃)₅(SO₄)]Br and [Co(NH₃)₅Br]SO₄ are examples of:",
        options: [
          "Linkage isomerism",
          "Ionisation isomerism",
          "Coordination isomerism",
          "Geometrical isomerism",
        ],
        correct: "B",
        topic: "Ionisation Isomerism",
        explanation:
          "They yield different ions in aqueous solution: the first gives Br⁻ (cream AgBr with AgNO₃) and the second gives SO₄²⁻ (white BaSO₄ with BaCl₂).",
      },
      {
        text: "[Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆] are examples of:",
        options: [
          "Ionisation isomerism",
          "Coordination isomerism",
          "Solvate isomerism",
          "Linkage isomerism",
        ],
        correct: "B",
        topic: "Coordination Isomerism",
        explanation:
          "Coordination isomerism arises from interchange of ligands between cationic and anionic entities of different metal ions.",
      },
      {
        text: "[Cr(H₂O)₆]Cl₃ (violet) and [Cr(H₂O)₅Cl]Cl₂·H₂O (grey-green) are examples of:",
        options: [
          "Linkage isomerism",
          "Solvate (hydrate) isomerism",
          "Coordination isomerism",
          "Optical isomerism",
        ],
        correct: "B",
        topic: "Solvate Isomerism",
        explanation:
          "They differ in whether water molecules are directly coordinated as ligands or present as free solvent molecules in the crystal lattice.",
      },
      {
        text: "Why is [Pt(NH₃)₂Cl₂] able to show cis-trans isomerism while [NiCl₄]²⁻ cannot?",
        options: [
          "[Pt(NH₃)₂Cl₂] is square planar whereas [NiCl₄]²⁻ is tetrahedral (and also homoleptic)",
          "Pt has larger atomic mass",
          "Ni²⁺ has d⁸ configuration",
          "Cl⁻ is an ambidentate ligand",
        ],
        correct: "A",
        topic: "Geometrical Isomerism",
        explanation:
          "Square planar [MA₂B₂] has distinct cis (90°) and trans (180°) positions, whereas tetrahedral geometry does not.",
      },
      {
        text: "Which of the following complexes does NOT show optical isomerism?",
        options: [
          "[Cr(ox)₃]³⁻",
          "cis-[PtCl₂(en)₂]²⁺",
          "trans-[Co(en)₂Cl₂]⁺",
          "[Co(en)₃]³⁺",
        ],
        correct: "C",
        topic: "Optical Isomerism",
        explanation:
          "trans-[Co(en)₂Cl₂]⁺ possesses planes and a centre of symmetry, making it superimposable on its mirror image (achiral).",
      },
      {
        text: "How many ions are produced in aqueous solution from 1 mole of [Cr(H₂O)₄Cl₂]Cl·2H₂O?",
        options: ["1", "2", "3", "4"],
        correct: "B",
        topic: "Solvate Isomerism",
        explanation:
          "It ionises into 1 [Cr(H₂O)₄Cl₂]⁺ cation and 1 Cl⁻ anion, giving 2 ions per formula unit.",
      },
      {
        text: "Which complex can show BOTH geometrical isomerism and linkage isomerism?",
        options: [
          "[Co(NH₃)₆]Cl₃",
          "[Co(NH₃)₄(NO₂)₂]Cl",
          "[Co(en)₃]Cl₃",
          "[Fe(CN)₆]⁴⁻",
        ],
        correct: "B",
        topic: "Combined Isomerism",
        explanation:
          "[Co(NH₃)₄(NO₂)₂]Cl is of type [MA₄B₂] (cis/trans geometrical isomerism) and contains ambidentate NO₂⁻ (linkage isomerism).",
      },
      {
        text: "Why is optical isomerism very rare in square planar complexes?",
        options: [
          "They always have coordination number 6",
          "The molecular plane itself acts as a plane of symmetry (unless chiral ligands are present)",
          "They are always diamagnetic",
          "They are always colourless",
        ],
        correct: "B",
        topic: "Optical Isomerism",
        explanation:
          "All four donor atoms and the metal lie in a single plane, which is a plane of symmetry for simple unidentate/symmetric ligands.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u5-t3",
      slug: "class-12-chem-u5-t3-vbt-cft-carbonyls",
      title: "Class 12 Chemistry Unit 5 (Topic 3): VBT, Crystal Field Theory & Metal Carbonyls",
      difficulty: "Advanced",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 5", "CFT", "VBT", "Metal Carbonyls", "Topic Test"],
      topics: [
        "Valence Bond Theory (Inner vs Outer Orbital Complexes)",
        "Magnetic Behaviour & Hybridisation ([Ni(CN)₄]²⁻ vs [NiCl₄]²⁻)",
        "Crystal Field Splitting in Octahedral (Δ_o) & Tetrahedral (Δ_t) Fields",
        "Spectrochemical Series, High/Low Spin & Colour of Complexes",
        "Metal Carbonyls & Synergic Bonding",
      ],
      description:
        "Advanced Unit 5 topic test covering VBT hybridisation, Crystal Field Theory (Δ_o, Δ_t, pairing energy, colour), spectrochemical series, and π-backbonding in metal carbonyls.",
    },
    [
      {
        text: "According to Valence Bond Theory, what is the hybridisation and magnetic behaviour of [Co(NH₃)₆]³⁺ and [CoF₆]³⁻ respectively? (Co³⁺ = 3d⁶)",
        options: [
          "Both sp³d² paramagnetic",
          "[Co(NH₃)₆]³⁺ is d²sp³ diamagnetic; [CoF₆]³⁻ is sp³d² paramagnetic (4 unpaired e⁻)",
          "[Co(NH₃)₆]³⁺ is sp³d² paramagnetic; [CoF₆]³⁻ is d²sp³ diamagnetic",
          "Both d²sp³ diamagnetic",
        ],
        correct: "B",
        topic: "Valence Bond Theory",
        explanation:
          "NH₃ is strong-field, pairing 3d⁶ electrons to give inner-orbital d²sp³ diamagnetic complex; F⁻ is weak-field, giving outer-orbital sp³d² paramagnetic complex.",
      },
      {
        text: "What are the geometries and magnetic properties of [Ni(CN)₄]²⁻ and [NiCl₄]²⁻?",
        options: [
          "[Ni(CN)₄]²⁻ is tetrahedral paramagnetic; [NiCl₄]²⁻ is square planar diamagnetic",
          "[Ni(CN)₄]²⁻ is square planar (dsp²) diamagnetic; [NiCl₄]²⁻ is tetrahedral (sp³) paramagnetic",
          "Both are square planar diamagnetic",
          "Both are tetrahedral paramagnetic",
        ],
        correct: "B",
        topic: "Valence Bond Theory",
        explanation:
          "Ni²⁺ is 3d⁸. Strong-field CN⁻ pairs the 2 unpaired electrons giving dsp² square planar diamagnetic; weak-field Cl⁻ leaves 2 unpaired electrons giving sp³ tetrahedral paramagnetic.",
      },
      {
        text: "In an octahedral crystal field, the five degenerate d-orbitals split into:",
        options: [
          "Higher energy t₂g (d_xy, d_yz, d_xz) and lower energy e_g (d_x²−y², d_z²)",
          "Higher energy e_g (d_x²−y², d_z²) and lower energy t₂g (d_xy, d_yz, d_xz)",
          "Five non-degenerate levels",
          "Lower energy d_z² and higher energy d_xy only",
        ],
        correct: "B",
        topic: "Crystal Field Theory",
        explanation:
          "In an octahedral field, ligands approach along x, y, z axes, repelling e_g orbitals (+3/5 Δ_o) more than t₂g orbitals (−2/5 Δ_o).",
      },
      {
        text: "What is the relationship between tetrahedral crystal field splitting energy (Δ_t) and octahedral splitting energy (Δ_o) for the same metal and ligands?",
        options: [
          "Δ_t = (9/4) Δ_o",
          "Δ_t = (4/9) Δ_o",
          "Δ_t = (1/2) Δ_o",
          "Δ_t = (2/3) Δ_o",
        ],
        correct: "B",
        topic: "Tetrahedral Splitting",
        explanation:
          "Because there are 4 ligands instead of 6 and none point directly at the d-orbitals, Δ_t = (4/9) Δ_o.",
      },
      {
        text: "Why are tetrahedral complexes almost always high-spin?",
        options: [
          "Δ_t is very large",
          "Δ_t = (4/9) Δ_o is rarely large enough to overcome pairing energy P",
          "Tetrahedral complexes have no e_g orbitals",
          "Ligands do not interact in tetrahedral geometry",
        ],
        correct: "B",
        topic: "Tetrahedral Splitting",
        explanation:
          "Since Δ_t is less than half of Δ_o, Δ_t < P for almost all ligands, favouring high-spin configurations.",
      },
      {
        text: "Which of the following correctly orders ligands in increasing field strength (Spectrochemical Series)?",
        options: [
          "CO < CN⁻ < NH₃ < H₂O < F⁻ < Cl⁻",
          "I⁻ < Br⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < en < CN⁻ < CO",
          "F⁻ < Cl⁻ < Br⁻ < I⁻ < H₂O < NH₃ < CO",
          "H₂O < NH₃ < Cl⁻ < CN⁻ < CO",
        ],
        correct: "B",
        topic: "Spectrochemical Series",
        explanation:
          "NCERT spectrochemical series: I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < edta⁴⁻ < NH₃ < en < CN⁻ < CO.",
      },
      {
        text: "For a d⁴ ion in an octahedral field, if Δ_o < P (weak field ligand), the electronic configuration is:",
        options: [
          "t₂g⁴ e_g⁰ (low spin)",
          "t₂g³ e_g¹ (high spin)",
          "t₂g² e_g²",
          "t₂g⁰ e_g⁴",
        ],
        correct: "B",
        topic: "Electronic Configuration in CFT",
        explanation:
          "When Δ_o < P, it costs less energy to promote the 4th electron to e_g than to pair it in t₂g, giving high-spin t₂g³ e_g¹.",
      },
      {
        text: "What is the Crystal Field Stabilisation Energy (CFSE) for a high-spin d⁵ octahedral complex (ignoring pairing energy)?",
        options: ["−2.0 Δ_o", "−0.4 Δ_o", "0 Δ_o", "−1.2 Δ_o"],
        correct: "C",
        topic: "CFSE",
        explanation:
          "High-spin d⁵ is t₂g³ e_g². CFSE = 3(−0.4 Δ_o) + 2(+0.6 Δ_o) = −1.2 Δ_o + 1.2 Δ_o = 0.",
      },
      {
        text: "Why is [Ti(H₂O)₆]³⁺ violet-coloured in aqueous solution, whereas anhydrous TiCl₃ or [Ti(H₂O)₆]³⁺ on heating loses water and becomes colourless?",
        options: [
          "Heating oxidises Ti³⁺ to Ti⁴⁺",
          "Without water ligands there is no crystal field splitting (Δ_o), so no d–d transition occurs",
          "H₂O absorbs violet light directly",
          "Ti³⁺ becomes diamagnetic",
        ],
        correct: "B",
        topic: "Colour of Complexes",
        explanation:
          "In [Ti(H₂O)₆]³⁺ (d¹), an electron excites from t₂g to e_g absorbing blue-green light (~500 nm), appearing violet. Removing H₂O removes crystal field splitting.",
      },
      {
        text: "Arrange [Ni(H₂O)₆]²⁺, [Ni(H₂O)₄(en)]²⁺, and [Ni(en)₃]²⁺ in increasing order of Δ_o (and energy of light absorbed):",
        options: [
          "[Ni(en)₃]²⁺ < [Ni(H₂O)₄(en)]²⁺ < [Ni(H₂O)₆]²⁺",
          "[Ni(H₂O)₆]²⁺ < [Ni(H₂O)₄(en)]²⁺ < [Ni(en)₃]²⁺",
          "All have identical Δ_o",
          "[Ni(H₂O)₄(en)]²⁺ < [Ni(H₂O)₆]²⁺ < [Ni(en)₃]²⁺",
        ],
        correct: "B",
        topic: "Spectrochemical Series & Colour",
        explanation:
          "Since en is a stronger-field ligand than H₂O, replacing H₂O stepwise with en progressively increases Δ_o.",
      },
      {
        text: "In metal carbonyls (like Ni(CO)₄, Fe(CO)₅), the M–C bond possesses both σ and π character. How does the π-bond form?",
        options: [
          "Donation of lone pair from CO to empty metal d-orbital",
          "Donation of electrons from filled metal d-orbital into vacant antibonding π* orbital of CO (synergic bonding)",
          "Overlap of two s-orbitals",
          "Ionic attraction between M⁺ and CO⁻",
        ],
        correct: "B",
        topic: "Metal Carbonyls",
        explanation:
          "M→C π-backbonding occurs when a filled metal d-orbital donates electron density into the vacant π* antibonding orbital of CO, strengthening M–C bonding (synergic effect).",
      },
      {
        text: "What are the geometries of Fe(CO)₅ and Cr(CO)₆ respectively?",
        options: [
          "Fe(CO)₅: square pyramidal; Cr(CO)₆: tetrahedral",
          "Fe(CO)₅: trigonal bipyramidal; Cr(CO)₆: octahedral",
          "Fe(CO)₅: octahedral; Cr(CO)₆: trigonal bipyramidal",
          "Both are square planar",
        ],
        correct: "B",
        topic: "Metal Carbonyls",
        explanation:
          "Fe(CO)₅ (CN=5) is trigonal bipyramidal; Cr(CO)₆ (CN=6) is octahedral; Ni(CO)₄ (CN=4) is tetrahedral.",
      },
      {
        text: "In [Fe(CN)₆]⁴⁻, Fe²⁺ has 3d⁶ configuration. How many unpaired electrons does it have, and what is its spin-only magnetic moment?",
        options: [
          "4 unpaired e⁻; 4.90 BM",
          "0 unpaired e⁻; 0 BM (diamagnetic)",
          "2 unpaired e⁻; 2.84 BM",
          "5 unpaired e⁻; 5.92 BM",
        ],
        correct: "B",
        topic: "Magnetic Properties",
        explanation:
          "CN⁻ is a strong-field ligand (Δ_o > P), pairing all six electrons in t₂g (t₂g⁶ e_g⁰), leaving 0 unpaired electrons.",
      },
      {
        text: "Why is [Fe(H₂O)₆]³⁺ strongly paramagnetic (5 unpaired e⁻) while [Fe(CN)₆]³⁻ is weakly paramagnetic (1 unpaired e⁻)?",
        options: [
          "Fe has different oxidation states in the two complexes",
          "H₂O is a weak-field ligand (high spin t₂g³ e_g²), whereas CN⁻ is a strong-field ligand (low spin t₂g⁵ e_g⁰)",
          "CN⁻ oxidises Fe³⁺ to Fe⁴⁺",
          "[Fe(CN)₆]³⁻ is tetrahedral",
        ],
        correct: "B",
        topic: "CFT & Magnetic Properties",
        explanation:
          "Both contain Fe³⁺ (d⁵). Weak-field H₂O gives 5 unpaired electrons; strong-field CN⁻ pairs 4 of them, leaving 1 unpaired electron.",
      },
      {
        text: "Which complex has a bridging CO group in addition to a metal–metal bond?",
        options: ["Ni(CO)₄", "Fe(CO)₅", "Co₂(CO)₈", "Cr(CO)₆"],
        correct: "C",
        topic: "Metal Carbonyls",
        explanation:
          "Co₂(CO)₈ contains a Co–Co bond and two bridging CO groups (whereas Mn₂(CO)₁₀ has only a Mn–Mn bond and terminal COs).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u5-full",
      slug: "class-12-chem-u5-chapter-full-coordination-compounds",
      title: "Class 12 Chemistry Unit 5 Chapter Test: Coordination Compounds (Complete NCERT)",
      difficulty: "Intermediate",
      durationMinutes: 40,
      tags: ["Class 12 Chemistry", "Unit 5", "Coordination Compounds", "Chapter Test", "NCERT"],
      topics: [
        "Werner's Theory & Coordination Entities",
        "Ligands, Chelation & IUPAC Nomenclature",
        "Structural & Stereoisomerism",
        "Valence Bond Theory & Crystal Field Theory",
        "Metal Carbonyls & Biological/Industrial Applications",
      ],
      description:
        "Complete 25-question NCERT Unit 5 chapter test covering nomenclature, isomerism, VBT/CFT magnetic & spectral properties, carbonyls, and real-world applications.",
    },
    [
      {
        text: "A coordination compound CrCl₃·4H₂O precipitates 1 mole of AgCl per mole of compound with excess AgNO₃. What is its structural formula and secondary valency of Cr?",
        options: [
          "[Cr(H₂O)₄Cl₂]Cl; secondary valency = 6",
          "[Cr(H₂O)₃Cl₃]·H₂O; secondary valency = 6",
          "[Cr(H₂O)₄Cl]Cl₂; secondary valency = 5",
          "[Cr(H₂O)₂Cl₃]·2H₂O; secondary valency = 5",
        ],
        correct: "A",
        topic: "Werner's Theory",
        explanation:
          "1 mol AgCl indicates 1 ionisable Cl⁻ outside the sphere, so 2 Cl⁻ and 4 H₂O are coordinated inside: [Cr(H₂O)₄Cl₂]Cl (CN = 6).",
      },
      {
        text: "Which of the following ligands is a bidentate (didendate) ligand?",
        options: ["CN⁻", "H₂O", "C₂O₄²⁻ (oxalate)", "NH₃"],
        correct: "C",
        topic: "Ligands",
        explanation:
          "Oxalate ion (C₂O₄²⁻) coordinates through two oxygen donor atoms simultaneously, making it a bidentate ligand.",
      },
      {
        text: "What is the IUPAC name of [Co(NH₃)₄(H₂O)Cl]Cl₂?",
        options: [
          "Tetraammineaquachloridocobalt(III) chloride",
          "Aquatetraamminechloridocobalt(III) chloride",
          "Tetraammineaquachloridocobalt(II) dichloride",
          "Chloridotetraammineaquacobalt(III) chloride",
        ],
        correct: "A",
        topic: "IUPAC Nomenclature",
        explanation:
          "Alphabetical order of ligands: ammine (tetra-), aqua, chlorido, followed by cobalt(III) chloride.",
      },
      {
        text: "What is the IUPAC name of K₂[Zn(OH)₄]?",
        options: [
          "Potassium tetrahydroxozinc(II)",
          "Potassium tetrahydroxidozincate(II)",
          "Dipotassium tetrahydroxidozincate(II)",
          "Potassium tetrahydroxidozincate(IV)",
        ],
        correct: "B",
        topic: "IUPAC Nomenclature",
        explanation:
          "Anionic ligand OH⁻ is named hydroxido, anionic metal is zincate(II), and counter cation K⁺ needs no numerical prefix.",
      },
      {
        text: "Write the formula for Iron(III) hexacyanidoferrate(II) (Prussian blue):",
        options: [
          "Fe₃[Fe(CN)₆]₂",
          "Fe₄[Fe(CN)₆]₃",
          "Fe₂[Fe(CN)₆]",
          "Fe[Fe(CN)₆]",
        ],
        correct: "B",
        topic: "Formula Writing",
        explanation:
          "Fe³⁺ (+3) and [Fe(CN)₆]⁴⁻ (−4) balance charges in a 4:3 ratio: Fe₄[Fe(CN)₆]₃.",
      },
      {
        text: "How many geometrical isomers are possible for [Pt(NH₃)(Br)(Cl)(py)]?",
        options: ["2", "3", "4", "6"],
        correct: "B",
        topic: "Geometrical Isomerism",
        explanation:
          "Square planar [Mabcd] forms 3 geometrical isomers (each of Br, Cl, py can be trans to NH₃).",
      },
      {
        text: "Which complex exhibits facial (fac) and meridional (mer) isomerism?",
        options: [
          "[Co(NH₃)₅Cl]²⁺",
          "[Co(NH₃)₃(NO₂)₃]",
          "[Co(NH₃)₄Cl₂]⁺",
          "[Co(en)₃]³⁺",
        ],
        correct: "B",
        topic: "fac-mer Isomerism",
        explanation:
          "Octahedral [MA₃B₃] type complexes such as [Co(NH₃)₃(NO₂)₃] show fac and mer isomerism.",
      },
      {
        text: "[Pt(NH₃)₄][PtCl₄] and [Pt(NH₃)₃Cl][Pt(NH₃)Cl₃] are examples of:",
        options: [
          "Linkage isomerism",
          "Coordination isomerism",
          "Ionisation isomerism",
          "Solvate isomerism",
        ],
        correct: "B",
        topic: "Structural Isomerism",
        explanation:
          "Ligands are interchanged between the cationic and anionic coordination spheres.",
      },
      {
        text: "Which of the following complexes is optically active?",
        options: [
          "trans-[Co(en)₂Cl₂]⁺",
          "cis-[Co(NH₃)₄Cl₂]⁺",
          "cis-[Cr(ox)₂Cl₂]³⁻",
          "[Ni(CO)₄]",
        ],
        correct: "C",
        topic: "Optical Isomerism",
        explanation:
          "cis-[Cr(ox)₂Cl₂]³⁻ (like cis-[Co(en)₂Cl₂]⁺) has type [M(AA)₂X₂] cis, which is chiral and optically active.",
      },
      {
        text: "What is the hybridisation and magnetic moment of [MnBr₄]²⁻? (Mn²⁺ = 3d⁵, Br⁻ is weak field)",
        options: [
          "dsp², 0 BM",
          "sp³, 5.92 BM",
          "sp³d², 5.92 BM",
          "d²sp³, 1.73 BM",
        ],
        correct: "B",
        topic: "VBT & Magnetic Moment",
        explanation:
          "CN = 4 with weak-field Br⁻ gives sp³ tetrahedral geometry with 5 unpaired electrons, μ = √35 = 5.92 BM.",
      },
      {
        text: "Among [Ni(CO)₄], [Ni(CN)₄]²⁻, and [NiCl₄]²⁻, which ones are diamagnetic?",
        options: [
          "[Ni(CO)₄] and [Ni(CN)₄]²⁻ only",
          "[NiCl₄]²⁻ only",
          "All three",
          "[Ni(CN)₄]²⁻ and [NiCl₄]²⁻ only",
        ],
        correct: "A",
        topic: "Magnetic Properties",
        explanation:
          "In [Ni(CO)₄], Ni(0) is 3d¹⁰ (paired, sp³). In [Ni(CN)₄]²⁻, Ni²⁺ is 3d⁸ paired by CN⁻ (dsp²). [NiCl₄]²⁻ is paramagnetic (2 unpaired e⁻).",
      },
      {
        text: "Which of the following is an outer-orbital (sp³d²) paramagnetic complex?",
        options: [
          "[Co(NH₃)₆]³⁺",
          "[Fe(CN)₆]⁴⁻",
          "[Ni(NH₃)₆]²⁺",
          "[Cr(CN)₆]³⁻",
        ],
        correct: "C",
        topic: "Inner vs Outer Orbital",
        explanation:
          "Ni²⁺ (3d⁸) has 2 unpaired electrons and only one vacant 3d orbital even if paired, so octahedral [Ni(NH₃)₆]²⁺ must use outer 4d orbitals (sp³d²).",
      },
      {
        text: "According to Crystal Field Theory, the energy gap between t₂g and e_g orbitals in an octahedral complex is denoted Δ_o. Relative to the barycentre, the energy of e_g and t₂g orbitals are:",
        options: [
          "e_g: +0.6 Δ_o, t₂g: −0.4 Δ_o",
          "e_g: +0.4 Δ_o, t₂g: −0.6 Δ_o",
          "e_g: +0.5 Δ_o, t₂g: −0.5 Δ_o",
          "e_g: +1.0 Δ_o, t₂g: 0",
        ],
        correct: "A",
        topic: "Crystal Field Splitting",
        explanation:
          "The two e_g orbitals are raised by +3/5 Δ_o (+0.6 Δ_o) and the three t₂g orbitals are lowered by −2/5 Δ_o (−0.4 Δ_o).",
      },
      {
        text: "Why is [Co(NH₃)₆]³⁺ yellow-orange while [Co(H₂O)₆]³⁺ is blue?",
        options: [
          "NH₃ has a larger Δ_o than H₂O, so [Co(NH₃)₆]³⁺ absorbs higher-energy (blue/violet) light and transmits yellow-orange",
          "H₂O is a stronger-field ligand than NH₃",
          "Co is in +2 state in [Co(H₂O)₆]³⁺",
          "Both absorb the same wavelength",
        ],
        correct: "A",
        topic: "Colour & Spectrochemical Series",
        explanation:
          "Stronger ligand NH₃ gives larger Δ_o, shifting absorption to shorter wavelength (blue), so the complementary transmitted colour is yellow-orange.",
      },
      {
        text: "Which coordination compound is used to estimate the hardness of water (Ca²⁺ and Mg²⁺ ions) by simple titration?",
        options: [
          "Cisplatin",
          "Na₂EDTA",
          "Potassium ferrocyanide",
          "Wilkinson's catalyst",
        ],
        correct: "B",
        topic: "Applications",
        explanation:
          "Ca²⁺ and Mg²⁺ form stable 1:1 chelate complexes with EDTA, enabling volumetric determination of water hardness.",
      },
      {
        text: "In black-and-white photography, unexposed AgBr is washed away using sodium thiosulphate (hypo) by forming which soluble complex?",
        options: [
          "[Ag(NH₃)₂]⁺",
          "[Ag(S₂O₃)₂]³⁻",
          "[Ag(CN)₂]⁻",
          "[AgCl₂]⁻",
        ],
        correct: "B",
        topic: "Applications",
        explanation:
          "AgBr dissolves in Na₂S₂O₃ to form the soluble complex ion [Ag(S₂O₃)₂]³⁻.",
      },
      {
        text: "Which metal is present in Chlorophyll, Haemoglobin, and Vitamin B₁₂ respectively?",
        options: [
          "Fe, Mg, Co",
          "Mg, Fe, Co",
          "Co, Fe, Mg",
          "Mg, Cu, Fe",
        ],
        correct: "B",
        topic: "Biological Complexes",
        explanation:
          "Chlorophyll is a coordination compound of Magnesium, Haemoglobin of Iron, and Vitamin B₁₂ (cyanocobalamin) of Cobalt.",
      },
      {
        text: "Wilkinson's catalyst, used for hydrogenation of alkenes, is:",
        options: [
          "[(Ph₃P)₃RhCl]",
          "[Pt(NH₃)₂Cl₂]",
          "[Ni(CO)₄]",
          "[Fe(C₅H₅)₂]",
        ],
        correct: "A",
        topic: "Catalytic Applications",
        explanation:
          "Wilkinson catalyst [(Ph₃P)₃RhCl] is a homogeneous rhodium complex used in alkene hydrogenation.",
      },
      {
        text: "In the extraction of gold and silver, the metal is leached with dilute NaCN in the presence of air to form which soluble complex?",
        options: [
          "[Au(CN)₂]⁻ and [Ag(CN)₂]⁻",
          "[Au(CN)₄]⁻ and [Ag(CN)₄]³⁻",
          "[Au(NH₃)₂]⁺ and [Ag(NH₃)₂]⁺",
          "[AuCl₄]⁻ and [AgCl₂]⁻",
        ],
        correct: "A",
        topic: "Metallurgical Applications",
        explanation:
          "Au and Ag dissolve in cyanide solution in presence of O₂ to form dicyanidoaurate(I) [Au(CN)₂]⁻ and dicyanidoargentate(I) [Ag(CN)₂]⁻, later displaced by Zn.",
      },
      {
        text: "Which chelating ligand is used in medicine to treat lead poisoning?",
        options: ["Dimethylglyoxime", "EDTA", "D-penicillamine", "Desferrioxamine B"],
        correct: "B",
        topic: "Medical Applications",
        explanation:
          "EDTA forms a soluble, non-toxic chelate with Pb²⁺ excreted in urine; D-penicillamine and desferrioxamine B remove excess Cu and Fe respectively.",
      },
      {
        text: "In metal carbonyls, as M→CO π-backbonding increases, the C–O bond order and C–O stretching frequency:",
        options: [
          "Increase",
          "Decrease",
          "Remain unchanged",
          "C–O bond order increases while M–C bond order decreases",
        ],
        correct: "B",
        topic: "Metal Carbonyls",
        explanation:
          "Back-donation populates the π* antibonding orbital of CO, weakening the C–O bond (lowering its bond order and stretching frequency) while strengthening M–C.",
      },
      {
        text: "What is the coordination number of Fe in [Fe(C₂O₄)₃]³⁻?",
        options: ["3", "4", "6", "8"],
        correct: "C",
        topic: "Coordination Number",
        explanation:
          "Each oxalate ion (C₂O₄²⁻) is bidentate, so three oxalate ions occupy 3 × 2 = 6 coordination sites.",
      },
      {
        text: "Which of the following is a limitation of Valence Bond Theory (VBT) in coordination compounds?",
        options: [
          "It cannot predict geometry of complexes",
          "It does not explain colour/electronic spectra and cannot distinguish weak vs strong ligands quantitatively",
          "It cannot explain magnetic moments",
          "It applies only to s-block elements",
        ],
        correct: "B",
        topic: "Limitations of VBT",
        explanation:
          "VBT involves several assumptions, gives no quantitative interpretation of magnetic data, and fails to explain absorption spectra/colour or relative stabilities.",
      },
      {
        text: "For a d⁶ ion in a strong-field octahedral complex (Δ_o > P), what is the electronic configuration?",
        options: ["t₂g⁴ e_g²", "t₂g⁶ e_g⁰", "t₂g⁵ e_g¹", "t₂g³ e_g³"],
        correct: "B",
        topic: "CFT Electronic Configuration",
        explanation:
          "When Δ_o > P, all 6 electrons pair up in the lower-energy t₂g orbitals (t₂g⁶ e_g⁰), making the complex diamagnetic.",
      },
      {
        text: "Why is Ni(CO)₄ diamagnetic while [Ni(H₂O)₆]²⁺ is paramagnetic?",
        options: [
          "In Ni(CO)₄, Ni is in 0 oxidation state (3d¹⁰ after 4s→3d pairing by CO); in [Ni(H₂O)₆]²⁺, Ni²⁺ is 3d⁸ with 2 unpaired electrons",
          "Ni(CO)₄ is square planar",
          "H₂O is a stronger-field ligand than CO",
          "Ni²⁺ has 10 d-electrons",
        ],
        correct: "A",
        topic: "VBT & CFT",
        explanation:
          "CO forces Ni(0)'s 4s² electrons into 3d to give 3d¹⁰ (sp³, 0 unpaired e⁻), whereas Ni²⁺ in [Ni(H₂O)₆]²⁺ has 3d⁸ (t₂g⁶ e_g², 2 unpaired e⁻).",
      },
    ]
  ),
];
