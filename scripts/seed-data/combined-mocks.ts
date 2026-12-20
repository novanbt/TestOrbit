import { buildSeedEntry, type SeedTestEntry } from "./types";

export const COMBINED_MOCKS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "test-chem12-physical-mega",
      slug: "class-12-chem-physical-chemistry-units-1-to-3-mega",
      title: "Class 12 Physical Chemistry Mega Mock (Units 1–3: Solutions, Electrochemistry & Kinetics)",
      difficulty: "Advanced",
      durationMinutes: 45,
      tags: ["Class 12 Chemistry", "Physical Chemistry", "Units 1-3", "Mega Mock", "NCERT"],
      topics: [
        "Solutions: Raoult's Law, Colligative Properties & van't Hoff Factor",
        "Electrochemistry: Nernst Equation, Kohlrausch's Law & Faraday's Laws",
        "Chemical Kinetics: Integrated Rate Laws, Half-Life & Arrhenius Equation",
      ],
      description:
        "30-question advanced Physical Chemistry mega mock covering NCERT Class 12 Units 1, 2, and 3 with numericals, conceptual traps, and graphical reasoning.",
    },
    [
      // Unit 1 (10 Qs)
      {
        text: "At 298 K, the vapour pressure of pure water is 23.8 mm Hg. What is the vapour pressure of an aqueous solution containing 50 g of urea (M = 60 g mol⁻¹) in 850 g of water?",
        options: ["23.4 mm Hg", "23.0 mm Hg", "22.6 mm Hg", "23.7 mm Hg"],
        correct: "A",
        topic: "Unit 1: Relative Lowering of Vapour Pressure",
        explanation:
          "n₂ = 50/60 = 0.833 mol; n₁ = 850/18 = 47.22 mol. Δp / 23.8 = 0.833 / (47.22 + 0.833) = 0.0173 => Δp = 0.41 mm Hg. p = 23.8 − 0.41 = 23.39 ≈ 23.4 mm Hg.",
      },
      {
        text: "Why is cooking faster in a pressure cooker at high altitudes?",
        options: [
          "Water freezes at higher temperature",
          "Increasing pressure inside the cooker raises the boiling point of water",
          "Atmospheric oxygen increases",
          "Specific heat of water decreases",
        ],
        correct: "B",
        topic: "Unit 1: Boiling Point",
        explanation:
          "At high altitudes atmospheric pressure is low so water boils below 100 °C; a pressure cooker raises pressure and increases the boiling point.",
      },
      {
        text: "Which of the following 0.1 m aqueous solutions will show the largest depression in freezing point (assuming complete dissociation)?",
        options: ["0.1 m KCl", "0.1 m MgSO₄", "0.1 m Na₃PO₄", "0.1 m Sucrose"],
        correct: "C",
        topic: "Unit 1: Colligative Properties",
        explanation:
          "Na₃PO₄ dissociates into 4 ions (3 Na⁺ + PO₄³⁻), giving the largest van't Hoff factor i = 4.",
      },
      {
        text: "A solution of chloroform and acetone boils at a temperature HIGHER than either pure component because:",
        options: [
          "It forms a minimum boiling azeotrope",
          "Strong H-bonding between CHCl₃ and acetone lowers vapour pressure (negative deviation), forming a maximum boiling azeotrope",
          "It is an ideal solution",
          "Δ_mix V > 0",
        ],
        correct: "B",
        topic: "Unit 1: Azeotropes",
        explanation:
          "Negative deviation lowers vapour pressure below Raoult's law, so a higher temperature is needed for vapour pressure to reach 1 atm.",
      },
      {
        text: "What mass of NaCl (M = 58.5 g mol⁻¹, assume i = 2) must be dissolved in 65 g of water to lower its freezing point by 7.50 °C? (K_f = 1.86 K kg mol⁻¹)",
        options: ["7.67 g", "15.3 g", "3.84 g", "11.5 g"],
        correct: "A",
        topic: "Unit 1: Depression of Freezing Point",
        explanation:
          "ΔT_f = i K_f m => 7.50 = 2 × 1.86 × (w / 58.5) / 0.065 => w = (7.50 × 58.5 × 0.065) / 3.72 = 7.67 g.",
      },
      {
        text: "At 300 K, 36 g of glucose (M = 180 g mol⁻¹) present in 1 L of solution has an osmotic pressure of 4.98 bar. If the osmotic pressure of another glucose solution is 1.52 bar at the same temperature, what is its concentration?",
        options: ["0.061 M", "0.122 M", "0.200 M", "0.030 M"],
        correct: "A",
        topic: "Unit 1: Osmotic Pressure",
        explanation:
          "C₁ = 36/180 = 0.2 M. Since Π ∝ C at constant T, C₂ = 0.2 × (1.52 / 4.98) ≈ 0.061 M.",
      },
      {
        text: "Henry's law constant for CO₂ in water is 1.67 × 10⁸ Pa at 298 K. Why are soft drink bottles sealed under high pressure?",
        options: [
          "To decrease K_H",
          "To increase the solubility of CO₂ gas in water according to p = K_H x",
          "To prevent sugar crystallisation",
          "To lower freezing point",
        ],
        correct: "B",
        topic: "Unit 1: Henry's Law",
        explanation:
          "Higher partial pressure of CO₂ above the liquid increases dissolved mole fraction x = p / K_H.",
      },
      {
        text: "If 2 moles of liquid A (p°_A = 100 torr) and 3 moles of liquid B (p°_B = 200 torr) form an ideal solution, what is the mole fraction of A in the vapour phase?",
        options: ["0.25", "0.40", "0.75", "0.50"],
        correct: "A",
        topic: "Unit 1: Vapour Phase Composition",
        explanation:
          "x_A = 2/5 = 0.4, x_B = 0.6. p_A = 40 torr, p_B = 120 torr, p_total = 160 torr. y_A = 40 / 160 = 0.25.",
      },
      {
        text: "For a 5% (w/w) aqueous solution of cane sugar (M = 342) and a 5% (w/w) aqueous solution of glucose (M = 180), which has a higher freezing point?",
        options: [
          "5% glucose",
          "5% cane sugar",
          "Both have the same freezing point",
          "Cannot be compared",
        ],
        correct: "B",
        topic: "Unit 1: Colligative Properties",
        explanation:
          "Same mass in same mass of water: higher molar mass (cane sugar = 342) gives fewer moles, smaller ΔT_f, and hence a higher freezing point.",
      },
      {
        text: "Which statement is INCORRECT for an ideal solution?",
        options: [
          "Δ_mix H = 0",
          "Δ_mix V = 0",
          "Δ_mix S = 0",
          "Obeys Raoult's law at all compositions",
        ],
        correct: "C",
        topic: "Unit 1: Ideal Solutions",
        explanation:
          "Mixing is a spontaneous process with increased randomness, so Δ_mix S > 0 and Δ_mix G < 0 even for ideal solutions.",
      },
      // Unit 2 (10 Qs)
      {
        text: "For the half-cell Cu²⁺(0.1 M) | Cu(s) at 298 K, if E°(Cu²⁺/Cu) = +0.34 V, what is its electrode potential?",
        options: ["+0.34 V", "+0.3105 V", "+0.3695 V", "+0.281 V"],
        correct: "B",
        topic: "Unit 2: Nernst Equation",
        explanation:
          "E = 0.34 − (0.059/2) log(1 / 0.1) = 0.34 − 0.0295 = +0.3105 V.",
      },
      {
        text: "Calculate the potential of hydrogen electrode in contact with a solution of pH = 4 at 298 K.",
        options: ["−0.236 V", "+0.236 V", "−0.118 V", "0.00 V"],
        correct: "A",
        topic: "Unit 2: Nernst Equation",
        explanation:
          "E(H⁺/H₂) = −0.059 × pH = −0.059 × 4 = −0.236 V.",
      },
      {
        text: "How many Coulombs of electricity are required to produce 40.0 g of Al from molten Al₂O₃? (Atomic mass Al = 27 g mol⁻¹, F = 96500 C mol⁻¹)",
        options: ["4.29 × 10⁵ C", "1.43 × 10⁵ C", "2.86 × 10⁵ C", "9.65 × 10⁴ C"],
        correct: "A",
        topic: "Unit 2: Faraday's Laws",
        explanation:
          "Al³⁺ + 3e⁻ → Al. Moles of Al = 40/27 = 1.481 mol. Charge = 1.481 × 3 × 96500 = 4.29 × 10⁵ C.",
      },
      {
        text: "Which electrolyte's limiting molar conductivity Λ_m° is determined by Kohlrausch's law rather than graphical extrapolation?",
        options: ["KCl", "NaCl", "NH₄OH", "MgSO₄"],
        correct: "C",
        topic: "Unit 2: Kohlrausch's Law",
        explanation:
          "NH₄OH is a weak electrolyte whose Λ_m vs c^(1/2) plot curves sharply at low c, so Λ_m° must be found using Kohlrausch's law.",
      },
      {
        text: "The resistance of a 0.01 M NaCl solution at 298 K is 200 Ω in a cell with cell constant 1.0 cm⁻¹. What is its molar conductivity?",
        options: ["500 S cm² mol⁻¹", "50 S cm² mol⁻¹", "5.0 S cm² mol⁻¹", "200 S cm² mol⁻¹"],
        correct: "A",
        topic: "Unit 2: Molar Conductivity",
        explanation:
          "κ = G* / R = 1.0 / 200 = 0.005 S cm⁻¹. Λ_m = (0.005 × 1000) / 0.01 = 500 S cm² mol⁻¹.",
      },
      {
        text: "In a galvanic cell, if Δ_r G° = −424.6 kJ mol⁻¹ and n = 4, what is E°_cell? (F = 96500 C mol⁻¹)",
        options: ["+1.10 V", "+2.20 V", "+0.55 V", "−1.10 V"],
        correct: "A",
        topic: "Unit 2: Gibbs Energy",
        explanation:
          "E°_cell = −Δ_r G° / (n F) = 424,600 / (4 × 96500) = 1.10 V.",
      },
      {
        text: "During electrolysis of brine (concentrated aqueous NaCl), the pH of the remaining solution:",
        options: [
          "Decreases",
          "Increases (becomes alkaline due to OH⁻ formation)",
          "Remains 7",
          "Becomes zero",
        ],
        correct: "B",
        topic: "Unit 2: Electrolysis",
        explanation:
          "At cathode, 2H₂O + 2e⁻ → H₂↑ + 2OH⁻, producing OH⁻ ions (NaOH solution) and raising pH.",
      },
      {
        text: "Rusting of iron is actually an electrochemical process in which atmospheric CO₂ dissolved in water acts as:",
        options: [
          "A reducing agent",
          "Source of H⁺ ions (carbonic acid) facilitating O₂ reduction at the cathodic spot",
          "Sacrificial anode",
          "Catalyst for Fe³⁺ reduction",
        ],
        correct: "B",
        topic: "Unit 2: Corrosion",
        explanation:
          "H₂CO₃ provides H⁺ ions needed for the cathodic reaction O₂(g) + 4H⁺ + 4e⁻ → 2H₂O.",
      },
      {
        text: "If E°(Cl₂/Cl⁻) = +1.36 V, E°(Cr³⁺/Cr) = −0.74 V, E°(MnO₄⁻/Mn²⁺) = +1.51 V, which is the strongest oxidising agent?",
        options: ["Cl₂", "Cr³⁺", "MnO₄⁻", "Cr"],
        correct: "C",
        topic: "Unit 2: Electrochemical Series",
        explanation:
          "MnO₄⁻ has the highest standard reduction potential (+1.51 V), making it the strongest oxidising agent.",
      },
      {
        text: "In a lead storage battery, what acts as the anode and cathode respectively during discharge?",
        options: [
          "Anode: Pb; Cathode: Grid of Pb packed with PbO₂",
          "Anode: PbO₂; Cathode: Pb",
          "Anode: Zn; Cathode: PbO₂",
          "Anode: PbSO₄; Cathode: Pb",
        ],
        correct: "A",
        topic: "Unit 2: Batteries",
        explanation:
          "During discharge, Pb is oxidised to PbSO₄ at the anode, and PbO₂ is reduced to PbSO₄ at the cathode.",
      },
      // Unit 3 (10 Qs)
      {
        text: "For a reaction 2A + B → C + D, initial rate data: [A]=0.1, [B]=0.1 → Rate=6×10⁻³; [A]=0.3, [B]=0.2 → Rate=7.2×10⁻²; [A]=0.3, [B]=0.4 → Rate=2.88×10⁻¹; [A]=0.4, [B]=0.1 → Rate=2.4×10⁻². What is the rate law?",
        options: [
          "Rate = k [A][B]²",
          "Rate = k [A]²[B]",
          "Rate = k [A][B]",
          "Rate = k [A]²[B]²",
        ],
        correct: "A",
        topic: "Unit 3: Rate Law Determination",
        explanation:
          "Comparing exp 1 & 4: [A] ×4, rate ×4 (order 1 in A). Comparing exp 2 & 3: [B] ×2, rate ×4 (order 2 in B). Thus Rate = k [A][B]².",
      },
      {
        text: "For a first-order reaction, how much time is required for 99% completion compared to 90% completion?",
        options: ["t_99% = 2 × t_90%", "t_99% = 3 × t_90%", "t_99% = 10 × t_90%", "t_99% = 1.5 × t_90%"],
        correct: "A",
        topic: "Unit 3: First-Order Kinetics",
        explanation:
          "t_99% = (2.303/k) log(100/1) = 2 × (2.303/k); t_90% = (2.303/k) log(100/10) = 1 × (2.303/k). Thus t_99% = 2 × t_90%.",
      },
      {
        text: "The rate constant for a first-order reaction is 60 s⁻¹. How much time will it take to reduce the initial concentration to 1/10th of its value?",
        options: ["0.0384 s", "0.0115 s", "0.0768 s", "0.100 s"],
        correct: "A",
        topic: "Unit 3: First-Order Numerical",
        explanation:
          "t = (2.303 / 60) log(10) = 2.303 / 60 = 0.03838 s.",
      },
      {
        text: "For a zero-order reaction, if initial concentration [R]₀ is doubled, the half-life t_1/2:",
        options: ["Remains unchanged", "Doubles", "Halves", "Quadruples"],
        correct: "B",
        topic: "Unit 3: Zero-Order Half-Life",
        explanation:
          "t_1/2 = [R]₀ / (2k), so doubling [R]₀ doubles t_1/2.",
      },
      {
        text: "The slope of a plot of ln k vs 1/T for a reaction is −10,000 K. What is the activation energy E_a? (R = 8.314 J K⁻¹ mol⁻¹)",
        options: ["83.14 kJ mol⁻¹", "8.314 kJ mol⁻¹", "41.57 kJ mol⁻¹", "166.28 kJ mol⁻¹"],
        correct: "A",
        topic: "Unit 3: Arrhenius Equation",
        explanation:
          "Slope = −E_a / R = −10,000 => E_a = 10,000 × 8.314 = 83,140 J mol⁻¹ = 83.14 kJ mol⁻¹.",
      },
      {
        text: "Which statement about molecularity of an elementary reaction is FALSE?",
        options: [
          "It can be 1, 2, or 3",
          "It can be zero or fractional",
          "It equals the number of reacting species colliding simultaneously",
          "It cannot be greater than 3 in practice",
        ],
        correct: "B",
        topic: "Unit 3: Molecularity",
        explanation:
          "Molecularity is always a positive integer (1, 2, or 3); it can never be zero, negative, or fractional.",
      },
      {
        text: "For the reaction 2H₂O₂ → 2H₂O + O₂, if rate of formation of O₂ is 0.05 mol L⁻¹ s⁻¹, what is the rate of disappearance of H₂O₂?",
        options: [
          "0.025 mol L⁻¹ s⁻¹",
          "0.05 mol L⁻¹ s⁻¹",
          "0.10 mol L⁻¹ s⁻¹",
          "0.20 mol L⁻¹ s⁻¹",
        ],
        correct: "C",
        topic: "Unit 3: Rate Stoichiometry",
        explanation:
          "−½ d[H₂O₂]/dt = +d[O₂]/dt => −d[H₂O₂]/dt = 2 × 0.05 = 0.10 mol L⁻¹ s⁻¹.",
      },
      {
        text: "In a reversible reaction, adding a catalyst increases the forward rate constant by a factor of 100. By what factor does the backward rate constant increase?",
        options: ["1", "10", "100", "1000"],
        correct: "C",
        topic: "Unit 3: Catalyst",
        explanation:
          "A catalyst lowers the activation energy barrier equally for both forward and backward directions, increasing k_f and k_b by the same factor so K = k_f / k_b stays unchanged.",
      },
      {
        text: "If the units of rate constant k are L² mol⁻² s⁻¹, what is the order of the reaction?",
        options: ["1", "2", "3", "0"],
        correct: "C",
        topic: "Unit 3: Units of k",
        explanation:
          "(mol L⁻¹)^(1−n) s⁻¹ = L² mol⁻² s⁻¹ = (mol L⁻¹)⁻² s⁻¹ => 1 − n = −2 => n = 3.",
      },
      {
        text: "Why do reactions with high activation energy proceed very slowly at room temperature?",
        options: [
          "Because ΔH is positive",
          "Because only a tiny fraction of molecules possess energy ≥ E_a (e^(−E_a/RT) is very small)",
          "Because collision frequency Z is zero",
          "Because steric factor P > 1",
        ],
        correct: "B",
        topic: "Unit 3: Collision Theory",
        explanation:
          "Larger E_a makes e^(−E_a/RT) exponentially smaller, so very few collisions have sufficient energy to cross the barrier.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-inorganic-mega",
      slug: "class-12-chem-inorganic-chemistry-units-4-to-5-mega",
      title: "Class 12 Inorganic Chemistry Mega Mock (Units 4–5: d/f-Block & Coordination)",
      difficulty: "Advanced",
      durationMinutes: 40,
      tags: ["Class 12 Chemistry", "Inorganic Chemistry", "Units 4-5", "Mega Mock", "NCERT"],
      topics: [
        "d-Block Electronic Configurations, Trends & Magnetic Moments",
        "K₂Cr₂O₇ & KMnO₄ Reactions and Equilibria",
        "Lanthanoids, Actinoids & Lanthanoid Contraction",
        "Coordination Compounds: IUPAC, Isomerism, VBT, CFT & Carbonyls",
      ],
      description:
        "30-question advanced Inorganic Chemistry mega mock covering NCERT Units 4 and 5: transition elements, oxoanions, f-block, IUPAC naming, isomerism, and CFT.",
    },
    [
      // Unit 4 (15 Qs)
      {
        text: "Which 3d transition metal has the highest melting point?",
        options: ["Vanadium (V)", "Chromium (Cr)", "Iron (Fe)", "Nickel (Ni)"],
        correct: "B",
        topic: "Unit 4: Physical Properties",
        explanation:
          "Chromium (3d⁵4s¹) has the maximum number of unpaired electrons (6) contributing to metallic bonding, giving it the highest melting point in the 3d series (~1907 °C).",
      },
      {
        text: "Which ion has a spin-only magnetic moment of 3.87 BM?",
        options: ["V²⁺ (3d³)", "Fe²⁺ (3d⁶)", "Mn²⁺ (3d⁵)", "Ni²⁺ (3d⁸)"],
        correct: "A",
        topic: "Unit 4: Magnetic Moment",
        explanation:
          "μ = √(n(n+2)) = 3.87 BM => n(n+2) = 15 => n = 3 unpaired electrons (V²⁺ or Cr³⁺).",
      },
      {
        text: "Why is E°(Mn²⁺/Mn) = −1.18 V more negative than expected from the general trend across the 3d series?",
        options: [
          "Mn has low enthalpy of atomisation and Mn²⁺ has extra stability of half-filled 3d⁵ configuration",
          "Mn²⁺ is diamagnetic",
          "Mn has highest ionisation enthalpy",
          "Mn reacts explosively with water",
        ],
        correct: "A",
        topic: "Unit 4: Electrode Potentials",
        explanation:
          "Extra stability of half-filled d⁵ in Mn²⁺ (and completely filled d¹⁰ in Zn²⁺) makes E°(M²⁺/M) more negative than expected.",
      },
      {
        text: "In the 3d series, which metal forms a stable +1 oxide Cu₂O and disproportionate Cu⁺ in water?",
        options: ["Sc", "Ti", "Cu", "Zn"],
        correct: "C",
        topic: "Unit 4: Oxidation States",
        explanation:
          "Copper forms Cu₂O (+1) and CuO (+2); in aqueous medium 2Cu⁺ → Cu²⁺ + Cu.",
      },
      {
        text: "What is the colour of [Cr(H₂O)₆]³⁺ and [Mn(H₂O)₆]²⁺ in aqueous solution respectively?",
        options: [
          "Violet/Green and Pale pink",
          "Yellow and Purple",
          "Blue and Colourless",
          "Colourless and Green",
        ],
        correct: "A",
        topic: "Unit 4: Coloured Ions",
        explanation:
          "Cr³⁺(aq) is violet (or green in chloride complexes) and Mn²⁺(aq) is pale pink.",
      },
      {
        text: "In acidic medium, 1 mole of Cr₂O₇²⁻ oxidises how many moles of Sn²⁺ to Sn⁴⁺?",
        options: ["1 mol", "2 mol", "3 mol", "6 mol"],
        correct: "C",
        topic: "Unit 4: K₂Cr₂O₇ Reactions",
        explanation:
          "Cr₂O₇²⁻ + 14H⁺ + 3Sn²⁺ → 2Cr³⁺ + 3Sn⁴⁺ + 7H₂O.",
      },
      {
        text: "What is the structure of permanganate ion (MnO₄⁻) and the hybridisation of Mn in it?",
        options: [
          "Square planar, dsp²",
          "Tetrahedral, d³s (sp³-like tetrahedral with π-bonds)",
          "Octahedral, d²sp³",
          "Trigonal planar, sp²",
        ],
        correct: "B",
        topic: "Unit 4: KMnO₄ Structure",
        explanation:
          "Both MnO₄²⁻ and MnO₄⁻ are tetrahedral with π-bonding formed by overlap of p-orbitals of oxygen with d-orbitals of manganese.",
      },
      {
        text: "In neutral/faintly alkaline medium, KMnO₄ oxidises Mn²⁺ to MnO₂. What is the oxidation state of Mn in MnO₂?",
        options: ["+2", "+4", "+6", "+7"],
        correct: "B",
        topic: "Unit 4: KMnO₄ Reactions",
        explanation:
          "In MnO₂, x + 2(−2) = 0 => x = +4.",
      },
      {
        text: "Which of the following is NOT an interstitial compound property?",
        options: [
          "Chemically inert",
          "Higher melting point than pure metal",
          "Retain metallic conductivity",
          "Soft and malleable like sodium",
        ],
        correct: "D",
        topic: "Unit 4: Interstitial Compounds",
        explanation:
          "Interstitial compounds are very hard (some borides approach diamond in hardness), not soft.",
      },
      {
        text: "What is the basicity order of lanthanoid hydroxides?",
        options: [
          "La(OH)₃ < Gd(OH)₃ < Lu(OH)₃",
          "La(OH)₃ > Gd(OH)₃ > Lu(OH)₃",
          "All have equal basicity",
          "Gd(OH)₃ is the strongest base",
        ],
        correct: "B",
        topic: "Unit 4: Lanthanoid Contraction",
        explanation:
          "Due to lanthanoid contraction, ionic size decreases from La³⁺ to Lu³⁺, increasing covalent character of M–OH bond and decreasing basicity.",
      },
      {
        text: "Why is Ce⁴⁺ used as a good analytical oxidising reagent?",
        options: [
          "E°(Ce⁴⁺/Ce³⁺) = +1.74 V, so it readily oxidises water slowly and acts as a strong 1-electron oxidant",
          "Ce⁴⁺ is a strong reducing agent",
          "Ce⁴⁺ is radioactive",
          "Ce⁴⁺ forms insoluble oxides",
        ],
        correct: "A",
        topic: "Unit 4: Lanthanoids",
        explanation:
          "E°(Ce⁴⁺/Ce³⁺) = +1.74 V makes Ce⁴⁺ a strong oxidising agent that reverts to the stable +3 state.",
      },
      {
        text: "Which element in the 4f series has a half-filled 4f⁷ shell in its +3 ion?",
        options: ["Eu³⁺", "Gd³⁺", "Tb³⁺", "Sm³⁺"],
        correct: "B",
        topic: "Unit 4: Lanthanoids",
        explanation:
          "Gd (Z = 64, [Xe]4f⁷5d¹6s²) loses 5d¹ and 6s² to form Gd³⁺ with [Xe]4f⁷.",
      },
      {
        text: "Why are 5f orbitals in actinoids more involved in bonding than 4f orbitals in lanthanoids?",
        options: [
          "5f orbitals are less deeply buried and extend further in space than 4f orbitals",
          "5f orbitals have lower energy than 1s",
          "Actinoids have no 6d orbitals",
          "5f orbitals are completely filled",
        ],
        correct: "A",
        topic: "Unit 4: Actinoids",
        explanation:
          "5f orbitals are more spatially extended and closer in energy to 6d and 7s, allowing broader participation in bonding.",
      },
      {
        text: "In the Haber process for ammonia synthesis, which transition metal acts as the catalyst?",
        options: ["Nickel", "Iron (with Mo promoter)", "Platinum", "Copper"],
        correct: "B",
        topic: "Unit 4: Catalysis",
        explanation:
          "Finely divided iron (with molybdenum promoter) catalyses N₂ + 3H₂ ⇌ 2NH₃.",
      },
      {
        text: "Which oxide of chromium is acidic and dissolves in alkali to give chromate ions?",
        options: ["CrO", "Cr₂O₃", "CrO₃", "CrO₂"],
        correct: "C",
        topic: "Unit 4: Oxides",
        explanation:
          "CrO₃ (+6 oxidation state) is acidic; Cr₂O₃ (+3) is amphoteric; CrO (+2) is basic.",
      },
      // Unit 5 (15 Qs)
      {
        text: "How many ions are formed when 1 mole of [Co(NH₃)₆]Cl₃ dissolves in water?",
        options: ["2", "3", "4", "6"],
        correct: "C",
        topic: "Unit 5: Werner's Theory",
        explanation:
          "[Co(NH₃)₆]Cl₃ → [Co(NH₃)₆]³⁺ + 3Cl⁻, yielding 4 ions.",
      },
      {
        text: "What is the IUPAC name of [Pt(NH₃)₂Cl₂]?",
        options: [
          "Diamminedichloridoplatinum(II)",
          "Dichloridodiammineplatinum(II)",
          "Diamminedichloridoplatinate(II)",
          "Diamminedichloridoplatinum(IV)",
        ],
        correct: "A",
        topic: "Unit 5: IUPAC Nomenclature",
        explanation:
          "Alphabetical order: ammine before chlorido, neutral complex with Pt(+2): diamminedichloridoplatinum(II).",
      },
      {
        text: "Which ligand has the highest field strength in the spectrochemical series?",
        options: ["H₂O", "NH₃", "en", "CO"],
        correct: "D",
        topic: "Unit 5: Spectrochemical Series",
        explanation:
          "Among the given ligands, CO (and CN⁻) sit at the strong-field extreme of the spectrochemical series.",
      },
      {
        text: "Which complex has a square planar geometry and is diamagnetic?",
        options: ["[NiCl₄]²⁻", "[Ni(CN)₄]²⁻", "[CoF₆]³⁻", "[Fe(H₂O)₆]²⁺"],
        correct: "B",
        topic: "Unit 5: VBT",
        explanation:
          "[Ni(CN)₄]²⁻ has dsp² hybridisation with all 8 d-electrons paired, giving square planar diamagnetic geometry.",
      },
      {
        text: "How many unpaired electrons are present in [CoF₆]³⁻ (Co³⁺ = 3d⁶)?",
        options: ["0", "2", "4", "6"],
        correct: "C",
        topic: "Unit 5: CFT & VBT",
        explanation:
          "F⁻ is weak field, giving high-spin t₂g⁴ e_g² configuration with 4 unpaired electrons.",
      },
      {
        text: "Which of the following will NOT show cis-trans geometrical isomerism?",
        options: [
          "[Pt(NH₃)₂Cl₂]",
          "[Co(NH₃)₄Cl₂]⁺",
          "[Cr(NH₃)₃Cl₃]",
          "[Co(NH₃)₅Cl]²⁺",
        ],
        correct: "D",
        topic: "Unit 5: Isomerism",
        explanation:
          "[MA₅B] has all 5 A ligands surrounding B identically, so only one isomer exists.",
      },
      {
        text: "The complex [Co(NH₃)₅(NO₂)]Cl₂ shows which type of structural isomerism with [Co(NH₃)₅(ONO)]Cl₂?",
        options: [
          "Ionisation isomerism",
          "Linkage isomerism",
          "Coordination isomerism",
          "Hydrate isomerism",
        ],
        correct: "B",
        topic: "Unit 5: Structural Isomerism",
        explanation:
          "NO₂⁻ binds through N or O, giving linkage isomers.",
      },
      {
        text: "If Δ_o = 18,000 cm⁻¹ for [Co(H₂O)₆]³⁺, what will be Δ_t for [CoCl₄]⁻ assuming identical ligand strength (approx)?",
        options: ["8,000 cm⁻¹", "18,000 cm⁻¹", "40,500 cm⁻¹", "9,000 cm⁻¹"],
        correct: "A",
        topic: "Unit 5: Crystal Field Splitting",
        explanation:
          "Δ_t = (4/9) Δ_o = (4/9) × 18,000 = 8,000 cm⁻¹.",
      },
      {
        text: "Which complex is used in chemotherapy to inhibit tumour growth?",
        options: [
          "trans-[Pt(NH₃)₂Cl₂]",
          "cis-[Pt(NH₃)₂Cl₂] (cisplatin)",
          "K₄[Fe(CN)₆]",
          "[Ni(DMG)₂]",
        ],
        correct: "B",
        topic: "Unit 5: Applications",
        explanation:
          "cis-platin (cis-[Pt(NH₃)₂Cl₂]) is widely used in cancer chemotherapy; the trans isomer is biologically inactive against tumours.",
      },
      {
        text: "What is the EAN / oxidation state of Fe in Fe(CO)₅?",
        options: ["+2", "+3", "0", "−2"],
        correct: "C",
        topic: "Unit 5: Metal Carbonyls",
        explanation:
          "CO is a neutral ligand, so Fe in Fe(CO)₅ has oxidation state 0.",
      },
      {
        text: "Why is [Fe(CN)₆]⁴⁻ much more stable than [Fe(H₂O)₆]²⁺?",
        options: [
          "H₂O is larger than CN⁻",
          "CN⁻ is a strong-field ligand producing large Δ_o and high CFSE (t₂g⁶ e_g⁰), plus π-backbonding",
          "Fe is in +3 state in [Fe(CN)₆]⁴⁻",
          "CN⁻ is a hexadentate ligand",
        ],
        correct: "B",
        topic: "Unit 5: Stability of Complexes",
        explanation:
          "Strong-field CN⁻ gives large CFSE (−2.4 Δ_o) and synergic π-backbonding, conferring high thermodynamic stability.",
      },
      {
        text: "What is the coordination number and oxidation number of Co in K₃[Co(C₂O₄)₃]?",
        options: [
          "CN = 3, ON = +3",
          "CN = 6, ON = +3",
          "CN = 6, ON = +2",
          "CN = 3, ON = +2",
        ],
        correct: "B",
        topic: "Unit 5: Coordination & Oxidation Numbers",
        explanation:
          "Three bidentate oxalate ligands give CN = 6; +3 + x + 3(−2) = 0 => x = +3.",
      },
      {
        text: "Which of the following exhibits optical isomerism?",
        options: [
          "trans-[Co(NH₃)₄Cl₂]⁺",
          "[Co(NH₃)₆]³⁺",
          "d/l-[Co(en)₃]³⁺",
          "[Pt(NH₃)₂Cl₂]",
        ],
        correct: "C",
        topic: "Unit 5: Optical Isomerism",
        explanation:
          "Tris(ethane-1,2-diamine)cobalt(III) ion [Co(en)₃]³⁺ has a propeller-like chiral structure with d and l enantiomers.",
      },
      {
        text: "In [Cu(NH₃)₄]²⁺, what is the colour of the complex ion and how many unpaired electrons does Cu²⁺ (3d⁹) have?",
        options: [
          "Deep blue; 1 unpaired electron",
          "Colourless; 0 unpaired electrons",
          "Green; 2 unpaired electrons",
          "Pink; 5 unpaired electrons",
        ],
        correct: "A",
        topic: "Unit 5: Colour & Magnetism",
        explanation:
          "[Cu(NH₃)₄]²⁺ is deep blue in colour and has 1 unpaired electron (3d⁹).",
      },
      {
        text: "Nickel(II) ions are quantitatively detected in qualitative analysis using dimethylglyoxime (DMG), forming a:",
        options: [
          "Blue soluble complex",
          "Bright red chelate precipitate [Ni(DMG)₂]",
          "White precipitate",
          "Yellow gas",
        ],
        correct: "B",
        topic: "Unit 5: Analytical Applications",
        explanation:
          "Ni²⁺ reacts with DMG in ammoniacal medium to form a scarlet-red square planar chelate complex [Ni(DMG)₂].",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-grand-full",
      slug: "class-12-chem-complete-units-1-to-5-grand-mock",
      title: "Class 12 Chemistry Grand Full-Subject Mock (All 5 Units: Chapters 1–5)",
      difficulty: "Advanced",
      durationMinutes: 75,
      isFeatured: true,
      tags: ["Class 12 Chemistry", "Grand Mock", "Full Syllabus", "Units 1-5", "JEE", "NEET", "CBSE"],
      topics: [
        "Unit 1: Solutions",
        "Unit 2: Electrochemistry",
        "Unit 3: Chemical Kinetics",
        "Unit 4: The d- and f-Block Elements",
        "Unit 5: Coordination Compounds",
      ],
      negativeMarkingNote:
        "Competitive CBT pattern: +4 marks for each correct answer and −1 mark for each incorrect answer.",
      description:
        "Flagship 50-question Grand Mock Test covering all 5 NCERT Class 12 Chemistry units (10 high-yield questions per chapter) with competitive +4/−1 marking.",
    },
    [
      // Unit 1 (10 Qs)
      {
        text: "What is the molarity of pure water at 298 K (density = 1 g mL⁻¹)?",
        options: ["18 M", "55.55 M", "1.0 M", "100 M"],
        correct: "B",
        topic: "Unit 1: Solutions",
        explanation:
          "1 L of pure water weighs 1000 g. Moles = 1000 / 18 = 55.55 mol, so Molarity = 55.55 M.",
        negativeMarks: 1,
      },
      {
        text: "Which pair of liquids forms a minimum boiling azeotrope?",
        options: [
          "HNO₃ + H₂O",
          "HCl + H₂O",
          "Ethanol + Water",
          "Chloroform + Acetone",
        ],
        correct: "C",
        topic: "Unit 1: Solutions",
        explanation:
          "Ethanol + Water (~95.5% ethanol) shows positive deviation and forms a minimum boiling azeotrope.",
        negativeMarks: 1,
      },
      {
        text: "If K_H for O₂ in water is 34.86 kbar at 293 K and partial pressure of O₂ is 0.21 bar, what is its mole fraction in water?",
        options: ["6.02 × 10⁻⁶", "1.66 × 10⁵", "2.1 × 10⁻⁴", "3.48 × 10⁻⁵"],
        correct: "A",
        topic: "Unit 1: Solutions",
        explanation:
          "x = p / K_H = 0.21 / 34860 = 6.02 × 10⁻⁶.",
        negativeMarks: 1,
      },
      {
        text: "Two solutions A (0.1 M urea) and B (0.1 M NaCl) are separated by a semipermeable membrane. Net flow of water occurs:",
        options: [
          "From B to A",
          "From A to B",
          "No net flow occurs",
          "Both solutes cross the membrane",
        ],
        correct: "B",
        topic: "Unit 1: Solutions",
        explanation:
          "0.1 M NaCl has twice the particle concentration (i ≈ 2) and higher osmotic pressure than 0.1 M urea, so water flows from hypotonic A to hypertonic B.",
        negativeMarks: 1,
      },
      {
        text: "Which colligative property is best suited for finding the molar mass of haemoglobin?",
        options: [
          "Elevation of boiling point",
          "Depression of freezing point",
          "Osmotic pressure",
          "Relative lowering of vapour pressure",
        ],
        correct: "C",
        topic: "Unit 1: Solutions",
        explanation:
          "Osmotic pressure avoids heating/freezing that denatures proteins and gives large measurable values.",
        negativeMarks: 1,
      },
      {
        text: "If benzoic acid dimerises completely in benzene (α = 1), what is its van't Hoff factor i?",
        options: ["2", "1", "0.5", "0.25"],
        correct: "C",
        topic: "Unit 1: Solutions",
        explanation:
          "2 C₆H₅COOH → (C₆H₅COOH)₂ halves the particle count, so i = 0.5.",
        negativeMarks: 1,
      },
      {
        text: "Adding common salt to ice lowers the melting point of ice because:",
        options: [
          "Salt releases heat",
          "Dissolved Na⁺ and Cl⁻ lower the vapour pressure of liquid water, depressing freezing point",
          "Salt increases external pressure",
          "Ice becomes covalent",
        ],
        correct: "B",
        topic: "Unit 1: Solutions",
        explanation:
          "Solute particles lower the vapour pressure of the liquid phase, so solid-liquid equilibrium occurs at a lower temperature (ΔT_f).",
        negativeMarks: 1,
      },
      {
        text: "For a non-ideal solution with negative deviation from Raoult's law:",
        options: [
          "A–B interactions < A–A and B–B",
          "A–B interactions > A–A and B–B",
          "Δ_mix H > 0",
          "Δ_mix V > 0",
        ],
        correct: "B",
        topic: "Unit 1: Solutions",
        explanation:
          "Stronger A–B attractions reduce escaping tendency, lowering vapour pressure.",
        negativeMarks: 1,
      },
      {
        text: "What is the molality of a 1 M NaNO₃ solution if its density is 1.25 g mL⁻¹? (M_NaNO₃ = 85 g mol⁻¹)",
        options: ["0.80 m", "0.858 m", "1.00 m", "1.25 m"],
        correct: "B",
        topic: "Unit 1: Solutions",
        explanation:
          "1 L weighs 1250 g and contains 85 g NaNO₃, so mass of water = 1250 − 85 = 1165 g = 1.165 kg. m = 1 / 1.165 = 0.858 m.",
        negativeMarks: 1,
      },
      {
        text: "Which concentration term does NOT change when temperature increases from 25 °C to 60 °C?",
        options: ["Molarity", "Normality", "% (w/v)", "Molality"],
        correct: "D",
        topic: "Unit 1: Solutions",
        explanation:
          "Molality depends only on masses (moles/kg), which are temperature-independent.",
        negativeMarks: 1,
      },
      // Unit 2 (10 Qs)
      {
        text: "In a galvanic cell, if E°_cell = +0.59 V and n = 2 at 298 K, what is the equilibrium constant K_c?",
        options: ["10¹⁰", "10²⁰", "10⁵", "10⁴⁰"],
        correct: "B",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "log K_c = (n E°_cell) / 0.059 = (2 × 0.59) / 0.059 = 20 => K_c = 10²⁰.",
        negativeMarks: 1,
      },
      {
        text: "How many Faradays are needed to deposit 1 mole of Cr from Cr₂O₇²⁻ in acidic medium?",
        options: ["3 F", "6 F", "12 F", "2 F"],
        correct: "B",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "Cr₂O₇²⁻ (+6) + 14H⁺ + 12e⁻ → 2Cr (0) + 7H₂O. Producing 2 mol Cr requires 12 F, so 1 mol Cr requires 6 F.",
        negativeMarks: 1,
      },
      {
        text: "Given Λ_m°(BaCl₂) = 280, Λ_m°(NaCl) = 126, Λ_m°(NaOH) = 248 S cm² mol⁻¹, find Λ_m°(Ba(OH)₂).",
        options: ["524 S cm² mol⁻¹", "402 S cm² mol⁻¹", "654 S cm² mol⁻¹", "262 S cm² mol⁻¹"],
        correct: "A",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "Λ_m°(Ba(OH)₂) = Λ_m°(BaCl₂) + 2 Λ_m°(NaOH) − 2 Λ_m°(NaCl) = 280 + 496 − 252 = 524 S cm² mol⁻¹.",
        negativeMarks: 1,
      },
      {
        text: "On diluting both a strong electrolyte (KCl) and a weak electrolyte (CH₃COOH) 10 times:",
        options: [
          "Both show small linear increase in Λ_m",
          "KCl shows small increase in Λ_m, while CH₃COOH shows a steep increase in Λ_m",
          "Both show steep decrease in Λ_m",
          "KCl shows steep increase while CH₃COOH stays constant",
        ],
        correct: "B",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "KCl is already 100% ionised (Λ_m rises slightly as interionic attraction drops), whereas CH₃COOH increases its degree of dissociation α sharply.",
        negativeMarks: 1,
      },
      {
        text: "Which electrode is used as the reference electrode with assigned potential 0.00 V?",
        options: [
          "Calomel electrode",
          "Standard Hydrogen Electrode (SHE)",
          "Silver-silver chloride electrode",
          "Daniell half-cell",
        ],
        correct: "B",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "SHE: Pt(s) | H₂(g, 1 bar) | H⁺(aq, 1 M) has E° = 0.00 V at all temperatures.",
        negativeMarks: 1,
      },
      {
        text: "In an H₂–O₂ fuel cell, the overall reaction is:",
        options: [
          "2H₂(g) + O₂(g) → 2H₂O(l)",
          "H₂ + O₂ → H₂O₂",
          "2H₂O → 2H₂ + O₂",
          "H₂ + 2OH⁻ → 2H₂O + 2e⁻",
        ],
        correct: "A",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Net: 2H₂ + O₂ → 2H₂O.",
        negativeMarks: 1,
      },
      {
        text: "What happens at the cathode during electrolysis of aqueous CuCl₂ with Pt electrodes?",
        options: [
          "H₂ gas is liberated",
          "Cu²⁺ is reduced to Cu(s)",
          "Cl₂ gas is liberated",
          "O₂ gas is liberated",
        ],
        correct: "B",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "E°(Cu²⁺/Cu) = +0.34 V > E°(H⁺/H₂) = 0.00 V, so Cu²⁺ reduces preferentially at the cathode.",
        negativeMarks: 1,
      },
      {
        text: "In the Nernst equation, increasing the concentration of product ions while keeping reactant ions constant causes E_cell to:",
        options: ["Increase", "Decrease", "Remain unchanged", "Equal E°_cell"],
        correct: "B",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "Increasing product concentration increases Q, so −(0.059/n) log Q becomes more negative, lowering E_cell.",
        negativeMarks: 1,
      },
      {
        text: "Galvanisation protects iron from rusting by coating it with:",
        options: ["Tin", "Copper", "Zinc", "Lead"],
        correct: "C",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "Zinc has more negative E° (−0.76 V) than Fe (−0.44 V), providing both barrier and sacrificial protection.",
        negativeMarks: 1,
      },
      {
        text: "Which quantity is measured in S m⁻¹?",
        options: ["Conductance (G)", "Conductivity (κ)", "Molar conductivity (Λ_m)", "Cell constant (G*)"],
        correct: "B",
        topic: "Unit 2: Electrochemistry",
        explanation:
          "Conductivity κ = G × (l/A) has SI unit S m⁻¹.",
        negativeMarks: 1,
      },
      // Unit 3 (10 Qs)
      {
        text: "For a first-order reaction, what fraction of the initial reactant remains after 3 half-lives?",
        options: ["1/4 (25%)", "1/8 (12.5%)", "1/16 (6.25%)", "1/3 (33.3%)"],
        correct: "B",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "Remaining fraction = (1/2)^n = (1/2)³ = 1/8 = 12.5%.",
        negativeMarks: 1,
      },
      {
        text: "Which statement is TRUE for a zero-order reaction?",
        options: [
          "t_1/2 is independent of [R]₀",
          "Rate is constant and equal to rate constant k throughout the reaction",
          "Unit of k is s⁻¹",
          "log[R] vs t is linear",
        ],
        correct: "B",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "For zero order, Rate = k [R]⁰ = k, which stays constant until [R] drops to 0.",
        negativeMarks: 1,
      },
      {
        text: "In the Arrhenius equation k = A e^(−E_a/RT), as T → ∞, k approaches:",
        options: ["0", "A", "E_a / R", "∞"],
        correct: "B",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "As T → ∞, E_a / RT → 0, so e⁰ = 1 and k → A (frequency factor).",
        negativeMarks: 1,
      },
      {
        text: "For the reaction N₂(g) + 3H₂(g) → 2NH₃(g), if −d[H₂]/dt = 3 × 10⁻⁴ mol L⁻¹ s⁻¹, what is d[NH₃]/dt?",
        options: [
          "2 × 10⁻⁴ mol L⁻¹ s⁻¹",
          "3 × 10⁻⁴ mol L⁻¹ s⁻¹",
          "4.5 × 10⁻⁴ mol L⁻¹ s⁻¹",
          "1 × 10⁻⁴ mol L⁻¹ s⁻¹",
        ],
        correct: "A",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "−⅓ d[H₂]/dt = +½ d[NH₃]/dt => d[NH₃]/dt = (2/3) × 3 × 10⁻⁴ = 2 × 10⁻⁴ mol L⁻¹ s⁻¹.",
        negativeMarks: 1,
      },
      {
        text: "A reaction has rate law Rate = k [A]^(1/2) [B]^(1/2). If concentrations of both A and B are quadrupled, the rate increases by:",
        options: ["2 times", "4 times", "8 times", "16 times"],
        correct: "B",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "Overall order = 1/2 + 1/2 = 1. Multiplying both [A] and [B] by 4 increases rate by 4^(1/2) × 4^(1/2) = 4 times.",
        negativeMarks: 1,
      },
      {
        text: "Why does a small increase in temperature cause a large increase in reaction rate?",
        options: [
          "Collision frequency increases by 100%",
          "The fraction of molecules with energy ≥ E_a increases exponentially",
          "Activation energy drops to zero",
          "Reaction becomes exothermic",
        ],
        correct: "B",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "Collision frequency rises only slightly (~1–2%), whereas the Boltzmann factor e^(−E_a/RT) increases dramatically.",
        negativeMarks: 1,
      },
      {
        text: "Which of the following is an example of a pseudo first-order reaction?",
        options: [
          "2N₂O₅ → 4NO₂ + O₂",
          "Acid-catalysed hydrolysis of ethyl acetate in excess water",
          "Thermal decomposition of NH₃ on Pt",
          "2NO + O₂ → 2NO₂",
        ],
        correct: "B",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "Excess water keeps [H₂O] effectively constant, turning a bimolecular reaction into pseudo first-order.",
        negativeMarks: 1,
      },
      {
        text: "If E_a(forward) = 50 kJ mol⁻¹ and E_a(backward) = 75 kJ mol⁻¹, the reaction is:",
        options: [
          "Endothermic with ΔH = +25 kJ mol⁻¹",
          "Exothermic with ΔH = −25 kJ mol⁻¹",
          "Thermoneutral",
          "Endothermic with ΔH = +125 kJ mol⁻¹",
        ],
        correct: "B",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "ΔH = E_a(f) − E_a(b) = 50 − 75 = −25 kJ mol⁻¹ (exothermic).",
        negativeMarks: 1,
      },
      {
        text: "What is the half-life of a first-order reaction with rate constant k = 2.31 × 10⁻² min⁻¹?",
        options: ["30 min", "15 min", "60 min", "43.3 min"],
        correct: "A",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "t_1/2 = 0.693 / 0.0231 = 30 min.",
        negativeMarks: 1,
      },
      {
        text: "In a multi-step reaction, molecularity is defined for:",
        options: [
          "The overall balanced equation",
          "Each individual elementary step",
          "Only zero-order reactions",
          "Only gaseous reactions",
        ],
        correct: "B",
        topic: "Unit 3: Chemical Kinetics",
        explanation:
          "Molecularity has meaning only for elementary steps, not for overall complex reactions.",
        negativeMarks: 1,
      },
      // Unit 4 (10 Qs)
      {
        text: "Which 3d metal shows the maximum number of oxidation states?",
        options: ["Sc", "Ti", "Mn", "Zn"],
        correct: "C",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "Manganese shows +2, +3, +4, +5, +6, and +7 oxidation states.",
        negativeMarks: 1,
      },
      {
        text: "What is the ground-state electronic configuration of Cu²⁺ (Z = 29)?",
        options: ["[Ar] 3d⁹", "[Ar] 3d⁸ 4s¹", "[Ar] 3d¹⁰", "[Ar] 3d⁷ 4s²"],
        correct: "A",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "Cu is [Ar]3d¹⁰4s¹; removing 2 electrons (one 4s, one 3d) leaves [Ar]3d⁹.",
        negativeMarks: 1,
      },
      {
        text: "Which ion is paramagnetic with spin-only magnetic moment 2.84 BM?",
        options: ["Ti³⁺", "V³⁺", "Cr³⁺", "Mn²⁺"],
        correct: "B",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "2.84 BM = √8 => n(n+2) = 8 => n = 2 unpaired electrons, corresponding to V³⁺ (3d²) or Ni²⁺ (3d⁸).",
        negativeMarks: 1,
      },
      {
        text: "When orange K₂Cr₂O₇ solution is treated with KOH, it turns yellow due to formation of:",
        options: ["CrO₄²⁻", "Cr³⁺", "CrO₅", "Cr₂O₃"],
        correct: "A",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "Cr₂O₇²⁻ (orange) + 2OH⁻ → 2CrO₄²⁻ (yellow) + H₂O.",
        negativeMarks: 1,
      },
      {
        text: "In acidic medium, how many moles of Fe²⁺ are oxidised by 1 mole of KMnO₄?",
        options: ["1", "3", "5", "6"],
        correct: "C",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.",
        negativeMarks: 1,
      },
      {
        text: "Which lanthanoid ion is used as a strong reducing agent in +2 state because it oxidises to +3?",
        options: ["Ce⁴⁺", "Eu²⁺", "Lu³⁺", "La³⁺"],
        correct: "B",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "Eu²⁺ (4f⁷) readily oxidises to Eu³⁺ in aqueous solution, acting as a strong reducing agent.",
        negativeMarks: 1,
      },
      {
        text: "Why do Zr and Hf occur together in nature and are difficult to separate?",
        options: [
          "Both are radioactive",
          "Lanthanoid contraction gives them nearly identical atomic/ionic radii",
          "Both are non-metals",
          "They form identical isotopes",
        ],
        correct: "B",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "Lanthanoid contraction makes 4d (Zr) and 5d (Hf) radii almost equal, giving very similar chemical properties.",
        negativeMarks: 1,
      },
      {
        text: "Which statement about Zn, Cd, and Hg is TRUE?",
        options: [
          "They are typical transition elements",
          "They have high enthalpies of atomisation",
          "They are d-block elements but NOT transition elements",
          "They form coloured +2 aqueous ions",
        ],
        correct: "C",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "Because they have completely filled d¹⁰ shells in ground and +2 states, they belong to the d-block but are not transition elements.",
        negativeMarks: 1,
      },
      {
        text: "Which oxide of manganese is strongly acidic and volatile oil-like?",
        options: ["MnO", "Mn₂O₃", "MnO₂", "Mn₂O₇"],
        correct: "D",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "Mn₂O₇ (Mn in +7 state) is a covalent green oil that dissolves in water to form HMnO₄.",
        negativeMarks: 1,
      },
      {
        text: "Which statement correctly differentiates actinoids from lanthanoids?",
        options: [
          "Lanthanoids are all radioactive; actinoids are stable",
          "Actinoids show a wider range of oxidation states (+3 to +7) than lanthanoids",
          "Lanthanoids form stronger complexes than actinoids",
          "Actinoid contraction is smaller than lanthanoid contraction",
        ],
        correct: "B",
        topic: "Unit 4: d- and f-Block Elements",
        explanation:
          "Comparable energies of 5f, 6d, and 7s orbitals allow actinoids to show oxidation states from +3 up to +7.",
        negativeMarks: 1,
      },
      // Unit 5 (10 Qs)
      {
        text: "What is the secondary valency of Co in [Co(NH₃)₅Cl]Cl₂?",
        options: ["2", "3", "5", "6"],
        correct: "D",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "Five NH₃ + one Cl⁻ inside the coordination sphere give coordination number (secondary valency) = 6.",
        negativeMarks: 1,
      },
      {
        text: "Which of the following is a hexadentate ligand?",
        options: ["en", "ox²⁻", "EDTA⁴⁻", "dien"],
        correct: "C",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "EDTA⁴⁻ has 6 donor atoms (2 N and 4 O).",
        negativeMarks: 1,
      },
      {
        text: "What is the IUPAC name of [Cr(NH₃)₃(H₂O)₃]Cl₃?",
        options: [
          "Triamminetriaquachromium(III) chloride",
          "Triaquatriamminechromium(III) chloride",
          "Triamminetriaquachromate(III) chloride",
          "Chromium(III) triamminetriaquachloride",
        ],
        correct: "A",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "Alphabetical order: ammine before aqua, neutral/cationic complex ends in chromium(III) chloride.",
        negativeMarks: 1,
      },
      {
        text: "Which pair represents ionisation isomers?",
        options: [
          "[Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅(ONO)]Cl₂",
          "[Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅(SO₄)]Br",
          "[Cr(H₂O)₆]Cl₃ and [Cr(H₂O)₅Cl]Cl₂·H₂O",
          "[Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]",
        ],
        correct: "B",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "[Co(NH₃)₅Br]SO₄ gives SO₄²⁻ in solution, whereas [Co(NH₃)₅(SO₄)]Br gives Br⁻.",
        negativeMarks: 1,
      },
      {
        text: "Which of the following complexes is optically inactive?",
        options: [
          "cis-[Co(en)₂Cl₂]⁺",
          "trans-[Co(en)₂Cl₂]⁺",
          "[Co(en)₃]³⁺",
          "cis-[Cr(ox)₂Cl₂]³⁻",
        ],
        correct: "B",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "trans-[Co(en)₂Cl₂]⁺ is symmetrical (achiral) and optically inactive.",
        negativeMarks: 1,
      },
      {
        text: "What is the hybridisation of Ni in [Ni(CN)₄]²⁻?",
        options: ["sp³", "dsp²", "sp³d²", "d²sp³"],
        correct: "B",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "CN⁻ pairs the 3d⁸ electrons of Ni²⁺, vacating one 3d orbital for dsp² square planar hybridisation.",
        negativeMarks: 1,
      },
      {
        text: "For a d⁴ metal ion in an octahedral field with Δ_o > P, the CFT configuration is:",
        options: ["t₂g³ e_g¹", "t₂g⁴ e_g⁰", "t₂g² e_g²", "t₂g⁰ e_g⁴"],
        correct: "B",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "When Δ_o > P (strong field), the 4th electron pairs in t₂g giving low-spin t₂g⁴ e_g⁰.",
        negativeMarks: 1,
      },
      {
        text: "Which complex absorbs the shortest wavelength (highest energy) of light?",
        options: [
          "[Co(NH₃)₅Cl]²⁺",
          "[Co(NH₃)₅(H₂O)]³⁺",
          "[Co(NH₃)₆]³⁺",
          "[Co(CN)₆]³⁻",
        ],
        correct: "D",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "CN⁻ is the strongest-field ligand among Cl⁻, H₂O, NH₃, and CN⁻, giving the largest Δ_o and shortest absorbed wavelength.",
        negativeMarks: 1,
      },
      {
        text: "In metal carbonyls, synergic bonding involves:",
        options: [
          "Only σ-donation from CO to metal",
          "σ-donation from CO to metal AND π-backbonding from filled metal d-orbitals to vacant π* of CO",
          "Ionic bonding only",
          "Hydrogen bonding between CO ligands",
        ],
        correct: "B",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "Synergic bonding combines L→M σ donation with M→L π-backbonding, reinforcing both bonds.",
        negativeMarks: 1,
      },
      {
        text: "Which complex is used to remove excess copper in Wilson's disease?",
        options: ["Cisplatin", "EDTA", "D-penicillamine", "Desferrioxamine B"],
        correct: "C",
        topic: "Unit 5: Coordination Compounds",
        explanation:
          "NCERT Section 5.7: Excess copper is removed by chelating ligands D-penicillamine and desferrioxamine B (desferrioxamine B for iron, D-penicillamine for copper).",
        negativeMarks: 1,
      },
    ]
  ),
];
