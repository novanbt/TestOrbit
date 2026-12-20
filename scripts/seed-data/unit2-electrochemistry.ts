import { buildSeedEntry, type SeedTestEntry } from "./types";

export const UNIT2_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "test-chem12-u2-t1",
      slug: "class-12-chem-u2-t1-galvanic-nernst-gibbs",
      title: "Class 12 Chemistry Unit 2 (Topic 1): Galvanic Cells, Nernst Equation & Gibbs Energy",
      difficulty: "Intermediate",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 2", "Electrochemistry", "Nernst Equation", "Topic Test"],
      topics: [
        "Daniell Cell & Salt Bridge",
        "Standard Hydrogen Electrode (SHE)",
        "Electrochemical Series & Reducing/Oxidising Power",
        "Nernst Equation & Equilibrium Constant",
        "Gibbs Free Energy & Cell Potential",
      ],
      description:
        "Focused topic test on galvanic cells, cell representation, SHE, Nernst equation calculations, equilibrium constant (K_c), and Δ_r G° = −nFE°.",
    },
    [
      {
        text: "In a Daniell cell (Zn | Zn²⁺ || Cu²⁺ | Cu) with E°_cell = 1.1 V, what happens if an external opposing potential greater than 1.1 V is applied?",
        options: [
          "Electrons continue flowing from Zn to Cu",
          "The cell stops functioning completely",
          "Reaction reverses: electrons flow from Cu to Zn and Zn²⁺ deposits on Zn",
          "Current increases in the forward direction",
        ],
        correct: "C",
        topic: "Daniell Cell",
        explanation:
          "When E_ext > 1.1 V, the cell behaves as an electrolytic cell: electrons flow from Cu to Zn, Cu dissolves at anode, and Zn deposits at cathode.",
      },
      {
        text: "In standard IUPAC cell notation Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s), the double vertical line (||) represents:",
        options: [
          "Phase boundary",
          "Metallic wire",
          "Salt bridge",
          "Standard hydrogen electrode",
        ],
        correct: "C",
        topic: "Cell Representation",
        explanation:
          "A single vertical line denotes phase boundary between metal and electrolyte, while a double vertical line represents the salt bridge.",
      },
      {
        text: "By convention, the standard electrode potential of the Standard Hydrogen Electrode (SHE) at all temperatures is taken as:",
        options: ["+1.00 V", "0.00 V", "−0.76 V", "+0.34 V"],
        correct: "B",
        topic: "Standard Hydrogen Electrode",
        explanation:
          "Pt(s) | H₂(g, 1 bar) | H⁺(aq, 1 M) is assigned a standard electrode potential of exactly zero at all temperatures.",
      },
      {
        text: "Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V, what is E°_cell for Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)?",
        options: ["+0.42 V", "−1.10 V", "+1.10 V", "−0.42 V"],
        correct: "C",
        topic: "Standard Cell Potential",
        explanation:
          "E°_cell = E°_cathode − E°_anode = 0.34 − (−0.76) = +1.10 V.",
      },
      {
        text: "In the electrochemical series, a species with a very high positive standard reduction potential (e.g., F₂/F⁻ with E° = +2.87 V) is:",
        options: [
          "The strongest reducing agent",
          "The strongest oxidising agent",
          "Unreactive in redox reactions",
          "Unable to oxidise H₂O",
        ],
        correct: "B",
        topic: "Electrochemical Series",
        explanation:
          "Higher standard reduction potential means greater tendency to gain electrons (get reduced), making F₂ the strongest oxidising agent.",
      },
      {
        text: "At 298 K, the Nernst equation for a general reaction aA + bB → cC + dD involving n electrons is:",
        options: [
          "E_cell = E°_cell − (0.059 / n) log Q",
          "E_cell = E°_cell + (0.059 / n) log Q",
          "E_cell = E°_cell − (0.059 × n) log Q",
          "E_cell = E°_cell − (2.303 RT / F) ln Q",
        ],
        correct: "A",
        topic: "Nernst Equation",
        explanation:
          "At 298 K, 2.303 RT / F = 0.059 V, so E_cell = E°_cell − (0.059 / n) log([C]^c [D]^d / [A]^a [B]^b).",
      },
      {
        text: "For the cell Mg(s) | Mg²⁺(0.001 M) || Cu²⁺(0.0001 M) | Cu(s), if E°_cell = 2.71 V, what is E_cell at 298 K?",
        options: ["2.71 V", "2.68 V", "2.74 V", "2.65 V"],
        correct: "B",
        topic: "Nernst Equation Numerical",
        explanation:
          "n = 2. Q = [Mg²⁺]/[Cu²⁺] = 10⁻³ / 10⁻⁴ = 10. E_cell = 2.71 − (0.059 / 2) log 10 = 2.71 − 0.0295 = 2.68 V.",
      },
      {
        text: "At equilibrium in a galvanic cell, which of the following is true?",
        options: [
          "E°_cell = 0",
          "E_cell = 0 and Q = K_c",
          "Δ_r G° = 0",
          "n = 0",
        ],
        correct: "B",
        topic: "Equilibrium Constant",
        explanation:
          "At equilibrium, no net current flows so E_cell = 0 and reaction quotient Q equals K_c, giving E°_cell = (0.059 / n) log K_c.",
      },
      {
        text: "For the Daniell cell (E°_cell = 1.1 V, n = 2) at 298 K, what is the approximate value of log K_c?",
        options: ["18.6", "37.3", "9.3", "1.1"],
        correct: "B",
        topic: "Equilibrium Constant",
        explanation:
          "log K_c = (n E°_cell) / 0.059 = (2 × 1.1) / 0.059 ≈ 37.29 (so K_c ≈ 2 × 10³⁷).",
      },
      {
        text: "The relationship between standard Gibbs energy change (Δ_r G°) and standard cell potential (E°_cell) is:",
        options: [
          "Δ_r G° = +n F E°_cell",
          "Δ_r G° = −n F E°_cell",
          "Δ_r G° = −R T E°_cell",
          "Δ_r G° = −F E°_cell / n",
        ],
        correct: "B",
        topic: "Gibbs Energy",
        explanation:
          "Maximum reversible electrical work done by a galvanic cell equals −Δ_r G = n F E_cell, so Δ_r G° = −n F E°_cell.",
      },
      {
        text: "Is E°_cell an intensive or extensive property, and how does it behave if a cell reaction is multiplied by 2?",
        options: [
          "Extensive; E°_cell doubles",
          "Intensive; E°_cell remains unchanged",
          "Extensive; Δ_r G° remains unchanged",
          "Intensive; n remains unchanged",
        ],
        correct: "B",
        topic: "Thermodynamics of Cells",
        explanation:
          "E°_cell is an intensive property (independent of amount), whereas Δ_r G° = −nFE°_cell is extensive and doubles when n doubles.",
      },
      {
        text: "Calculate Δ_r G° for the Daniell cell reaction Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) if E°_cell = 1.1 V and F = 96500 C mol⁻¹.",
        options: ["−106.15 kJ mol⁻¹", "−212.3 kJ mol⁻¹", "+212.3 kJ mol⁻¹", "−424.6 kJ mol⁻¹"],
        correct: "B",
        topic: "Gibbs Energy Numerical",
        explanation:
          "Δ_r G° = −2 × 96500 × 1.1 = −212,300 J mol⁻¹ = −212.3 kJ mol⁻¹.",
      },
      {
        text: "What is the reduction potential of a hydrogen electrode in contact with a solution of pH = 10 at 298 K (p_H₂ = 1 bar)?",
        options: ["0.00 V", "−0.59 V", "+0.59 V", "−0.295 V"],
        correct: "B",
        topic: "Nernst Equation Numerical",
        explanation:
          "For H⁺ + e⁻ → ½ H₂, E = E° − 0.059 log(1/[H⁺]) = 0 − 0.059 × pH = −0.059 × 10 = −0.59 V.",
      },
      {
        text: "Which metal can displace hydrogen from dilute HCl? (E°: Ag⁺/Ag = +0.80 V, Cu²⁺/Cu = +0.34 V, Fe²⁺/Fe = −0.44 V, Au³⁺/Au = +1.40 V)",
        options: ["Ag", "Cu", "Fe", "Au"],
        correct: "C",
        topic: "Electrochemical Series",
        explanation:
          "Metals with negative standard reduction potential (below H⁺/H₂ = 0.00 V) can reduce H⁺ to H₂. Only Fe (−0.44 V) qualifies.",
      },
      {
        text: "What is the primary function of a salt bridge in a galvanic cell?",
        options: [
          "To supply electrons to the external circuit",
          "To maintain electrical neutrality by allowing ion migration without mixing solutions",
          "To increase the concentration of electrolytes",
          "To prevent oxidation at the anode",
        ],
        correct: "B",
        topic: "Galvanic Cells",
        explanation:
          "The salt bridge completes the internal circuit and maintains electrical neutrality in both half-cells by migrating inert ions.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u2-t2",
      slug: "class-12-chem-u2-t2-conductance-kohlrausch",
      title: "Class 12 Chemistry Unit 2 (Topic 2): Conductance, Conductivity & Kohlrausch's Law",
      difficulty: "Intermediate",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 2", "Conductivity", "Kohlrausch Law", "Topic Test"],
      topics: [
        "Electronic vs Ionic Conductance",
        "Conductivity (κ), Cell Constant (G*) & Molar Conductivity (Λ_m)",
        "Variation of κ and Λ_m with Concentration",
        "Kohlrausch's Law of Independent Migration of Ions",
        "Degree of Dissociation & K_a of Weak Electrolytes",
      ],
      description:
        "Practice numericals and concepts on conductivity (κ), molar conductivity (Λ_m), Wheatstone bridge cell constant, Debye-Hückel-Onsager equation, and Kohlrausch's law.",
    },
    [
      {
        text: "How does metallic (electronic) conductance change with an increase in temperature?",
        options: [
          "Increases",
          "Decreases",
          "Remains constant",
          "First increases then drops to zero",
        ],
        correct: "B",
        topic: "Electronic vs Ionic Conductance",
        explanation:
          "In metallic conductors, increasing temperature increases thermal vibration of metal kernels, hindering electron flow and decreasing conductance.",
      },
      {
        text: "The cell constant (G*) of a conductivity cell is defined as:",
        options: ["A / l", "l / A", "R × A", "κ × R / l"],
        correct: "B",
        topic: "Cell Constant",
        explanation:
          "Since R = ρ (l / A), the cell constant G* = l / A = R · κ (with units m⁻¹ or cm⁻¹).",
      },
      {
        text: "If conductivity κ is in S cm⁻¹ and molarity M is in mol L⁻¹, the formula for molar conductivity Λ_m (in S cm² mol⁻¹) is:",
        options: [
          "Λ_m = (κ × 1000) / M",
          "Λ_m = κ / (1000 × M)",
          "Λ_m = κ × M × 1000",
          "Λ_m = κ / M",
        ],
        correct: "A",
        topic: "Molar Conductivity",
        explanation:
          "1 L = 1000 cm³, so Λ_m (S cm² mol⁻¹) = (κ × 1000) / M.",
      },
      {
        text: "Why is alternating current (AC) used instead of direct current (DC) when measuring the resistance of an ionic solution?",
        options: [
          "DC cannot pass through water",
          "DC causes electrolysis and changes the composition of the solution",
          "AC has higher voltage",
          "AC eliminates temperature effects",
        ],
        correct: "B",
        topic: "Measurement of Conductivity",
        explanation:
          "Passing DC through an ionic solution causes electrolysis and concentration polarisation; AC prevents compositional changes.",
      },
      {
        text: "On dilution of an electrolyte solution, how do conductivity (κ) and molar conductivity (Λ_m) change?",
        options: [
          "Both κ and Λ_m increase",
          "κ decreases while Λ_m increases",
          "κ increases while Λ_m decreases",
          "Both κ and Λ_m decrease",
        ],
        correct: "B",
        topic: "Variation with Dilution",
        explanation:
          "Conductivity κ is conductance of 1 cm³ of solution; on dilution, ions per unit volume decrease so κ decreases. Total volume containing 1 mole increases, so Λ_m increases.",
      },
      {
        text: "For strong electrolytes, the variation of molar conductivity with concentration is given by:",
        options: [
          "Λ_m = Λ_m° + A c^(1/2)",
          "Λ_m = Λ_m° − A c^(1/2)",
          "Λ_m = Λ_m° − A c",
          "Λ_m = Λ_m° / c^(1/2)",
        ],
        correct: "B",
        topic: "Debye-Hückel-Onsager Equation",
        explanation:
          "For strong electrolytes, Λ_m = Λ_m° − A c^(1/2), giving a linear plot of Λ_m vs c^(1/2) with intercept Λ_m° and slope −A.",
      },
      {
        text: "Why cannot Λ_m° for a weak electrolyte (like CH₃COOH) be obtained by extrapolating the Λ_m vs c^(1/2) plot to zero concentration?",
        options: [
          "Λ_m decreases steeply near zero concentration",
          "Λ_m increases very steeply at low concentrations due to rapid increase in degree of dissociation α",
          "Weak electrolytes do not conduct at all",
          "The plot is horizontal",
        ],
        correct: "B",
        topic: "Weak Electrolytes",
        explanation:
          "At very low concentrations, α rises sharply toward 1, making Λ_m shoot up steeply so linear extrapolation is impossible; Kohlrausch's law is used instead.",
      },
      {
        text: "According to Kohlrausch's law of independent migration of ions, Λ_m° for CaCl₂ is equal to:",
        options: [
          "λ°(Ca²⁺) + λ°(Cl⁻)",
          "λ°(Ca²⁺) + 2 λ°(Cl⁻)",
          "2 λ°(Ca²⁺) + λ°(Cl⁻)",
          "½ λ°(Ca²⁺) + λ°(Cl⁻)",
        ],
        correct: "B",
        topic: "Kohlrausch's Law",
        explanation:
          "Λ_m° = ν₊ λ₊° + ν₋ λ₋°. For CaCl₂, ν₊ = 1 and ν₋ = 2, so Λ_m°(CaCl₂) = λ°(Ca²⁺) + 2 λ°(Cl⁻).",
      },
      {
        text: "Given Λ_m° for NaCl, HCl, and CH₃COONa as 126.4, 425.9, and 91.0 S cm² mol⁻¹ respectively, calculate Λ_m° for CH₃COOH.",
        options: ["390.5 S cm² mol⁻¹", "461.3 S cm² mol⁻¹", "208.5 S cm² mol⁻¹", "643.3 S cm² mol⁻¹"],
        correct: "A",
        topic: "Kohlrausch's Law Numerical",
        explanation:
          "Λ_m°(CH₃COOH) = Λ_m°(CH₃COONa) + Λ_m°(HCl) − Λ_m°(NaCl) = 91.0 + 425.9 − 126.4 = 390.5 S cm² mol⁻¹.",
      },
      {
        text: "The degree of dissociation (α) of a weak electrolyte at concentration c is related to Λ_m and Λ_m° by:",
        options: ["α = Λ_m° / Λ_m", "α = Λ_m / Λ_m°", "α = (Λ_m / Λ_m°)²", "α = 1 − (Λ_m / Λ_m°)"],
        correct: "B",
        topic: "Degree of Dissociation",
        explanation:
          "For a weak electrolyte, α = Λ_m / Λ_m°.",
      },
      {
        text: "The dissociation constant K_a of a weak monoprotic acid in terms of concentration c, Λ_m, and Λ_m° is:",
        options: [
          "K_a = c Λ_m² / [Λ_m° (Λ_m° − Λ_m)]",
          "K_a = c Λ_m / (Λ_m° − Λ_m)",
          "K_a = Λ_m° / (c Λ_m)",
          "K_a = c (Λ_m° − Λ_m) / Λ_m",
        ],
        correct: "A",
        topic: "Ostwald Dilution Law",
        explanation:
          "Since K_a = c α² / (1 − α) and α = Λ_m / Λ_m°, substituting gives K_a = c Λ_m² / [Λ_m° (Λ_m° − Λ_m)].",
      },
      {
        text: "Resistance of a conductivity cell filled with 0.1 mol L⁻¹ KCl solution (κ = 1.29 S m⁻¹) is 100 Ω. What is the cell constant?",
        options: ["129 m⁻¹", "1.29 m⁻¹", "0.0129 m⁻¹", "12.9 m⁻¹"],
        correct: "A",
        topic: "Cell Constant Numerical",
        explanation:
          "G* = R × κ = 100 Ω × 1.29 S m⁻¹ = 129 m⁻¹ (or 1.29 cm⁻¹).",
      },
      {
        text: "What is the molar conductivity of a 0.02 mol L⁻¹ KCl solution whose conductivity is 0.248 S m⁻¹?",
        options: [
          "1.24 × 10⁻² S m² mol⁻¹",
          "1.24 × 10⁻⁴ S m² mol⁻¹",
          "12.4 S m² mol⁻¹",
          "0.496 S m² mol⁻¹",
        ],
        correct: "A",
        topic: "Molar Conductivity Numerical",
        explanation:
          "c = 0.02 mol L⁻¹ = 20 mol m⁻³. Λ_m = κ / c = 0.248 / 20 = 0.0124 = 1.24 × 10⁻² S m² mol⁻¹.",
      },
      {
        text: "In an aqueous solution at 298 K, which cation has the highest limiting ionic molar conductivity (λ°)?",
        options: ["Na⁺", "K⁺", "H⁺", "Ca²⁺"],
        correct: "C",
        topic: "Ionic Conductivity",
        explanation:
          "H⁺ (349.6 S cm² mol⁻¹) has exceptionally high ionic conductivity in water due to the Grotthuss proton-hopping mechanism.",
      },
      {
        text: "All electrolytes of the same charge type (e.g., NaCl and KCl, both 1:1) have nearly the same value of which parameter in the Debye-Hückel-Onsager equation?",
        options: ["Λ_m°", "Slope constant A", "Cell constant G*", "Specific conductivity κ"],
        correct: "B",
        topic: "Debye-Hückel-Onsager Equation",
        explanation:
          "The slope constant A depends on the stoichiometry/charge type of the electrolyte (1-1, 2-1, 2-2) in a given solvent and temperature.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u2-t3",
      slug: "class-12-chem-u2-t3-electrolysis-batteries-corrosion",
      title: "Class 12 Chemistry Unit 2 (Topic 3): Electrolysis, Batteries & Corrosion",
      difficulty: "Beginner",
      durationMinutes: 20,
      tags: ["Class 12 Chemistry", "Unit 2", "Faraday Laws", "Batteries", "Corrosion"],
      topics: [
        "Faraday's First & Second Laws of Electrolysis",
        "Products of Electrolysis & Overpotential",
        "Primary Batteries (Dry Cell, Mercury Cell)",
        "Secondary Batteries (Lead Storage, Ni-Cd)",
        "H₂-O₂ Fuel Cell & Rusting of Iron",
      ],
      description:
        "Topic test covering Faraday's laws of electrolysis, selective discharge & overpotential, dry cell, mercury cell, lead storage battery, fuel cells, and corrosion prevention.",
    },
    [
      {
        text: "According to Faraday's First Law of Electrolysis, the amount of chemical reaction occurring at an electrode is proportional to:",
        options: [
          "Voltage applied",
          "Quantity of electricity (Q = I × t) passed through the electrolyte",
          "Resistance of the cell",
          "Surface area of the container",
        ],
        correct: "B",
        topic: "Faraday's First Law",
        explanation:
          "Faraday's first law states m = Z I t = Z Q, proportional to the quantity of electricity passed.",
      },
      {
        text: "How many Faradays of electricity are required to reduce 1 mole of MnO₄⁻ to Mn²⁺ in acidic medium?",
        options: ["1 F", "3 F", "5 F", "7 F"],
        correct: "C",
        topic: "Faraday's Laws Numerical",
        explanation:
          "MnO₄⁻ (+7) + 8H⁺ + 5e⁻ → Mn²⁺ (+2) + 4H₂O. Five moles of electrons per mole of MnO₄⁻ require 5 F.",
      },
      {
        text: "If a current of 1.5 A flows through a metallic wire for 2 hours, how many electrons flow through the wire? (F = 96500 C mol⁻¹)",
        options: [
          "6.73 × 10²² electrons",
          "1.12 × 10²⁰ electrons",
          "3.36 × 10²³ electrons",
          "6.02 × 10²³ electrons",
        ],
        correct: "A",
        topic: "Charge & Electrons",
        explanation:
          "Q = 1.5 × (2 × 3600) = 10,800 C. Moles of e⁻ = 10800 / 96500 = 0.1119 mol. Electrons = 0.1119 × 6.022 × 10²³ ≈ 6.74 × 10²².",
      },
      {
        text: "During electrolysis of aqueous NaCl using inert Pt electrodes, why is Cl₂ gas evolved at the anode instead of O₂ gas?",
        options: [
          "Cl⁻ has lower oxidation potential than water",
          "Oxidation of water to O₂ is kinetically slow and requires an extra overpotential",
          "Na⁺ reacts with OH⁻ to block O₂",
          "Pt dissolves in NaCl",
        ],
        correct: "B",
        topic: "Products of Electrolysis",
        explanation:
          "Although O₂ formation is thermodynamically preferred, it has high overpotential (kinetic barrier), so Cl⁻ is oxidised to Cl₂ instead.",
      },
      {
        text: "What are the products of electrolysis of dilute aqueous H₂SO₄ using Pt electrodes?",
        options: [
          "H₂ at cathode, SO₂ at anode",
          "H₂ at cathode, O₂ at anode",
          "O₂ at cathode, H₂ at anode",
          "H₂ at cathode, S₂O₈²⁻ at anode",
        ],
        correct: "B",
        topic: "Products of Electrolysis",
        explanation:
          "In dilute H₂SO₄, H⁺ reduces to H₂ at cathode and H₂O oxidises to O₂ at anode (higher concentration H₂SO₄ yields S₂O₈²⁻).",
      },
      {
        text: "In a Leclanché (dry) cell, what acts as the anode and cathode respectively?",
        options: [
          "Graphite anode, Zn cathode",
          "Zn container anode, carbon (graphite) rod surrounded by MnO₂ + C cathode",
          "HgO anode, Zn cathode",
          "Pb anode, PbO₂ cathode",
        ],
        correct: "B",
        topic: "Primary Batteries",
        explanation:
          "In a dry cell, the zinc container is the anode and a carbon rod surrounded by powdered MnO₂ and carbon acts as the cathode.",
      },
      {
        text: "Why does a mercury cell maintain a nearly constant potential of ~1.35 V throughout its entire lifetime?",
        options: [
          "It uses concentrated H₂SO₄",
          "The overall cell reaction does not involve any ion in solution whose concentration can change",
          "It is continuously recharged by air",
          "Zinc amalgam prevents polarisation",
        ],
        correct: "B",
        topic: "Primary Batteries",
        explanation:
          "Overall reaction: Zn(Hg) + HgO(s) → ZnO(s) + Hg(l). No solution-phase ions appear in the net reaction, keeping E_cell constant.",
      },
      {
        text: "In a lead storage battery during discharging, what happens to the density and concentration of H₂SO₄?",
        options: [
          "Increases",
          "Decreases, as H₂SO₄ is consumed to form PbSO₄ and H₂O",
          "Remains constant",
          "Becomes zero",
        ],
        correct: "B",
        topic: "Secondary Batteries",
        explanation:
          "Discharge reaction: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O. H₂SO₄ is consumed and water is produced, lowering acid density.",
      },
      {
        text: "Which rechargeable battery has a longer life than a lead storage battery, though it is more expensive to manufacture?",
        options: [
          "Dry cell",
          "Mercury cell",
          "Nickel-cadmium cell",
          "Daniell cell",
        ],
        correct: "C",
        topic: "Secondary Batteries",
        explanation:
          "The nickel-cadmium (Ni-Cd) cell has a longer life than a lead storage cell but is costlier.",
      },
      {
        text: "In the H₂–O₂ fuel cell used in the Apollo space programme, the electrolyte commonly used is:",
        options: [
          "Molten NaCl",
          "Concentrated aqueous NaOH or KOH",
          "Dilute H₂SO₄",
          "Ammonium chloride paste",
        ],
        correct: "B",
        topic: "Fuel Cells",
        explanation:
          "H₂ and O₂ are bubbled through porous carbon electrodes into concentrated aqueous NaOH (or KOH), producing electricity and water.",
      },
      {
        text: "Why are fuel cells considered superior to conventional thermal power plants?",
        options: [
          "They operate at 100% thermodynamic efficiency",
          "They have ~70% efficiency (vs ~40% for thermal plants) and are pollution-free",
          "They do not require any electrodes",
          "They store infinite fuel internally",
        ],
        correct: "B",
        topic: "Fuel Cells",
        explanation:
          "Fuel cells convert combustion energy directly to electricity with ~70% efficiency and produce water as a harmless byproduct.",
      },
      {
        text: "During rusting of iron, which reaction takes place at the anodic spot on the iron surface?",
        options: [
          "O₂ + 4H⁺ + 4e⁻ → 2H₂O",
          "2Fe(s) → 2Fe²⁺(aq) + 4e⁻",
          "Fe³⁺ + e⁻ → Fe²⁺",
          "2H₂O + 2e⁻ → H₂ + 2OH⁻",
        ],
        correct: "B",
        topic: "Corrosion",
        explanation:
          "At the anodic spot, iron is oxidised: 2Fe(s) → 2Fe²⁺ + 4e⁻ (E° = −0.44 V).",
      },
      {
        text: "Sacrificial protection prevents iron from rusting by coating or connecting it with a more reactive metal such as:",
        options: ["Copper", "Silver", "Magnesium or Zinc", "Tin"],
        correct: "C",
        topic: "Corrosion Prevention",
        explanation:
          "Mg and Zn have lower (more negative) reduction potentials than Fe, so they corrode preferentially as sacrificial anodes.",
      },
      {
        text: "Calculate the mass of copper deposited at the cathode when a current of 1.5 A is passed for 10 minutes through CuSO₄ solution. (M_Cu = 63.5 g mol⁻¹, F = 96500 C mol⁻¹)",
        options: ["0.296 g", "0.592 g", "1.184 g", "0.148 g"],
        correct: "A",
        topic: "Faraday's Laws Numerical",
        explanation:
          "Q = 1.5 × 600 = 900 C. Mass = (900 × 63.5) / (2 × 96500) = 0.296 g.",
      },
      {
        text: "When the same quantity of electricity is passed through AgNO₃ and CuSO₄ solutions connected in series, the ratio of moles of Ag to Cu deposited is:",
        options: ["1 : 1", "2 : 1", "1 : 2", "1 : 3"],
        correct: "B",
        topic: "Faraday's Second Law",
        explanation:
          "1 F deposits 1 mol Ag⁺ (n = 1) and 0.5 mol Cu²⁺ (n = 2). Thus, moles of Ag : Cu = 1 : 0.5 = 2 : 1.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u2-full",
      slug: "class-12-chem-u2-chapter-full-electrochemistry",
      title: "Class 12 Chemistry Unit 2 Chapter Test: Electrochemistry (Complete NCERT)",
      difficulty: "Intermediate",
      durationMinutes: 40,
      tags: ["Class 12 Chemistry", "Unit 2", "Electrochemistry", "Chapter Test", "NCERT"],
      topics: [
        "Galvanic Cells, SHE & Electrochemical Series",
        "Nernst Equation, Δ_r G° & K_c",
        "Conductance, Conductivity & Molar Conductivity",
        "Kohlrausch's Law & Weak Electrolytes",
        "Faraday's Laws & Electrolysis",
        "Batteries, Fuel Cells & Corrosion",
      ],
      description:
        "Complete 25-question NCERT Unit 2 (Electrochemistry) chapter test covering Nernst numericals, Kohlrausch's law, Faraday calculations, and electrochemical devices.",
    },
    [
      {
        text: "Can you store copper sulphate solution in a zinc pot?",
        options: [
          "Yes, because Zn is unreactive",
          "No, because Zn has lower E° (−0.76 V) than Cu (+0.34 V) and will displace Cu²⁺",
          "Yes, at 298 K only",
          "No, because Cu oxidises Zn²⁺",
        ],
        correct: "B",
        topic: "Electrochemical Series",
        explanation:
          "Zn is more reactive than Cu (E°_cell = +1.10 V), so Zn reduces Cu²⁺ to Cu and dissolves as Zn²⁺.",
      },
      {
        text: "Given standard electrode potentials: K⁺/K = −2.93 V, Ag⁺/Ag = +0.80 V, Hg²⁺/Hg = +0.79 V, Mg²⁺/Mg = −2.37 V, Cr³⁺/Cr = −0.74 V. Arrange the metals in increasing order of reducing power:",
        options: [
          "Ag < Hg < Cr < Mg < K",
          "K < Mg < Cr < Hg < Ag",
          "Ag < Cr < Hg < Mg < K",
          "Hg < Ag < Cr < Mg < K",
        ],
        correct: "A",
        topic: "Electrochemical Series",
        explanation:
          "Lower (more negative) standard reduction potential indicates stronger reducing power. Hence Ag < Hg < Cr < Mg < K.",
      },
      {
        text: "For the cell Cr(s) | Cr³⁺(0.1 M) || Fe²⁺(0.01 M) | Fe(s), E°(Cr³⁺/Cr) = −0.74 V and E°(Fe²⁺/Fe) = −0.44 V. What is E°_cell?",
        options: ["+0.30 V", "−0.30 V", "+1.18 V", "−1.18 V"],
        correct: "A",
        topic: "Standard Cell Potential",
        explanation:
          "E°_cell = E°(Fe²⁺/Fe) − E°(Cr³⁺/Cr) = −0.44 − (−0.74) = +0.30 V.",
      },
      {
        text: "In the cell reaction 2Fe³⁺(aq) + 2I⁻(aq) → 2Fe²⁺(aq) + I₂(s), E°_cell = 0.236 V at 298 K. Calculate Δ_r G°.",
        options: ["−45.55 kJ mol⁻¹", "−22.77 kJ mol⁻¹", "−91.10 kJ mol⁻¹", "+45.55 kJ mol⁻¹"],
        correct: "A",
        topic: "Gibbs Energy Numerical",
        explanation:
          "n = 2. Δ_r G° = −2 × 96500 × 0.236 = −45,548 J mol⁻¹ ≈ −45.55 kJ mol⁻¹.",
      },
      {
        text: "What is the equilibrium constant K_c for the reaction Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s) if E°_cell = 0.46 V at 298 K?",
        options: ["3.92 × 10¹⁵", "1.96 × 10⁷", "3.92 × 10⁷", "6.26 × 10¹⁵"],
        correct: "A",
        topic: "Equilibrium Constant Numerical",
        explanation:
          "log K_c = (2 × 0.46) / 0.059 = 15.593 => K_c = 10^(15.593) ≈ 3.92 × 10¹⁵.",
      },
      {
        text: "The conductivity of 0.20 M KCl solution at 298 K is 0.0248 S cm⁻¹. What is its molar conductivity?",
        options: ["124 S cm² mol⁻¹", "12.4 S cm² mol⁻¹", "248 S cm² mol⁻¹", "49.6 S cm² mol⁻¹"],
        correct: "A",
        topic: "Molar Conductivity Numerical",
        explanation:
          "Λ_m = (0.0248 × 1000) / 0.20 = 124 S cm² mol⁻¹.",
      },
      {
        text: "The molar conductivity of 0.025 mol L⁻¹ methanoic acid is 46.1 S cm² mol⁻¹. If λ°(H⁺) = 349.6 and λ°(HCOO⁻) = 54.6 S cm² mol⁻¹, calculate its degree of dissociation (α).",
        options: ["0.114", "0.228", "0.057", "0.456"],
        correct: "A",
        topic: "Kohlrausch's Law Numerical",
        explanation:
          "Λ_m°(HCOOH) = 349.6 + 54.6 = 404.2 S cm² mol⁻¹. α = 46.1 / 404.2 ≈ 0.114 (11.4%).",
      },
      {
        text: "Conductivity of 0.00241 M acetic acid is 7.896 × 10⁻⁵ S cm⁻¹. What is its molar conductivity?",
        options: ["32.76 S cm² mol⁻¹", "16.38 S cm² mol⁻¹", "65.52 S cm² mol⁻¹", "3.28 S cm² mol⁻¹"],
        correct: "A",
        topic: "Molar Conductivity Numerical",
        explanation:
          "Λ_m = (7.896 × 10⁻⁵ × 1000) / 0.00241 = 0.07896 / 0.00241 = 32.76 S cm² mol⁻¹.",
      },
      {
        text: "How much charge in Faradays is required to obtain 20.0 g of Ca from molten CaCl₂? (Atomic mass of Ca = 40 g mol⁻¹)",
        options: ["0.5 F", "1.0 F", "2.0 F", "4.0 F"],
        correct: "B",
        topic: "Faraday's Laws Numerical",
        explanation:
          "Ca²⁺ + 2e⁻ → Ca. 40 g Ca requires 2 F, so 20 g (0.5 mol) requires 1.0 F.",
      },
      {
        text: "How much electricity in Coulombs is required for the oxidation of 1 mol of FeO to Fe₂O₃?",
        options: ["96,500 C", "193,000 C", "48,250 C", "289,500 C"],
        correct: "A",
        topic: "Faraday's Laws Numerical",
        explanation:
          "Fe²⁺ → Fe³⁺ + e⁻. Oxidising 1 mol of FeO requires 1 mol of electrons = 1 F = 96,500 C.",
      },
      {
        text: "During electrolysis of aqueous CuSO₄ using copper electrodes:",
        options: [
          "H₂ is evolved at cathode and O₂ at anode",
          "Cu deposits at cathode and Cu anode dissolves as Cu²⁺",
          "SO₂ is evolved at anode",
          "Solution turns strongly alkaline",
        ],
        correct: "B",
        topic: "Products of Electrolysis",
        explanation:
          "With active copper electrodes, Cu²⁺ reduces to Cu at the cathode and Cu oxidises to Cu²⁺ at the anode.",
      },
      {
        text: "During electrolysis of aqueous AgNO₃ with silver electrodes, what happens at the anode?",
        options: [
          "O₂ gas is evolved",
          "NO₂ gas is evolved",
          "Ag(s) oxidises to Ag⁺(aq) and goes into solution",
          "H₂ gas is evolved",
        ],
        correct: "C",
        topic: "Products of Electrolysis",
        explanation:
          "Silver electrode is an attackable anode: Ag(s) → Ag⁺(aq) + e⁻ has lower oxidation potential than water.",
      },
      {
        text: "In a dry cell, ammonia produced at the cathode combines with Zn²⁺ ions to form which complex ion?",
        options: ["[Zn(NH₃)₂]²⁺", "[Zn(NH₃)₄]²⁺", "[ZnCl₄]²⁻", "[Zn(OH)₄]²⁻"],
        correct: "B",
        topic: "Primary Batteries",
        explanation:
          "NH₃ forms the tetraamminezinc(II) complex ion [Zn(NH₃)₄]²⁺ with Zn²⁺ generated at the anode.",
      },
      {
        text: "During charging of a lead storage battery, which reaction occurs at the electrode connected to the negative terminal of the external source (now cathode)?",
        options: [
          "PbSO₄(s) + 2e⁻ → Pb(s) + SO₄²⁻(aq)",
          "Pb(s) + SO₄²⁻ → PbSO₄(s) + 2e⁻",
          "PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ → PbSO₄ + 2H₂O",
          "2H₂O → O₂ + 4H⁺ + 4e⁻",
        ],
        correct: "A",
        topic: "Secondary Batteries",
        explanation:
          "During charging, the cell reaction is reversed: PbSO₄(s) is reduced back to Pb(s) at one electrode and oxidised to PbO₂(s) at the other.",
      },
      {
        text: "What is the chemical formula of rust formed on iron?",
        options: ["FeO · xH₂O", "Fe₂O₃ · xH₂O", "Fe₃O₄", "Fe(OH)₂"],
        correct: "B",
        topic: "Corrosion",
        explanation:
          "Fe²⁺ ions are further oxidised by atmospheric oxygen to ferric oxide, forming hydrated ferric oxide (rust), Fe₂O₃ · xH₂O.",
      },
      {
        text: "Three electrolytic cells A (ZnSO₄), B (AgNO₃), and C (CuSO₄) are connected in series. A steady current of 1.5 A deposits 1.45 g of Ag (M = 108) at cell B's cathode. How long did the current flow?",
        options: ["432 s", "864 s", "1728 s", "216 s"],
        correct: "B",
        topic: "Faraday's Laws Numerical",
        explanation:
          "Q = (1.45 / 108) × 96500 = 1295.6 C. t = Q / I = 1295.6 / 1.5 ≈ 864 s (14.4 min).",
      },
      {
        text: "Why is ionic conductivity of aqueous electrolytes higher at 320 K than at 298 K?",
        options: [
          "Viscosity of water increases",
          "Interionic attractions and viscosity decrease, increasing ionic mobility",
          "Degree of dissociation drops",
          "Cell constant increases",
        ],
        correct: "B",
        topic: "Ionic Conductance",
        explanation:
          "Higher temperature reduces solvent viscosity and interionic/solute-solvent interactions, increasing ionic speed and conductance.",
      },
      {
        text: "For a concentration cell Zn(s) | Zn²⁺(0.01 M) || Zn²⁺(1.0 M) | Zn(s) at 298 K, what is the EMF of the cell?",
        options: ["0.00 V", "+0.059 V", "−0.059 V", "+0.118 V"],
        correct: "B",
        topic: "Concentration Cell",
        explanation:
          "E°_cell = 0. E_cell = 0 − (0.059/2) log(0.01 / 1.0) = −0.0295 × (−2) = +0.059 V.",
      },
      {
        text: "Which of the following is NOT a secondary (rechargeable) cell?",
        options: [
          "Lead storage battery",
          "Nickel-cadmium cell",
          "Mercury cell",
          "Lithium-ion battery",
        ],
        correct: "C",
        topic: "Batteries Classification",
        explanation:
          "Mercury cell and dry cell are primary batteries (cannot be reused after discharge).",
      },
      {
        text: "If E°(Fe²⁺/Fe) = −0.44 V and E°(Fe³⁺/Fe²⁺) = +0.77 V, what is E° for Fe³⁺ + 3e⁻ → Fe?",
        options: ["+0.33 V", "−0.037 V", "+0.11 V", "−0.22 V"],
        correct: "B",
        topic: "Electrode Potential Combination",
        explanation:
          "ΔG°₃ = ΔG°₁ + ΔG°₂ => −3 F E°₃ = −2 F (−0.44) − 1 F (+0.77) => −3 E°₃ = +0.88 − 0.77 = +0.11 => E°₃ = −0.0367 V.",
      },
      {
        text: "A conductivity cell has two platinum electrodes each of area 2 cm² separated by 1.5 cm. Its cell constant is:",
        options: ["0.75 cm⁻¹", "1.33 cm⁻¹", "3.0 cm⁻¹", "0.33 cm⁻¹"],
        correct: "A",
        topic: "Cell Constant Numerical",
        explanation:
          "G* = l / A = 1.5 cm / 2 cm² = 0.75 cm⁻¹.",
      },
      {
        text: "In an electrochemical cell, oxidation always occurs at the:",
        options: [
          "Cathode",
          "Anode",
          "Salt bridge",
          "Electrode with higher reduction potential",
        ],
        correct: "B",
        topic: "Electrochemical Definitions",
        explanation:
          "By universal electrochemical convention (for both galvanic and electrolytic cells), oxidation occurs at the anode and reduction at the cathode.",
      },
      {
        text: "Which statement is true for Λ_m° of H₂O?",
        options: [
          "Λ_m°(H₂O) = λ°(H⁺) + λ°(OH⁻)",
          "Λ_m°(H₂O) = λ°(H⁺) − λ°(OH⁻)",
          "Λ_m°(H₂O) = Λ_m°(HCl) + Λ_m°(NaOH)",
          "Cannot be calculated by Kohlrausch's law",
        ],
        correct: "A",
        topic: "Kohlrausch's Law",
        explanation:
          "Water dissociates into H⁺ and OH⁻, so Λ_m°(H₂O) = λ°(H⁺) + λ°(OH⁻) = Λ_m°(HCl) + Λ_m°(NaOH) − Λ_m°(NaCl).",
      },
      {
        text: "Why does rusting of iron occur faster in saline (salt) water than in pure water?",
        options: [
          "Salt increases dissolved oxygen",
          "Dissolved ions increase the electrical conductivity of the surface electrolyte film",
          "Na⁺ directly oxidises Fe",
          "Cl⁻ lowers the pH to 1",
        ],
        correct: "B",
        topic: "Corrosion",
        explanation:
          "Saline water provides mobile ions that increase electrolyte conductivity, accelerating the electrochemical corrosion cell.",
      },
      {
        text: "If a 0.05 M NaOH solution has a resistance of 31.6 Ω in a cell of cell constant 0.367 cm⁻¹, what is its conductivity κ?",
        options: ["0.0116 S cm⁻¹", "0.116 S cm⁻¹", "11.6 S cm⁻¹", "0.00116 S cm⁻¹"],
        correct: "A",
        topic: "Conductivity Numerical",
        explanation:
          "κ = G* / R = 0.367 / 31.6 ≈ 0.0116 S cm⁻¹.",
      },
    ]
  ),
];
