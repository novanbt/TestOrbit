import { buildSeedEntry, type SeedTestEntry } from "./types";

export const UNIT4_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "test-chem12-u4-t1",
      slug: "class-12-chem-u4-t1-dblock-properties-trends",
      title: "Class 12 Chemistry Unit 4 (Topic 1): d-Block Trends, Magnetic & Catalytic Properties",
      difficulty: "Intermediate",
      durationMinutes: 20,
      tags: ["Class 12 Chemistry", "Unit 4", "d-Block", "Transition Elements", "Topic Test"],
      topics: [
        "Electronic Configurations & Exceptions (Cr, Cu)",
        "Definition of Transition Elements (Zn, Cd, Hg)",
        "Atomic Radii, Enthalpy of Atomisation & Oxidation States",
        "Standard Electrode Potentials (E°)",
        "Magnetic Moment, Colour, Catalysis & Interstitial Compounds",
      ],
      description:
        "Focused NCERT Unit 4 topic test on 3d/4d/5d electronic configurations, physical and redox trends, spin-only magnetic moment, coloured ions, catalysis, and alloys.",
    },
    [
      {
        text: "Why are Zn, Cd, and Hg NOT regarded as transition elements according to IUPAC definition?",
        options: [
          "They are non-metals",
          "They have completely filled d¹⁰ configuration in both ground state and common +2 oxidation state",
          "They do not form alloys",
          "They have low boiling points",
        ],
        correct: "B",
        topic: "Transition Elements Definition",
        explanation:
          "A transition element must have incompletely filled d orbitals in its ground state or any common oxidation state. Zn, Cd, Hg have d¹⁰ in both.",
      },
      {
        text: "What is the ground-state outer electronic configuration of Chromium (Z = 24) and Copper (Z = 29)?",
        options: [
          "Cr: 3d⁴ 4s², Cu: 3d⁹ 4s²",
          "Cr: 3d⁵ 4s¹, Cu: 3d¹⁰ 4s¹",
          "Cr: 3d⁵ 4s², Cu: 3d¹⁰ 4s²",
          "Cr: 3d⁶ 4s⁰, Cu: 3d¹⁰ 4s¹",
        ],
        correct: "B",
        topic: "Electronic Configurations",
        explanation:
          "Half-filled (3d⁵) and completely filled (3d¹⁰) d subshells provide extra exchange-energy stability, giving Cr: [Ar]3d⁵4s¹ and Cu: [Ar]3d¹⁰4s¹.",
      },
      {
        text: "Why do Zirconium (4d) and Hafnium (5d) have almost identical atomic radii (160 pm and 159 pm) and very similar chemical properties?",
        options: [
          "Diagonal relationship",
          "Lanthanoid contraction",
          "Inert pair effect",
          "Equal nuclear charge",
        ],
        correct: "B",
        topic: "Atomic Radii & Lanthanoid Contraction",
        explanation:
          "Poor shielding by 4f electrons causes lanthanoid contraction, making 5d series radii nearly equal to 4d series radii.",
      },
      {
        text: "Which 3d transition element exhibits the highest number of oxidation states (from +2 up to +7)?",
        options: ["Chromium (Cr)", "Manganese (Mn)", "Iron (Fe)", "Vanadium (V)"],
        correct: "B",
        topic: "Oxidation States",
        explanation:
          "Manganese ([Ar]3d⁵4s²) shows oxidation states from +2 to +7 (+2, +3, +4, +5, +6, +7) because all seven 3d + 4s electrons can participate.",
      },
      {
        text: "Why is Cr²⁺ a strong reducing agent while Mn³⁺ is a strong oxidising agent, even though both have d⁴ configuration?",
        options: [
          "Cr²⁺ → Cr³⁺ gives stable half-filled t₂g³ configuration in water, while Mn³⁺ → Mn²⁺ gives stable half-filled d⁵ configuration",
          "Cr²⁺ has smaller radius than Mn³⁺",
          "Mn³⁺ has d⁵ configuration",
          "Cr³⁺ is unstable in aqueous medium",
        ],
        correct: "A",
        topic: "Electrode Potentials",
        explanation:
          "E°(Cr³⁺/Cr²⁺) is negative (−0.41 V) because d⁴ → d³ (half-filled t₂g³) is favoured; E°(Mn³⁺/Mn²⁺) is +1.57 V because d⁴ → d⁵ (half-filled d⁵) is favoured.",
      },
      {
        text: "Why does Copper have a positive standard reduction potential E°(Cu²⁺/Cu) = +0.34 V unlike other 3d metals?",
        options: [
          "Cu has the lowest ionisation enthalpy",
          "High enthalpy of atomisation and high ionisation enthalpy of Cu are not balanced by its hydration enthalpy",
          "Cu²⁺ has d¹⁰ configuration",
          "Cu does not react with oxygen",
        ],
        correct: "B",
        topic: "Electrode Potentials",
        explanation:
          "The large energy required to convert Cu(s) → Cu²⁺(g) is not compensated by the hydration enthalpy of Cu²⁺, resulting in E° = +0.34 V.",
      },
      {
        text: "Calculate the spin-only magnetic moment (in BM) of Fe²⁺ ion (Z = 26) in aqueous solution.",
        options: ["3.87 BM", "4.90 BM", "5.92 BM", "2.84 BM"],
        correct: "B",
        topic: "Magnetic Properties",
        explanation:
          "Fe²⁺ has [Ar]3d⁶ configuration with n = 4 unpaired electrons. μ = √(4(4+2)) = √24 ≈ 4.90 BM.",
      },
      {
        text: "Which of the following ions is colourless in aqueous solution?",
        options: ["Ti³⁺", "V³⁺", "Sc³⁺", "Cu²⁺"],
        correct: "C",
        topic: "Coloured Ions",
        explanation:
          "Sc³⁺ has [Ar]3d⁰ configuration (no d electrons for d–d transition), so it is colourless; Ti³⁺ (d¹), V³⁺ (d²), Cu²⁺ (d⁹) are coloured.",
      },
      {
        text: "Why are transition metals and their compounds widely used as catalysts (e.g., V₂O₅ in Contact process, Fe in Haber process)?",
        options: [
          "They have low melting points",
          "They can adopt multiple oxidation states and form surface complexes/adsorption intermediates",
          "They are diamagnetic",
          "They increase ΔH of reactions",
        ],
        correct: "B",
        topic: "Catalytic Properties",
        explanation:
          "Variable oxidation states and ability to form complexes/adsorb reactants on d-orbitals lower activation energy.",
      },
      {
        text: "Interstitial compounds (like TiC, Mn₄N, Fe₃H) are formed when small atoms (H, C, N) are trapped in crystal lattices of transition metals. Which property is characteristic of them?",
        options: [
          "Lower melting points than pure metals",
          "Very high melting points, extreme hardness, and retention of metallic conductivity",
          "High chemical reactivity with acids",
          "Non-conductive insulating behaviour",
        ],
        correct: "B",
        topic: "Interstitial Compounds",
        explanation:
          "Interstitial compounds have high melting points, are very hard, retain metallic conductivity, and are chemically inert.",
      },
      {
        text: "Which element in the 3d series has the lowest enthalpy of atomisation?",
        options: ["Scandium", "Iron", "Copper", "Zinc"],
        correct: "D",
        topic: "Enthalpy of Atomisation",
        explanation:
          "Zinc has completely filled 3d¹⁰ 4s² orbitals with no unpaired d-electrons for metallic bonding, giving it the lowest enthalpy of atomisation.",
      },
      {
        text: "Why is Cu⁺ unstable in aqueous solution and disproportionates to Cu²⁺ and Cu?",
        options: [
          "Cu⁺ is strongly paramagnetic",
          "Much more negative hydration enthalpy of Cu²⁺ compensates for the second ionisation enthalpy of Cu",
          "Cu⁺ has larger charge density than Cu²⁺",
          "Cu⁺ precipitates immediately as Cu(s)",
        ],
        correct: "B",
        topic: "Disproportionation",
        explanation:
          "2Cu⁺(aq) → Cu²⁺(aq) + Cu(s) is favourable because Δ_hyd H of Cu²⁺ is much more negative than that of Cu⁺.",
      },
      {
        text: "Which ion has the maximum spin-only magnetic moment among Cr³⁺, Mn²⁺, Fe²⁺, and Co²⁺?",
        options: ["Cr³⁺", "Mn²⁺", "Fe²⁺", "Co²⁺"],
        correct: "B",
        topic: "Magnetic Properties",
        explanation:
          "Mn²⁺ (3d⁵) has 5 unpaired electrons (μ = √35 = 5.92 BM), the maximum possible in d-orbitals.",
      },
      {
        text: "The highest oxidation state of a transition metal is generally stabilised by:",
        options: [
          "Iodine and Bromine",
          "Fluorine and Oxygen",
          "Hydrogen and Carbon",
          "Sulphur and Phosphorus",
        ],
        correct: "B",
        topic: "Oxides & Halides",
        explanation:
          "Fluorine and oxygen have small size and very high electronegativity (oxygen also forms multiple bonds pπ–dπ), stabilising high oxidation states (e.g., Mn₂O₇, CrO₃, VF₅).",
      },
      {
        text: "Why does V₂O₅ act as an amphoteric oxide while CrO is basic and Mn₂O₇ is acidic?",
        options: [
          "Oxides in lower oxidation states are basic, intermediate are amphoteric, and highest oxidation states are acidic",
          "V₂O₅ is ionic while CrO is covalent",
          "Mn₂O₇ is a gas at room temperature",
          "CrO contains Cr⁶⁺",
        ],
        correct: "A",
        topic: "Oxides",
        explanation:
          "As oxidation state of the transition metal increases, covalent character increases and oxides shift from basic (CrO, MnO) to amphoteric (V₂O₅, Cr₂O₃) to acidic (CrO₃, Mn₂O₇).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u4-t2",
      slug: "class-12-chem-u4-t2-dichromate-permanganate",
      title: "Class 12 Chemistry Unit 4 (Topic 2): K₂Cr₂O₇ & KMnO₄ Preparation and Reactions",
      difficulty: "Intermediate",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 4", "K2Cr2O7", "KMnO4", "Topic Test"],
      topics: [
        "Preparation of Potassium Dichromate from Chromite Ore",
        "Chromate–Dichromate pH Equilibrium & Structures",
        "Oxidising Reactions of K₂Cr₂O₇",
        "Preparation & Disproportionation of Manganate/Permanganate",
        "Oxidising Reactions of KMnO₄ in Acidic, Neutral & Alkaline Media",
      ],
      description:
        "Detailed NCERT Unit 4 test on potassium dichromate (K₂Cr₂O₇) and potassium permanganate (KMnO₄): industrial preparation, structures, pH equilibria, and redox stoichiometries.",
    },
    [
      {
        text: "Potassium dichromate is manufactured from chromite ore. What is the chemical formula of chromite ore?",
        options: ["Fe₂Cr₂O₄", "FeCr₂O₄", "K₂CrO₄", "Cr₂O₃"],
        correct: "B",
        topic: "Preparation of K₂Cr₂O₇",
        explanation:
          "Chromite ore is FeCr₂O₄ (FeO·Cr₂O₃), which is fused with Na₂CO₃ in free access of air to form Na₂CrO₄.",
      },
      {
        text: "In aqueous solution, chromate (CrO₄²⁻, yellow) and dichromate (Cr₂O₇²⁻, orange) are interconvertible depending on pH. On adding acid (H⁺):",
        options: [
          "Orange dichromate turns yellow chromate",
          "Yellow chromate converts to orange dichromate",
          "Cr³⁺ precipitates",
          "No colour change occurs",
        ],
        correct: "B",
        topic: "Chromate-Dichromate Equilibrium",
        explanation:
          "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O. Adding acid shifts equilibrium toward orange dichromate; adding base shifts it back to yellow chromate.",
      },
      {
        text: "What is the geometry of chromate ion (CrO₄²⁻) and the Cr–O–Cr bond angle in dichromate ion (Cr₂O₇²⁻)?",
        options: [
          "Square planar; 90°",
          "Tetrahedral; 126°",
          "Octahedral; 180°",
          "Trigonal planar; 120°",
        ],
        correct: "B",
        topic: "Structures",
        explanation:
          "CrO₄²⁻ is tetrahedral; Cr₂O₇²⁻ consists of two tetrahedra sharing one oxygen corner with a Cr–O–Cr bond angle of 126°.",
      },
      {
        text: "In acidic medium, 1 mole of Cr₂O₇²⁻ oxidises how many moles of Fe²⁺ to Fe³⁺?",
        options: ["2 moles", "3 moles", "6 moles", "5 moles"],
        correct: "C",
        topic: "Oxidising Action of K₂Cr₂O₇",
        explanation:
          "Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O. One mole of dichromate accepts 6 moles of electrons and oxidises 6 moles of Fe²⁺.",
      },
      {
        text: "When acidified potassium dichromate reacts with H₂S, what is H₂S oxidised to?",
        options: ["SO₂", "SO₄²⁻", "Elemental sulphur (S)", "H₂SO₃"],
        correct: "C",
        topic: "Oxidising Action of K₂Cr₂O₇",
        explanation:
          "Cr₂O₇²⁻ + 8H⁺ + 3H₂S → 2Cr³⁺ + 3S↓ + 7H₂O.",
      },
      {
        text: "Why is K₂Cr₂O₇ preferred over Na₂Cr₂O₇ as a primary standard in volumetric analysis?",
        options: [
          "K₂Cr₂O₇ is more soluble",
          "Na₂Cr₂O₇ is hygroscopic (absorbs moisture), whereas K₂Cr₂O₇ is non-hygroscopic",
          "K₂Cr₂O₇ has higher oxidation state",
          "Na₂Cr₂O₇ is colourless",
        ],
        correct: "B",
        topic: "K₂Cr₂O₇ Properties",
        explanation:
          "Sodium dichromate is deliquescent/hygroscopic, making accurate weighing difficult; potassium dichromate is anhydrous and non-hygroscopic.",
      },
      {
        text: "When MnO₂ is fused with KOH in the presence of air or KNO₃, it forms a dark green compound. Its formula is:",
        options: ["KMnO₄", "K₂MnO₄", "Mn₂O₃", "Mn(OH)₂"],
        correct: "B",
        topic: "Preparation of KMnO₄",
        explanation:
          "2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ (dark green potassium manganate) + 2H₂O.",
      },
      {
        text: "In neutral or acidic solution, manganate ion (MnO₄²⁻) undergoes disproportionation to form:",
        options: [
          "MnO₄⁻ and MnO₂",
          "Mn²⁺ and O₂",
          "Mn₂O₇ and MnO",
          "Mn(OH)₃ and MnO₂",
        ],
        correct: "A",
        topic: "Disproportionation of Manganate",
        explanation:
          "3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O.",
      },
      {
        text: "Why is KMnO₄ intensely purple and K₂Cr₂O₇ orange-red even though Mn(VII) and Cr(VI) have d⁰ configuration?",
        options: [
          "d–d transitions",
          "Ligand-to-metal charge transfer (LMCT) transitions",
          "Presence of unpaired f-electrons",
          "Fluorescence of K⁺ ions",
        ],
        correct: "B",
        topic: "Colour of Oxoanions",
        explanation:
          "Both Mn(VII) and Cr(VI) are d⁰, so colour arises from oxygen-to-metal charge transfer transitions rather than d–d transitions.",
      },
      {
        text: "What are the magnetic properties of manganate ion (MnO₄²⁻) and permanganate ion (MnO₄⁻)?",
        options: [
          "Both are diamagnetic",
          "MnO₄²⁻ is paramagnetic (1 unpaired e⁻); MnO₄⁻ is diamagnetic (0 unpaired e⁻)",
          "MnO₄²⁻ is diamagnetic; MnO₄⁻ is paramagnetic",
          "Both are paramagnetic",
        ],
        correct: "B",
        topic: "Magnetic Properties of Oxoanions",
        explanation:
          "In MnO₄²⁻, Mn is +6 (d¹, paramagnetic); in MnO₄⁻, Mn is +7 (d⁰, diamagnetic).",
      },
      {
        text: "In acidic medium, 1 mole of MnO₄⁻ oxidises how many moles of oxalate ion (C₂O₄²⁻) to CO₂?",
        options: ["1 mol", "2 mol", "2.5 mol", "5 mol"],
        correct: "C",
        topic: "Oxidising Action of KMnO₄",
        explanation:
          "2MnO₄⁻ + 16H⁺ + 5C₂O₄²⁻ → 2Mn²⁺ + 10CO₂ + 8H₂O. Thus 1 mol MnO₄⁻ oxidises 5/2 = 2.5 mol C₂O₄²⁻.",
      },
      {
        text: "In neutral or faintly alkaline solution, KMnO₄ oxidises iodide (I⁻) to:",
        options: ["I₂", "IO₃⁻ (iodate)", "IO⁻", "IO₄⁻"],
        correct: "B",
        topic: "Oxidising Action of KMnO₄",
        explanation:
          "In acidic medium I⁻ → I₂, whereas in neutral/faintly alkaline medium 2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻.",
      },
      {
        text: "In neutral or faintly alkaline medium, KMnO₄ oxidises thiosulphate (S₂O₃²⁻) almost quantitatively to:",
        options: ["S₄O₆²⁻", "SO₄²⁻", "S", "SO₂"],
        correct: "B",
        topic: "Oxidising Action of KMnO₄",
        explanation:
          "8MnO₄⁻ + 3S₂O₃²⁻ + H₂O → 8MnO₂ + 6SO₄²⁻ + 2OH⁻.",
      },
      {
        text: "Why is HCl NOT used to acidify KMnO₄ titrations?",
        options: [
          "HCl is too weak an acid",
          "KMnO₄ oxidises Cl⁻ from HCl to Cl₂ gas",
          "MnCl₂ is insoluble",
          "HCl precipitates KCl",
        ],
        correct: "B",
        topic: "KMnO₄ Titrations",
        explanation:
          "KMnO₄ has a higher reduction potential than Cl₂/Cl⁻ and oxidises HCl to Cl₂, causing titration errors; dilute H₂SO₄ is used instead.",
      },
      {
        text: "On heating solid KMnO₄ to 513 K, it decomposes to give:",
        options: [
          "K₂MnO₄, MnO₂, and O₂",
          "MnO, K₂O, and O₂",
          "Mn₂O₇ and KOH",
          "Mn₃O₄ and K₂O₂",
        ],
        correct: "A",
        topic: "Thermal Decomposition",
        explanation:
          "2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑ at 513 K.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u4-t3",
      slug: "class-12-chem-u4-t3-fblock-lanthanoids-actinoids",
      title: "Class 12 Chemistry Unit 4 (Topic 3): Lanthanoids & Actinoids (f-Block)",
      difficulty: "Beginner",
      durationMinutes: 20,
      tags: ["Class 12 Chemistry", "Unit 4", "f-Block", "Lanthanoids", "Actinoids"],
      topics: [
        "Electronic Configurations of Lanthanoids & Actinoids",
        "Lanthanoid Contraction & Its Consequences",
        "Oxidation States (Ce⁴⁺, Eu²⁺, Actinoid Range)",
        "Mischmetall & Uses of f-Block Elements",
        "Comparison of Lanthanoids vs Actinoids",
      ],
      description:
        "Topic test on NCERT Unit 4 f-block elements: lanthanoid contraction, oxidation states (+3, Ce⁴⁺, Eu²⁺), actinoid chemistry, mischmetall, and lanthanoid-actinoid comparison.",
    },
    [
      {
        text: "What is the most common and stable oxidation state of all lanthanoids?",
        options: ["+2", "+3", "+4", "+5"],
        correct: "B",
        topic: "Lanthanoid Oxidation States",
        explanation:
          "All lanthanoids predominantly exhibit the +3 oxidation state in aqueous solutions and solid compounds.",
      },
      {
        text: "Why does Cerium (Ce, Z = 58) readily show a +4 oxidation state (Ce⁴⁺)?",
        options: [
          "Ce⁴⁺ attains stable noble-gas [Xe] 4f⁰ configuration",
          "Ce⁴⁺ has 4f⁷ configuration",
          "Ce has the smallest atomic radius",
          "Ce⁴⁺ is a strong reducing agent",
        ],
        correct: "A",
        topic: "Lanthanoid Oxidation States",
        explanation:
          "Ce ([Xe]4f¹5d¹6s²) loses 4 electrons to achieve noble-gas 4f⁰ configuration. Because Ce⁴⁺ easily gains an electron back to Ce³⁺, it is a strong oxidising agent.",
      },
      {
        text: "Why is Europium(II) (Eu²⁺) a strong reducing agent in aqueous solution?",
        options: [
          "Eu²⁺ has 4f⁷ configuration and oxidises to the more stable +3 oxidation state",
          "Eu²⁺ has 4f⁰ configuration",
          "Eu²⁺ is diamagnetic",
          "Eu²⁺ cannot lose another electron",
        ],
        correct: "A",
        topic: "Lanthanoid Oxidation States",
        explanation:
          "Eu²⁺ attains half-filled 4f⁷ stability, yet the +3 state is still thermodynamically preferred in solution, so Eu²⁺ readily oxidises to Eu³⁺ (acting as a reducing agent).",
      },
      {
        text: "The steady decrease in atomic and ionic radii of lanthanoids from La³⁺ (106 pm) to Lu³⁺ (85 pm) is known as:",
        options: [
          "Inert pair effect",
          "Lanthanoid contraction",
          "Jahn-Teller distortion",
          "Diagonal contraction",
        ],
        correct: "B",
        topic: "Lanthanoid Contraction",
        explanation:
          "Poor shielding of nuclear charge by 4f electrons causes a gradual contraction in size across the lanthanoid series.",
      },
      {
        text: "Which of the following is a direct consequence of lanthanoid contraction?",
        options: [
          "Basic strength of lanthanoid hydroxides increases from La(OH)₃ to Lu(OH)₃",
          "Basic strength of lanthanoid hydroxides decreases from La(OH)₃ to Lu(OH)₃",
          "4d and 5d series elements have very different radii",
          "Separation of lanthanoids becomes effortless",
        ],
        correct: "B",
        topic: "Lanthanoid Contraction Consequences",
        explanation:
          "Smaller M³⁺ radius from La³⁺ to Lu³⁺ increases covalent character of M–OH bond (Fajans' rules), decreasing basicity from La(OH)₃ to Lu(OH)₃.",
      },
      {
        text: "Why do actinoids show a much greater range of oxidation states (+3 to +7) than lanthanoids?",
        options: [
          "5f, 6d, and 7s orbitals have comparable energies",
          "5f orbitals are deeply buried inside the atom",
          "Actinoids are non-radioactive",
          "Actinoids have smaller atomic sizes",
        ],
        correct: "A",
        topic: "Actinoid Oxidation States",
        explanation:
          "Because 5f, 6d, and 7s levels are very close in energy, electrons from all three subshells can participate in bonding.",
      },
      {
        text: "Which statement compares actinoid contraction with lanthanoid contraction accurately?",
        options: [
          "Lanthanoid contraction is greater because 4f shields more poorly than 5f",
          "Actinoid contraction is greater from element to element due to poorer shielding by 5f electrons",
          "Both contractions are identical in magnitude",
          "Actinoids show expansion instead of contraction",
        ],
        correct: "B",
        topic: "Actinoid Contraction",
        explanation:
          "5f electrons are even poorer at shielding nuclear charge than 4f electrons, making actinoid contraction larger.",
      },
      {
        text: "What is Mischmetall, used to make Mg-based alloy bullets, shells, and lighter flints?",
        options: [
          "95% Cu + 5% Sn",
          "~95% lanthanoid metal + ~5% iron + traces of S, C, Ca, Al",
          "50% Zn + 50% Cu",
          "95% actinoid metal + 5% Pb",
        ],
        correct: "B",
        topic: "Mischmetall",
        explanation:
          "Mischmetall consists of a lanthanoid metal (~95%), iron (~5%), and traces of S, C, Ca, and Al.",
      },
      {
        text: "Which lanthanoid ion is diamagnetic (zero unpaired f-electrons)?",
        options: ["Ce³⁺ (4f¹)", "Gd³⁺ (4f⁷)", "Lu³⁺ (4f¹⁴)", "Sm³⁺ (4f⁵)"],
        correct: "C",
        topic: "Lanthanoid Magnetic Properties",
        explanation:
          "Both La³⁺ (4f⁰) and Lu³⁺ (4f¹⁴) have no unpaired electrons and are diamagnetic.",
      },
      {
        text: "Gadolinium (Z = 64) has the ground-state electronic configuration:",
        options: [
          "[Xe] 4f⁸ 6s²",
          "[Xe] 4f⁷ 5d¹ 6s²",
          "[Xe] 4f⁷ 6s²",
          "[Xe] 4f⁶ 5d² 6s²",
        ],
        correct: "B",
        topic: "Lanthanoid Electronic Configuration",
        explanation:
          "Gd places the 8th valence electron into 5d¹ rather than 4f⁸ to preserve the extra stability of the half-filled 4f⁷ shell.",
      },
      {
        text: "Why is the chemistry of actinoids much more difficult to study than that of lanthanoids?",
        options: [
          "All actinoids are radioactive, and the later ones are synthetic with very short half-lives",
          "Actinoids do not react with acids",
          "Actinoids are gases at room temperature",
          "Actinoids form only +1 ions",
        ],
        correct: "A",
        topic: "Actinoids",
        explanation:
          "All actinoids are radioactive; transuranium elements beyond plutonium are prepared in nanogram quantities with short half-lives.",
      },
      {
        text: "Which actinoid exhibits the maximum oxidation state of +7?",
        options: ["Thorium (Th)", "Uranium (U)", "Neptunium (Np) and Plutonium (Pu)", "Lawrencium (Lr)"],
        correct: "C",
        topic: "Actinoid Oxidation States",
        explanation:
          "Np and Pu exhibit up to +7 oxidation state (NCERT Table 4.11); U shows up to +6.",
      },
      {
        text: "Which lanthanoid ion is widely used in television screens and fluorescent tubes as a phosphor?",
        options: ["La³⁺", "Eu³⁺ / Lanthanoid oxides", "Lu³⁺", "Yb²⁺"],
        correct: "B",
        topic: "Uses of Lanthanoids",
        explanation:
          "Mixed oxides of lanthanoids are employed as catalysts in petroleum cracking and as phosphors in television screens and fluorescent surfaces.",
      },
      {
        text: "In general, actinoids have ___ tendency to form complexes compared to lanthanoids.",
        options: ["Lower", "Greater", "Equal", "Zero"],
        correct: "B",
        topic: "Lanthanoids vs Actinoids",
        explanation:
          "Actinoids have higher nuclear charge, smaller ionic radii, and more exposed 5f orbitals, giving them a greater tendency to form complexes.",
      },
      {
        text: "Which of the following elements is NOT an actinoid?",
        options: ["Thorium (Z=90)", "Uranium (Z=92)", "Curium (Z=96)", "Ytterbium (Z=70)"],
        correct: "D",
        topic: "f-Block Classification",
        explanation:
          "Ytterbium (Z = 70) is a 4f lanthanoid; Th, U, and Cm are 5f actinoids.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u4-full",
      slug: "class-12-chem-u4-chapter-full-d-and-f-block",
      title: "Class 12 Chemistry Unit 4 Chapter Test: d- and f-Block Elements (Complete NCERT)",
      difficulty: "Intermediate",
      durationMinutes: 35,
      tags: ["Class 12 Chemistry", "Unit 4", "d and f Block", "Chapter Test", "NCERT"],
      topics: [
        "Electronic Configurations & Ionisation Enthalpies",
        "Oxidation States & Electrode Potentials",
        "Magnetic Moment, Colour & Catalysis",
        "K₂Cr₂O₇ & KMnO₄ Chemistry",
        "Lanthanoids, Actinoids & Lanthanoid Contraction",
      ],
      description:
        "Complete 25-question NCERT Unit 4 chapter test covering 3d/4d/5d trends, K₂Cr₂O₇ and KMnO₄ redox chemistry, and f-block lanthanoids/actinoids.",
    },
    [
      {
        text: "Which 3d metal shows only a single oxidation state (+3) in its stable compounds (excluding +0)?",
        options: ["Ti", "Sc", "Zn", "Mn"],
        correct: "B",
        topic: "Oxidation States",
        explanation:
          "Scandium ([Ar]3d¹4s²) loses all 3 outer electrons to form only Sc³⁺ ([Ar]3d⁰) in compounds; Zn shows only +2.",
      },
      {
        text: "Why is the third ionisation enthalpy (IE₃) of Manganese exceptionally high?",
        options: [
          "Mn²⁺ has a stable half-filled 3d⁵ configuration",
          "Mn has the smallest radius",
          "Mn³⁺ has 3d⁶ configuration",
          "Mn is a liquid",
        ],
        correct: "A",
        topic: "Ionisation Enthalpies",
        explanation:
          "Removing the third electron from Mn²⁺ disrupts the stable half-filled 3d⁵ configuration, making IE₃ of Mn very high.",
      },
      {
        text: "Which element among Cr, Fe, Co, and Cu has the highest first ionisation enthalpy?",
        options: ["Cr", "Fe", "Co", "Zn (or Cu among these: Co/Fe/Cu)"],
        correct: "D",
        topic: "Ionisation Enthalpies",
        explanation:
          "Among Cr (653), Fe (762), Co (758), Cu (745), and Zn (906 kJ mol⁻¹), Zn is highest; among the 4 listed, Fe (762) vs Zn — let's note Zn has 906 kJ mol⁻¹.",
      },
      {
        text: "What is the spin-only magnetic moment of Mn²⁺ (Z = 25)?",
        options: ["3.87 BM", "4.90 BM", "5.92 BM", "1.73 BM"],
        correct: "C",
        topic: "Magnetic Moment",
        explanation:
          "Mn²⁺ has 3d⁵ with 5 unpaired electrons: μ = √(5 × 7) = √35 = 5.92 BM.",
      },
      {
        text: "Which of the following pairs of ions has the same number of unpaired electrons and therefore the same spin-only magnetic moment?",
        options: [
          "Ti³⁺ and Cu²⁺",
          "Fe²⁺ and Co²⁺",
          "Cr³⁺ and Fe³⁺",
          "Mn²⁺ and Ni²⁺",
        ],
        correct: "A",
        topic: "Magnetic Moment",
        explanation:
          "Ti³⁺ (3d¹) and Cu²⁺ (3d⁹) both have 1 unpaired electron, giving μ = √3 = 1.73 BM.",
      },
      {
        text: "Which halide of Copper(II) is NOT known to exist?",
        options: ["CuF₂", "CuCl₂", "CuBr₂", "CuI₂"],
        correct: "D",
        topic: "Transition Metal Halides",
        explanation:
          "Cu²⁺ oxidises I⁻ to I₂: 2Cu²⁺ + 4I⁻ → Cu₂I₂(s) + I₂, so CuI₂ does not exist.",
      },
      {
        text: "What is the highest manganese fluoride known, and why is MnF₇ not formed?",
        options: [
          "MnF₄; steric crowding around Mn prevents 7 F⁻ ions from packing around it",
          "MnF₆; fluorine cannot oxidise Mn to +7",
          "MnF₂; Mn has only 2 valence electrons",
          "MnF₅; MnF₅ is unstable",
        ],
        correct: "A",
        topic: "Halides vs Oxides",
        explanation:
          "The highest fluoride of Mn is MnF₄, whereas in oxides Mn₂O₇ (+7) exists because oxygen can form multiple bonds (pπ–dπ) with Mn.",
      },
      {
        text: "In the Contact process for manufacturing H₂SO₄, which transition metal oxide catalyses the oxidation of SO₂ to SO₃?",
        options: ["Fe₂O₃", "V₂O₅", "TiCl₄", "MnO₂"],
        correct: "B",
        topic: "Catalysis",
        explanation:
          "V₂O₅ catalyses 2SO₂ + O₂ → 2SO₃ in the Contact process.",
      },
      {
        text: "Ziegler-Natta catalyst used in the polymerisation of ethene consists of:",
        options: [
          "V₂O₅ + Al₂O₃",
          "TiCl₄ + Al(C₂H₅)₃",
          "PdCl₂ + CuCl₂",
          "Fe + Mo",
        ],
        correct: "B",
        topic: "Catalysis",
        explanation:
          "TiCl₄ with triethylaluminium Al(C₂H₅)₃ forms the Ziegler-Natta catalyst for polythene manufacture.",
      },
      {
        text: "In the industrial preparation of K₂Cr₂O₇, Na₂Cr₂O₇ solution is treated with KCl to precipitate orange K₂Cr₂O₇ crystals because:",
        options: [
          "K₂Cr₂O₇ is more soluble than Na₂Cr₂O₇",
          "K₂Cr₂O₇ is much less soluble than Na₂Cr₂O₇ and crystallises out",
          "KCl acts as an oxidising agent",
          "NaCl is insoluble in water",
        ],
        correct: "B",
        topic: "K₂Cr₂O₇ Preparation",
        explanation:
          "Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇↓ + 2NaCl; potassium dichromate is less soluble than sodium dichromate and crystallises out.",
      },
      {
        text: "What happens when acidified K₂Cr₂O₇ oxidises iodide ions (I⁻)?",
        options: [
          "I⁻ is oxidised to IO₃⁻",
          "I⁻ is oxidised to I₂ (brown solution)",
          "I⁻ is reduced to I₂",
          "No reaction occurs",
        ],
        correct: "B",
        topic: "K₂Cr₂O₇ Reactions",
        explanation:
          "Cr₂O₇²⁻ + 14H⁺ + 6I⁻ → 2Cr³⁺ + 3I₂ + 7H₂O.",
      },
      {
        text: "In acidic medium, KMnO₄ oxidises nitrite (NO₂⁻) to:",
        options: ["NO", "NO₃⁻", "N₂O", "NH₄⁺"],
        correct: "B",
        topic: "KMnO₄ Reactions",
        explanation:
          "2MnO₄⁻ + 5NO₂⁻ + 6H⁺ → 2Mn²⁺ + 5NO₃⁻ + 3H₂O.",
      },
      {
        text: "In neutral/faintly alkaline medium, KMnO₄ reacts with Mn²⁺ in the presence of ZnSO₄ or ZnO to form:",
        options: ["MnO₂", "Mn₂O₇", "K₂MnO₄", "Mn(OH)₂"],
        correct: "A",
        topic: "KMnO₄ Reactions",
        explanation:
          "2MnO₄⁻ + 3Mn²⁺ + 2H₂O → 5MnO₂↓ + 4H⁺ (catalysed by ZnSO₄/ZnO).",
      },
      {
        text: "Why is KMnO₄ stored in dark-coloured bottles?",
        options: [
          "It reacts with glass",
          "It undergoes slow photodecomposition in sunlight into MnO₂ and O₂",
          "It absorbs CO₂ in light",
          "It sublimes in light",
        ],
        correct: "B",
        topic: "KMnO₄ Stability",
        explanation:
          "Sunlight catalyses slow decomposition of KMnO₄ solutions into MnO₂ and O₂.",
      },
      {
        text: "Which of the following transition metal ions will be colourless in aqueous solution? Ti⁴⁺, V⁴⁺, Cr³⁺, Fe³⁺",
        options: ["Ti⁴⁺", "V⁴⁺", "Cr³⁺", "Fe³⁺"],
        correct: "A",
        topic: "Coloured Ions",
        explanation:
          "Ti⁴⁺ has 3d⁰ configuration (no d–d transitions possible), so it is colourless.",
      },
      {
        text: "Among the 3d series metals, which metal has the lowest melting point (excluding Hg in 5d)?",
        options: ["Sc", "Mn", "Cu", "Zn"],
        correct: "D",
        topic: "Physical Properties",
        explanation:
          "Zn (420 °C) has filled 3d¹⁰ orbitals with weak metallic bonding, giving it the lowest melting point in the 3d series.",
      },
      {
        text: "Why is Mn's melting point anomalously lower than its neighbours Cr and Fe?",
        options: [
          "Half-filled 3d⁵ electrons are tightly held by the nucleus, reducing metallic bond strength",
          "Mn has no 4s electrons",
          "Mn is non-metallic",
          "Mn has larger atomic radius than Sc",
        ],
        correct: "A",
        topic: "Melting Points",
        explanation:
          "Mn (3d⁵4s²) has stable half-filled 3d⁵ subshell, so d-electrons are less delocalised in metallic bonding (similarly Tc in 4d).",
      },
      {
        text: "Which lanthanoid shows a +2 oxidation state because of its completely filled 4f¹⁴ configuration?",
        options: ["Cerium (Ce)", "Ytterbium (Yb)", "Terbium (Tb)", "Lutetium (Lu)"],
        correct: "B",
        topic: "Lanthanoid Oxidation States",
        explanation:
          "Yb²⁺ has [Xe]4f¹⁴ configuration, and Eu²⁺ has [Xe]4f⁷ configuration.",
      },
      {
        text: "Which lanthanoid shows a +4 oxidation state because of its half-filled 4f⁷ configuration?",
        options: ["Ce⁴⁺", "Tb⁴⁺", "Eu⁴⁺", "La⁴⁺"],
        correct: "B",
        topic: "Lanthanoid Oxidation States",
        explanation:
          "Terbium (Tb, Z = 65, [Xe]4f⁹6s²) forms Tb⁴⁺ with stable half-filled 4f⁷ configuration.",
      },
      {
        text: "What is the typical product when lanthanoids (Ln) burn in oxygen?",
        options: ["LnO", "Ln₂O₃", "LnO₂", "Ln₃O₄"],
        correct: "B",
        topic: "Chemical Reactivity of Lanthanoids",
        explanation:
          "Lanthanoids react with O₂ on heating to form sesquioxides of formula Ln₂O₃.",
      },
      {
        text: "When lanthanoids react with dilute acids, they liberate:",
        options: ["O₂ gas", "H₂ gas", "N₂ gas", "No gas"],
        correct: "B",
        topic: "Chemical Reactivity of Lanthanoids",
        explanation:
          "Lanthanoids are electropositive metals (E° ≈ −2.2 to −2.4 V) and liberate H₂ gas from dilute acids.",
      },
      {
        text: "Why is the separation of lanthanoids difficult?",
        options: [
          "They are all gases",
          "Due to lanthanoid contraction, their ionic radii and chemical properties are almost identical",
          "They do not form salts",
          "They are all radioactive",
        ],
        correct: "B",
        topic: "Lanthanoid Contraction",
        explanation:
          "Gradual small decrease in size across the series makes their chemical properties nearly identical, requiring ion-exchange methods for separation.",
      },
      {
        text: "Brass and bronze are alloys of copper with which metals respectively?",
        options: [
          "Brass: Cu + Sn; Bronze: Cu + Zn",
          "Brass: Cu + Zn; Bronze: Cu + Sn",
          "Brass: Cu + Ni; Bronze: Cu + Fe",
          "Brass: Cu + Al; Bronze: Cu + Pb",
        ],
        correct: "B",
        topic: "Alloys",
        explanation:
          "Brass is an alloy of copper and zinc; bronze is an alloy of copper and tin.",
      },
      {
        text: "Why does V₂O₅ catalyse the conversion of SO₂ to SO₃?",
        options: [
          "V₂O₅ oxidises SO₂ to SO₃ while getting reduced to V₂O₄, which is then re-oxidised by O₂",
          "V₂O₅ absorbs SO₃ permanently",
          "V₂O₅ lowers the temperature to 0 °C",
          "V₂O₅ increases ΔG°",
        ],
        correct: "A",
        topic: "Catalysis Mechanism",
        explanation:
          "2SO₂ + V₂O₅ → 2SO₃ + V₂O₄; 2V₂O₄ + O₂ → 2V₂O₅. Variable oxidation states (+5 / +4) enable the catalytic cycle.",
      },
      {
        text: "In an aqueous solution, which transition metal ion is green in colour?",
        options: ["Ni²⁺ (3d⁸)", "Mn²⁺ (3d⁵)", "Cu²⁺ (3d⁹)", "Co²⁺ (3d⁷)"],
        correct: "A",
        topic: "Coloured Ions",
        explanation:
          "NCERT Table 4.8: [Ni(H₂O)₆]²⁺ is green, [Mn(H₂O)₆]²⁺ is pale pink, [Co(H₂O)₆]²⁺ is pink, and [Cu(H₂O)₆]²⁺ is blue.",
      },
    ]
  ),
];
