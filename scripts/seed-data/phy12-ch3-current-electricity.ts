import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_CH3_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-c3-t1",
      slug: "class-12-physics-ch3-ohms-law-drift-velocity-resistivity",
      title: "Current Electricity: Ohm's Law, Drift Velocity & Resistivity",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering electric current, Ohm's law (V = IR and j = σE), drift velocity, mobility, limitations of Ohm's law, and temperature dependence of resistivity (NCERT Class 12 Physics Ch 3).",
      topics: [
        "Electric Current & Current Density",
        "Drift Velocity & Mobility",
        "Ohm's Law & Its Limitations",
        "Resistivity & Temperature Dependence",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 3", "Current Electricity", "Drift Velocity"],
    },
    [
      {
        text: "Why is electric current a scalar quantity even though we represent it with a directional arrow in circuits?",
        options: [
          "Because current has no magnitude",
          "Because currents do not obey the law of vector addition, and I = j · ΔS is a scalar dot product",
          "Because electrons move randomly",
          "Because current is measured in amperes",
        ],
        correct: "B",
        topic: "Electric Current & Current Density",
        explanation:
          "Currents add algebraically at junctions (not vectorially) and I = j · ΔS is the scalar product of current density and area vector (Points to Ponder, NCERT Ch 3).",
      },
      {
        text: "What is the drift velocity v_d of conduction electrons in terms of electric field E, electron charge e, mass m, and relaxation time τ?",
        options: [
          "v_d = e E m / τ",
          "v_d = - (e E / m) τ",
          "v_d = - (m / e E) τ",
          "v_d = n e E τ",
        ],
        correct: "B",
        topic: "Drift Velocity & Mobility",
        explanation:
          "Averaging V_i = v_i - (eE/m) t_i over all electrons gives v_d = -(eE/m) τ, opposite to E (Eq. 3.17).",
      },
      {
        text: "If the electron drift speed in a copper wire is only ~1 mm/s, how is a current established almost instantaneously when a circuit switch is closed?",
        options: [
          "Electrons travel at 3 × 10^8 m/s from the battery to the bulb",
          "The electric field is established throughout the circuit almost instantly at the speed of electromagnetic waves (~3 × 10^8 m/s), causing local electron drift at every point simultaneously",
          "Protons carry the current at light speed",
          "Copper has zero resistance",
        ],
        correct: "B",
        topic: "Drift Velocity & Mobility",
        explanation:
          "The electric field propagates at ~3 × 10^8 m/s along the conductor, initiating local drift of the ~10^29 m^-3 free electrons everywhere at once (NCERT Example 3.2a).",
      },
      {
        text: "How long does an electron take to drift from one end of a 3.0 m long copper wire (cross-section 2.0 × 10^-6 m^2) to the other end when carrying a current of 3.0 A? (n = 8.5 × 10^28 m^-3)",
        options: [
          "2.7 × 10^-4 s",
          "2.7 × 10^4 s (~7.5 hours)",
          "10 s",
          "1.0 × 10^-8 s",
        ],
        correct: "B",
        topic: "Drift Velocity & Mobility",
        explanation:
          "v_d = I / (n e A) = 3.0 / (8.5×10^28 × 1.6×10^-19 × 2.0×10^-6) ≈ 1.1 × 10^-4 m/s. Time t = 3.0 / (1.1 × 10^-4) ≈ 2.7 × 10^4 s (NCERT Exercise 3.9).",
      },
      {
        text: "What are the SI unit and formula of mobility μ of charge carriers?",
        options: [
          "V s / m^2; μ = E / v_d",
          "m^2 V^-1 s^-1; μ = |v_d| / E = e τ / m",
          "A m^-2; μ = n e v_d",
          "Ω m; μ = m / (n e^2 τ)",
        ],
        correct: "B",
        topic: "Drift Velocity & Mobility",
        explanation:
          "Mobility μ = |v_d| / E = eτ/m, with SI unit m^2 V^-1 s^-1 (Eqs. 3.24, 3.25).",
      },
      {
        text: "Which of the following is the vector form of Ohm's law relating current density j, conductivity σ, and electric field E?",
        options: [
          "E = σ j",
          "j = σ E",
          "j = ρ E",
          "V = I R",
        ],
        correct: "B",
        topic: "Ohm's Law & Its Limitations",
        explanation:
          "From E = jρ and σ = 1/ρ, the vector form of Ohm's law is j = σ E (Eq. 3.13).",
      },
      {
        text: "Which material exhibits a non-unique relation between V and I (more than one value of V for the same current I, including a negative resistance region)?",
        options: [
          "Copper",
          "Nichrome",
          "GaAs (Gallium Arsenide)",
          "Manganin",
        ],
        correct: "C",
        topic: "Ohm's Law & Its Limitations",
        explanation:
          "NCERT Fig. 3.7 shows the V-I curve of GaAs, which has a non-linear region and a negative resistance region where V is not unique for a given I.",
      },
      {
        text: "What is the resistivity of a wire of length 15 m, uniform cross-section 6.0 × 10^-7 m^2, and measured resistance 5.0 Ω?",
        options: [
          "2.0 × 10^-7 Ω m",
          "5.0 × 10^-7 Ω m",
          "1.25 × 10^-7 Ω m",
          "3.0 × 10^-6 Ω m",
        ],
        correct: "A",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "ρ = R A / l = (5.0 × 6.0×10^-7) / 15 = 2.0 × 10^-7 Ω m (NCERT Exercise 3.4).",
      },
      {
        text: "Why are alloys like Nichrome, Manganin, and Constantan widely used for making wire-bound standard resistors?",
        options: [
          "They have zero resistivity",
          "They exhibit a very weak dependence of resistivity on temperature (very small α)",
          "Their resistivity decreases sharply with temperature",
          "They are superconductors at room temperature",
        ],
        correct: "B",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "Manganin, constantan, and nichrome have very small temperature coefficients of resistivity, so their resistance changes very little with temperature.",
      },
      {
        text: "In terms of electron number density n and relaxation time τ, resistivity ρ is given by m / (n e^2 τ). Why does resistivity of a METAL increase with temperature, whereas that of a SEMICONDUCTOR decreases?",
        options: [
          "In metals n increases rapidly; in semiconductors τ increases",
          "In metals n is nearly constant and τ decreases due to more frequent collisions; in semiconductors n increases exponentially with temperature, more than compensating any decrease in τ",
          "In semiconductors electrons stop colliding at high T",
          "In metals m decreases with T",
        ],
        correct: "B",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "For metals, n is temperature-independent so decreasing τ raises ρ; for semiconductors/insulators, n rises sharply with T, lowering ρ (NCERT Section 3.8).",
      },
      {
        text: "At room temperature (27.0 °C), the resistance of a heating element is 100 Ω. At what temperature will its resistance be 117 Ω, given temperature coefficient α = 1.70 × 10^-4 °C^-1?",
        options: [
          "1000 °C",
          "1027 °C",
          "973 °C",
          "847 °C",
        ],
        correct: "B",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "ΔT = (117 - 100) / (100 × 1.70×10^-4) = 17 / 0.017 = 1000 °C => T = 1000 + 27.0 = 1027 °C (NCERT Exercise 3.3).",
      },
      {
        text: "The resistance of a platinum wire at ice point (0 °C) is 5 Ω and at steam point (100 °C) is 5.23 Ω. When inserted in a hot bath, its resistance is 5.795 Ω. What is the temperature of the bath?",
        options: [
          "345.65 °C",
          "245.65 °C",
          "400 °C",
          "145.65 °C",
        ],
        correct: "A",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "t = [(R_t - R_0)/(R_100 - R_0)] × 100 = [(5.795 - 5)/(5.23 - 5)] × 100 = (0.795/0.23) × 100 = 345.65 °C (NCERT Example 3.4).",
      },
      {
        text: "A silver wire has resistance 2.1 Ω at 27.5 °C and 2.7 Ω at 100 °C. What is the temperature coefficient of resistivity of silver?",
        options: [
          "0.0039 °C^-1",
          "0.0017 °C^-1",
          "0.0085 °C^-1",
          "0.025 °C^-1",
        ],
        correct: "A",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "α = (R_2 - R_1) / [R_1 (T_2 - T_1)] = (2.7 - 2.1) / [2.1 × (100 - 27.5)] = 0.6 / (2.1 × 72.5) ≈ 0.0039 °C^-1 (NCERT Exercise 3.5).",
      },
      {
        text: "Between successive collisions with positive ions in a metal, what are the paths of free electrons in (i) the absence of an electric field and (ii) the presence of an electric field?",
        options: [
          "(i) Curved; (ii) Straight lines",
          "(i) Straight lines; (ii) Generally curved (parabolic)",
          "(i) Circular; (ii) Straight lines",
          "Both are always straight lines",
        ],
        correct: "B",
        topic: "Drift Velocity & Mobility",
        explanation:
          "With no electric field, electrons move at constant velocity in straight lines between collisions; with an electric field, constant acceleration bends their paths into curves (NCERT Example 3.2e).",
      },
      {
        text: "Why is the assertion 'V = IR is the statement of Ohm's law' technically inaccurate?",
        options: [
          "Because V = IR only defines resistance R = V/I for any device; Ohm's law specifically asserts that R is independent of V (a linear V-I graph)",
          "Because V = IR is only true for diodes",
          "Because R is always zero",
          "Because I is measured in volts",
        ],
        correct: "A",
        topic: "Ohm's Law & Its Limitations",
        explanation:
          "Points to Ponder (NCERT Ch 3): V = IR defines resistance for any conductor (ohmic or non-ohmic); Ohm's law states that V is proportional to I (R is constant).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c3-t2",
      slug: "class-12-physics-ch3-electrical-power-cells-emf-combinations",
      title: "Current Electricity: Power, EMF, Internal Resistance & Cell Combinations",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering Joule heating, high-voltage power transmission, cell emf & internal resistance, charging/discharging terminal voltage, and series & parallel combinations of cells.",
      topics: [
        "Electrical Energy & High-Voltage Transmission",
        "Cell EMF & Internal Resistance",
        "Cells in Series",
        "Cells in Parallel",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 3", "EMF", "Internal Resistance"],
    },
    [
      {
        text: "Why is electrical power transmitted from power stations to distant towns at very high voltages?",
        options: [
          "To increase current in the transmission cables",
          "Because power wasted in transmission cables of resistance R_c is P_c = P^2 R_c / V^2, which is inversely proportional to V^2",
          "Because transformers only work at low voltages",
          "To reduce the resistance of copper cables to zero",
        ],
        correct: "B",
        topic: "Electrical Energy & High-Voltage Transmission",
        explanation:
          "For delivering power P at voltage V, cable loss P_c = I^2 R_c = P^2 R_c / V^2; high V reduces current and drastically cuts I^2 R_c loss (Eq. 3.35).",
      },
      {
        text: "What is the electromotive force (emf ε) of a cell, and what is its SI unit?",
        options: [
          "A mechanical force pushing electrons; measured in newtons",
          "The potential difference between the positive and negative electrodes in an open circuit (when no current flows); measured in volts (V)",
          "The energy lost inside the electrolyte; measured in ohms",
          "The maximum current drawn from the cell; measured in amperes",
        ],
        correct: "B",
        topic: "Cell EMF & Internal Resistance",
        explanation:
          "Despite the historical name 'force', emf ε = V_+ + V_- is a potential difference (in volts) across the terminals in an open circuit.",
      },
      {
        text: "The storage battery of a car has an emf of 12 V and an internal resistance of 0.4 Ω. What is the maximum current that can be drawn from the battery?",
        options: [
          "4.8 A",
          "30 A",
          "12 A",
          "3.0 A",
        ],
        correct: "B",
        topic: "Cell EMF & Internal Resistance",
        explanation:
          "I_max = ε / r = 12 / 0.4 = 30 A (when external resistance R = 0) (NCERT Exercise 3.1).",
      },
      {
        text: "A battery of emf 10 V and internal resistance 3 Ω is connected to a resistor. If the current in the circuit is 0.5 A, what is the resistance R of the resistor and the terminal voltage V of the battery?",
        options: [
          "R = 20 Ω; V = 10 V",
          "R = 17 Ω; V = 8.5 V",
          "R = 14 Ω; V = 7.0 V",
          "R = 23 Ω; V = 11.5 V",
        ],
        correct: "B",
        topic: "Cell EMF & Internal Resistance",
        explanation:
          "I = ε/(R + r) => 0.5 = 10/(R + 3) => R + 3 = 20 => R = 17 Ω. Terminal voltage V = IR = 0.5 × 17 = 8.5 V (or ε - Ir = 10 - 1.5 = 8.5 V) (NCERT Exercise 3.2).",
      },
      {
        text: "A storage battery of emf 8.0 V and internal resistance 0.5 Ω is being CHARGED by a 120 V dc supply using a series resistor of 15.5 Ω. What is the terminal voltage of the battery during charging?",
        options: [
          "4.5 V",
          "8.0 V",
          "11.5 V",
          "120 V",
        ],
        correct: "C",
        topic: "Cell EMF & Internal Resistance",
        explanation:
          "Charging current I = (120 - 8.0) / (15.5 + 0.5) = 112 / 16 = 7.0 A. During charging, V = ε + Ir = 8.0 + 7.0 × 0.5 = 11.5 V (NCERT Exercise 3.8).",
      },
      {
        text: "In the charging circuit of the previous question, what is the purpose of having the 15.5 Ω series resistor?",
        options: [
          "To increase the emf of the battery",
          "To limit the charging current drawn from the external 120 V dc supply to a safe value",
          "To convert dc into ac",
          "To make the internal resistance zero",
        ],
        correct: "B",
        topic: "Cell EMF & Internal Resistance",
        explanation:
          "Without the series resistor, current (120 - 8)/0.5 = 224 A would be dangerously high and damage the battery.",
      },
      {
        text: "Two cells of emfs ε_1, ε_2 and internal resistances r_1, r_2 are connected in series with the negative electrode of the first joined to the positive electrode of the second. What are ε_eq and r_eq?",
        options: [
          "ε_eq = ε_1 + ε_2; r_eq = r_1 + r_2",
          "ε_eq = ε_1 - ε_2; r_eq = r_1 + r_2",
          "ε_eq = ε_1 + ε_2; r_eq = r_1 r_2 / (r_1 + r_2)",
          "ε_eq = (ε_1 r_2 + ε_2 r_1)/(r_1 + r_2); r_eq = r_1 + r_2",
        ],
        correct: "A",
        topic: "Cells in Series",
        explanation:
          "When current leaves each cell from its positive electrode, ε_eq = ε_1 + ε_2 and r_eq = r_1 + r_2 (Eqs. 3.45, 3.46).",
      },
      {
        text: "If two cells (ε_1 > ε_2) are connected in series with their two NEGATIVE electrodes joined together (opposing each other), what are ε_eq and r_eq?",
        options: [
          "ε_eq = ε_1 + ε_2; r_eq = r_1 - r_2",
          "ε_eq = ε_1 - ε_2; r_eq = r_1 + r_2",
          "ε_eq = ε_1 - ε_2; r_eq = r_1 - r_2",
          "ε_eq = 0; r_eq = r_1 + r_2",
        ],
        correct: "B",
        topic: "Cells in Series",
        explanation:
          "Opposing emfs subtract (ε_eq = ε_1 - ε_2), while internal resistances always add in series (r_eq = r_1 + r_2) (Eq. 3.47).",
      },
      {
        text: "Two cells of emfs ε_1, ε_2 and internal resistances r_1, r_2 are connected in parallel (positive to positive, negative to negative). What are ε_eq and r_eq?",
        options: [
          "ε_eq = ε_1 + ε_2; r_eq = r_1 + r_2",
          "ε_eq = (ε_1 r_2 + ε_2 r_1) / (r_1 + r_2); r_eq = (r_1 r_2) / (r_1 + r_2)",
          "ε_eq = (ε_1 + ε_2)/2; r_eq = r_1 + r_2",
          "ε_eq = (ε_1 r_1 + ε_2 r_2) / (r_1 + r_2); r_eq = (r_1 r_2) / (r_1 + r_2)",
        ],
        correct: "B",
        topic: "Cells in Parallel",
        explanation:
          "From Eqs. (3.54) and (3.55), ε_eq = (ε_1 r_2 + ε_2 r_1)/(r_1 + r_2) and 1/r_eq = 1/r_1 + 1/r_2.",
      },
      {
        text: "In a parallel combination of n identical cells, each of emf ε and internal resistance r, what are the equivalent emf and internal resistance?",
        options: [
          "ε_eq = nε; r_eq = nr",
          "ε_eq = ε; r_eq = r / n",
          "ε_eq = ε / n; r_eq = r / n",
          "ε_eq = ε; r_eq = nr",
        ],
        correct: "B",
        topic: "Cells in Parallel",
        explanation:
          "Using ε_eq/r_eq = n(ε/r) and 1/r_eq = n(1/r), we get r_eq = r/n and ε_eq = ε.",
      },
      {
        text: "When a source of emf ε and internal resistance r is connected to an external resistance R, what is the terminal voltage V_ext across R?",
        options: [
          "V_ext = ε",
          "V_ext = ε R / (R + r)",
          "V_ext = ε r / (R + r)",
          "V_ext = ε (R + r) / R",
        ],
        correct: "B",
        topic: "Cell EMF & Internal Resistance",
        explanation:
          "I = ε / (R + r), so V_ext = I R = ε R / (R + r).",
      },
      {
        text: "Why do charge carriers in a conductor not accelerate indefinitely under a steady electric field, and where does the lost potential energy go?",
        options: [
          "Electric field disappears after 1 second",
          "Charge carriers collide repeatedly with fixed ions/atoms, transferring energy to lattice vibrations and heating up the conductor (Joule heating)",
          "Electrons convert into photons inside the wire",
          "Potential energy becomes magnetic monopoles",
        ],
        correct: "B",
        topic: "Electrical Energy & High-Voltage Transmission",
        explanation:
          "Collisions keep average velocity steady at v_d; the energy ΔW = IVΔt gained from the field is shared with atoms as heat (NCERT Section 3.9).",
      },
      {
        text: "An electric toaster uses nichrome (R_1 = 75.3 Ω at 27.0 °C, α = 1.70 × 10^-4 °C^-1). Connected to 230 V, steady current is 2.68 A. What is the steady temperature of the element?",
        options: [
          "527 °C",
          "847 °C",
          "820 °C",
          "1027 °C",
        ],
        correct: "B",
        topic: "Electrical Energy & High-Voltage Transmission",
        explanation:
          "R_2 = 230 / 2.68 = 85.8 Ω. T_2 - 27 = (85.8 - 75.3)/(75.3 × 1.70×10^-4) = 820 °C => T_2 = 847 °C (NCERT Example 3.3).",
      },
      {
        text: "Compared to common electrolytic cells, the internal resistance of dry cells is:",
        options: [
          "Always zero",
          "Much lower",
          "Much higher",
          "Equal to 1 MΩ",
        ],
        correct: "C",
        topic: "Cell EMF & Internal Resistance",
        explanation:
          "NCERT Section 3.10 notes that the internal resistance of dry cells is much higher than common electrolytic cells.",
      },
      {
        text: "If two cells (ε_1, r_1) and (ε_2, r_2) are connected in parallel such that the negative terminal of the second is connected to the positive terminal of the first, how do Eqs. (3.56) and (3.57) modify?",
        options: [
          "Replace ε_2 by -ε_2",
          "Replace r_2 by -r_2",
          "Both ε_2 and r_2 become negative",
          "The equations become invalid",
        ],
        correct: "A",
        topic: "Cells in Parallel",
        explanation:
          "Reversing the polarity of the second cell simply replaces ε_2 with -ε_2 in ε_eq/r_eq = ε_1/r_1 + ε_2/r_2.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c3-t3",
      slug: "class-12-physics-ch3-kirchhoffs-rules-wheatstone-bridge",
      title: "Current Electricity: Kirchhoff's Rules & Wheatstone Bridge",
      difficulty: "Intermediate",
      durationMinutes: 25,
      description:
        "Topic-wise test covering Kirchhoff's junction and loop rules, conservation laws behind them, cubical resistor network symmetry, and balanced/unbalanced Wheatstone bridge (NCERT Class 12 Physics Ch 3).",
      topics: [
        "Kirchhoff's Junction Rule",
        "Kirchhoff's Loop Rule",
        "Complex & Symmetric Networks",
        "Wheatstone Bridge & Meter Bridge",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 3", "Kirchhoff's Rules", "Wheatstone Bridge"],
    },
    [
      {
        text: "Kirchhoff's junction rule and loop rule are direct consequences of which two fundamental conservation laws respectively?",
        options: [
          "Conservation of energy and conservation of momentum",
          "Conservation of charge and conservation of energy",
          "Conservation of mass and conservation of charge",
          "Conservation of angular momentum and conservation of charge",
        ],
        correct: "B",
        topic: "Kirchhoff's Junction Rule",
        explanation:
          "Junction rule follows from conservation of charge (no accumulation at a junction in steady state); loop rule follows from conservation of energy (electrostatic potential is single-valued).",
      },
      {
        text: "Does bending or reorienting a conducting wire at a junction change the validity of Kirchhoff's junction rule?",
        options: [
          "Yes, if bent at 90°",
          "No, bending or reorienting the wire does not affect charge conservation at the junction",
          "Yes, for ac circuits only",
          "Only if the wire is nichrome",
        ],
        correct: "B",
        topic: "Kirchhoff's Junction Rule",
        explanation:
          "Points to Ponder (NCERT Ch 3): Kirchhoff's junction rule depends only on conservation of charge, not on wire geometry.",
      },
      {
        text: "When applying Kirchhoff's loop rule while traversing a cell of emf ε and internal resistance r in the direction of current I from its POSITIVE terminal P to its NEGATIVE terminal N, what is the potential change V(P) - V(N)?",
        options: [
          "ε - Ir",
          "ε + Ir",
          "-ε - Ir",
          "Ir",
        ],
        correct: "B",
        topic: "Kirchhoff's Loop Rule",
        explanation:
          "When current flows from P to N inside the cell (charging), V = ε + Ir (Eq. 3.60); when current flows from N to P (discharging), V = ε - Ir.",
      },
      {
        text: "In a cubical network consisting of 12 identical resistors each of resistance R = 1 Ω, what is the equivalent resistance between two diagonally opposite corners?",
        options: [
          "1 Ω",
          "(5/6) Ω",
          "(7/12) Ω",
          "(3/4) Ω",
        ],
        correct: "B",
        topic: "Complex & Symmetric Networks",
        explanation:
          "By symmetry, incoming current 3I splits into I, I, I along three edges, then I/2 along six middle edges, and recombines as I, I, I. Loop drop = IR + (1/2)IR + IR = (5/2)IR => R_eq = (5/2)IR / 3I = (5/6)R = 5/6 Ω (NCERT Example 3.5).",
      },
      {
        text: "If a 10 V battery of negligible internal resistance is connected across the diagonally opposite corners of the 12-resistor cube (each R = 1 Ω), what is the total current drawn from the battery?",
        options: [
          "4 A",
          "12 A",
          "8.33 A",
          "10 A",
        ],
        correct: "B",
        topic: "Complex & Symmetric Networks",
        explanation:
          "Total current = V / R_eq = 10 V / (5/6 Ω) = 12 A (so I = 4 A in each of the 3 edges meeting the battery corners).",
      },
      {
        text: "What is the balance condition (null deflection, I_g = 0) of a Wheatstone bridge having resistors R_1, R_2, R_3, R_4 in its four arms (with R_1, R_2 on the left pair and R_3, R_4 on the right pair)?",
        options: [
          "R_1 + R_2 = R_3 + R_4",
          "R_2 / R_1 = R_4 / R_3",
          "R_1 R_4 = R_2 R_3? (Wait: if AD=R_1, AB=R_2, DC=R_3, BC=R_4 then R_2/R_1 = R_4/R_3)",
          "R_1 R_2 = R_3 R_4",
        ],
        correct: "B",
        topic: "Wheatstone Bridge & Meter Bridge",
        explanation:
          "In NCERT Fig. 3.18 (AD = R_1, AB = R_2, DC = R_3, BC = R_4), at null deflection (I_g = 0), I_1 R_1 = I_2 R_2 and I_1 R_3 = I_2 R_4, giving R_2 / R_1 = R_4 / R_3 [Eq. 3.64(a)].",
      },
      {
        text: "Which practical laboratory instrument works directly on the principle of a balanced Wheatstone bridge?",
        options: [
          "Moving coil galvanometer",
          "Meter bridge",
          "Ammeter",
          "Transformer",
        ],
        correct: "B",
        topic: "Wheatstone Bridge & Meter Bridge",
        explanation:
          "A meter bridge is a practical device using the balanced Wheatstone bridge principle to determine an unknown resistance (NCERT Section 3.13).",
      },
      {
        text: "In a balanced Wheatstone bridge, if the battery and the galvanometer are interchanged, what happens to the null-point condition?",
        options: [
          "The bridge becomes unbalanced",
          "The null-point condition remains satisfied (I_g = 0 still holds)",
          "Current in all arms doubles",
          "Galvanometer burns out",
        ],
        correct: "B",
        topic: "Wheatstone Bridge & Meter Bridge",
        explanation:
          "The balance condition R_2/R_1 = R_4/R_3 is symmetric between the battery arm and galvanometer arm.",
      },
      {
        text: "In a Wheatstone bridge (Fig. 3.19) with AB = 100 Ω, BC = 10 Ω, CD = 5 Ω, DA = 60 Ω, a 15 Ω galvanometer across BD, and 10 V across AC, why is there a non-zero current I_g = 4.87 mA through the galvanometer?",
        options: [
          "Because 100/60 ≠ 10/5, so the bridge is unbalanced and V_B ≠ V_D",
          "Because the battery has 10 V emf",
          "Because the galvanometer has resistance",
          "Because Kirchhoff's loop rule fails",
        ],
        correct: "A",
        topic: "Wheatstone Bridge & Meter Bridge",
        explanation:
          "Since AB/DA = 100/60 = 5/3 while BC/CD = 10/5 = 2, the bridge is unbalanced, creating a potential difference across BD (NCERT Example 3.7).",
      },
      {
        text: "In Example 3.6 (a 5-resistor bridge network with a 10 V cell in the middle branch AC and a 5 V cell in the outer branch), why can we NOT solve the circuit using simple series-parallel resistor formulas?",
        options: [
          "Because Ohm's law fails for 4 Ω resistors",
          "Because multiple batteries in different branches prevent reducing the network to simple series/parallel combinations; Kirchhoff's rules are required",
          "Because currents are alternating",
          "Because resistance is negative",
        ],
        correct: "B",
        topic: "Complex & Symmetric Networks",
        explanation:
          "Interconnected networks with multiple emf sources across non-reducible branches require Kirchhoff's junction and loop rules.",
      },
      {
        text: "At a junction in a circuit, currents of 3 A and 5 A enter the junction, while two branches leave it carrying 2 A and I respectively. What is I?",
        options: [
          "10 A",
          "6 A",
          "4 A",
          "8 A",
        ],
        correct: "B",
        topic: "Kirchhoff's Junction Rule",
        explanation:
          "By junction rule: sum entering = sum leaving => 3 + 5 = 2 + I => I = 6 A.",
      },
      {
        text: "In a balanced Wheatstone bridge, if the resistance of the galvanometer is doubled, what happens to the balance point?",
        options: [
          "It shifts towards the higher resistance",
          "It remains completely unchanged because I_g = 0 at balance",
          "It shifts to the midpoint",
          "The bridge can no longer be balanced",
        ],
        correct: "B",
        topic: "Wheatstone Bridge & Meter Bridge",
        explanation:
          "At balance, zero current flows through the galvanometer (I_g = 0), so its resistance R_g has no effect on the balance condition.",
      },
      {
        text: "Why is it useful to assign unknown currents using Kirchhoff's first (junction) rule at the very outset before writing loop equations?",
        options: [
          "It eliminates the need for any loop equations",
          "It reduces the number of independent unknown currents to the minimum needed",
          "It makes all resistances equal",
          "It changes the emf of cells",
        ],
        correct: "B",
        topic: "Kirchhoff's Loop Rule",
        explanation:
          "Using the junction rule at each node expresses branch currents in terms of fewer independent variables before applying the loop rule.",
      },
      {
        text: "If after solving Kirchhoff's loop equations a particular branch current I_2 turns out to be negative (e.g., -0.5 A), what does that mean?",
        options: [
          "A calculation error was definitely made",
          "The actual current has magnitude 0.5 A and flows opposite to the arrow initially assumed",
          "Zero current flows in that branch",
          "The battery is dead",
        ],
        correct: "B",
        topic: "Kirchhoff's Loop Rule",
        explanation:
          "A negative value simply indicates the physical current flows in the direction opposite to the arbitrarily chosen arrow (NCERT Section 3.12).",
      },
      {
        text: "In a Wheatstone bridge, known resistances R_1 = 20 Ω, R_2 = 30 Ω, and variable R_3 = 40 Ω give null deflection. What is the unknown resistance R_4 = R_3 (R_2 / R_1)?",
        options: [
          "26.7 Ω",
          "60 Ω",
          "15 Ω",
          "90 Ω",
        ],
        correct: "B",
        topic: "Wheatstone Bridge & Meter Bridge",
        explanation:
          "R_4 = R_3 (R_2 / R_1) = 40 × (30 / 20) = 60 Ω.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c3-ch",
      slug: "class-12-physics-ch3-current-electricity-complete-test",
      title: "Chapter 3 Complete Test: Current Electricity",
      difficulty: "Intermediate",
      durationMinutes: 40,
      description:
        "Comprehensive 25-question chapter test covering electric current, drift velocity, mobility, Ohm's law & limitations, resistivity, power, cells/emf/combinations, Kirchhoff's rules, and Wheatstone bridge (NCERT Class 12 Physics Ch 3).",
      topics: [
        "Drift Velocity, Mobility & Ohm's Law",
        "Resistivity & Temperature Dependence",
        "Power, EMF & Cell Combinations",
        "Kirchhoff's Rules & Wheatstone Bridge",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 3", "Chapter Test", "Current Electricity"],
    },
    [
      {
        text: "In a solid metallic conductor, electric current is carried by:",
        options: [
          "Positive ions moving towards the negative terminal",
          "Negatively charged free electrons drifting against the electric field",
          "Both protons and neutrons",
          "Positive holes only",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "In solid metals, positive ions are fixed in the lattice and free electrons carry the current.",
      },
      {
        text: "What is the SI unit of electrical conductivity σ and its dimensional formula?",
        options: [
          "Ω m; [M L^3 T^-3 A^-2]",
          "S (or Ω^-1 m^-1); [M^-1 L^-3 T^3 A^2]",
          "A m^-2; [L^-2 A]",
          "V m^-1; [M L T^-3 A^-1]",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "Conductivity σ = 1/ρ has SI unit S m^-1 (or siemens per metre; NCERT table lists S / Ω^-1 m^-1) and dimensions [M^-1 L^-3 T^3 A^2].",
      },
      {
        text: "When no electric field is applied to a metal, why is the average velocity of free electrons zero?",
        options: [
          "Because electrons are completely stationary at room temperature",
          "Because electrons move at high thermal speeds in completely random directions after collisions, so equal numbers move in opposite directions",
          "Because electrons attract each other",
          "Because temperature is 0 K",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "Random thermal velocities average to zero: (1/N) Σ v_i = 0 (Eq. 3.14).",
      },
      {
        text: "Which of the following devices/materials does NOT obey Ohm's law because its I-V relation depends on the sign of V?",
        options: [
          "Silver wire",
          "Semiconductor diode (rectifier)",
          "Manganin resistor",
          "Copper wire at constant temperature",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "A diode conducts easily in forward bias (mA) and negligibly in reverse bias (μA), violating Ohm's law (Fig. 3.6).",
      },
      {
        text: "If the length of a uniform metallic slab is doubled (2l) while keeping cross-sectional area A constant, its resistance becomes:",
        options: [
          "R/2",
          "2R",
          "4R",
          "R/4",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "R = ρl/A, so doubling length doubles resistance (2R).",
      },
      {
        text: "If the area of cross-section A of a uniform slab is halved (A/2) while keeping length l constant, its resistance becomes:",
        options: [
          "R/2",
          "2R",
          "R/4",
          "R",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "Since R ∝ 1/A, halving A doubles the resistance (2R).",
      },
      {
        text: "In the relation j = ρ v (charge density times velocity), why does it NOT apply directly to total charge density in a neutral current-carrying wire?",
        options: [
          "Because total charge density ρ = ρ_+ + ρ_- = 0 in a neutral wire, whereas v_+ ≈ 0 and v_- ≠ 0, so j = ρ_- v_- must be applied separately to each carrier type",
          "Because j is always zero in neutral wires",
          "Because protons move faster than electrons",
          "Because ρ is always infinite",
        ],
        correct: "A",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "Points to Ponder (NCERT Ch 3): j = ρ_+ v_+ + ρ_- v_-; in a neutral wire ρ_+ = -ρ_- gives total ρ = 0, yet j = ρ_- v_- ≠ 0.",
      },
      {
        text: "Which graph correctly represents the variation of resistivity ρ with temperature T for a typical semiconductor?",
        options: [
          "Linearly increasing straight line",
          "Decreasing curve as temperature T increases",
          "Constant horizontal line",
          "Zero below 100 °C and infinite above",
        ],
        correct: "B",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "As shown in NCERT Fig. 3.10, semiconductor resistivity decreases with increasing temperature.",
      },
      {
        text: "A heating element using nichrome connected to 230 V draws an initial current of 3.2 A which settles to a steady value of 2.8 A. Given room temperature 27.0 °C and α = 1.70 × 10^-4 °C^-1, what is the steady temperature?",
        options: [
          "867 °C",
          "840 °C",
          "500 °C",
          "1027 °C",
        ],
        correct: "A",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "R_1 = 230/3.2 = 71.875 Ω, R_2 = 230/2.8 = 82.143 Ω. (R_2 - R_1)/(R_1 α) = (82.143 - 71.875)/(71.875 × 1.70×10^-4) ≈ 840 °C => T_2 = 840 + 27 = 867 °C (NCERT Exercise 3.6).",
      },
      {
        text: "For a metal, the temperature coefficient of resistivity α is _____, and its dimensions are _____.",
        options: [
          "Negative; [Temperature]",
          "Positive; [Temperature]^-1",
          "Zero; Dimensionless",
          "Positive; [M L^2 T^-3 A^-2]",
        ],
        correct: "B",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "From ρ_T = ρ_0 [1 + α(T - T_0)], α has dimensions (Temperature)^-1 and is positive for metals.",
      },
      {
        text: "Insulators like ceramic, rubber, and plastics have resistivities roughly how many times greater than metals?",
        options: [
          "10^2 times",
          "10^6 times",
          "10^18 times or more",
          "10 times",
        ],
        correct: "C",
        topic: "Resistivity & Temperature Dependence",
        explanation:
          "Metals have ρ ~ 10^-8 to 10^-6 Ω m, while insulators have resistivities 10^18 times greater or more (NCERT Section 3.7).",
      },
      {
        text: "In an actual conductor carrying steady current I under potential difference V, what is the energy dissipated as heat in time Δt?",
        options: [
          "ΔW = I V / Δt",
          "ΔW = I V Δt = I^2 R Δt",
          "ΔW = V / (I Δt)",
          "ΔW = I^2 / R",
        ],
        correct: "B",
        topic: "Power, EMF & Cell Combinations",
        explanation:
          "Energy dissipated in time Δt is ΔW = IVΔt, and power P = IV = I^2 R = V^2 / R (Eqs. 3.31–3.33).",
      },
      {
        text: "When a cell of emf ε and internal resistance r delivers current I to an external resistor R, why is the terminal potential difference V = ε - Ir less than ε?",
        options: [
          "Because current flows from negative to positive terminal inside the electrolyte of resistance r, causing an internal potential drop Ir",
          "Because external resistance R destroys emf",
          "Because ε is a mechanical force",
          "Because electrons stop moving in the electrolyte",
        ],
        correct: "A",
        topic: "Power, EMF & Cell Combinations",
        explanation:
          "Across the electrolyte, current I flows from negative to positive, creating an internal drop Ir so V = ε - Ir.",
      },
      {
        text: "In practical calculations, when may the internal resistance r of a cell in a circuit be neglected?",
        options: [
          "Whenever R = 0",
          "When the current I is such that ε >> Ir (i.e., R >> r)",
          "Only when the cell is being charged",
          "Never",
        ],
        correct: "B",
        topic: "Power, EMF & Cell Combinations",
        explanation:
          "NCERT Section 3.10 states internal resistance may be neglected when ε >> Ir.",
      },
      {
        text: "Two cells of emfs 2 V and 4 V with internal resistances 1 Ω and 2 Ω respectively are connected in parallel (positive to positive). What is the equivalent emf?",
        options: [
          "3.0 V",
          "2.67 V",
          "6.0 V",
          "2.0 V",
        ],
        correct: "B",
        topic: "Power, EMF & Cell Combinations",
        explanation:
          "ε_eq = (ε_1 r_2 + ε_2 r_1) / (r_1 + r_2) = (2×2 + 4×1) / (1 + 2) = 8 / 3 ≈ 2.67 V.",
      },
      {
        text: "What is the equivalent internal resistance of the two parallel cells (1 Ω and 2 Ω) in the previous question?",
        options: [
          "3 Ω",
          "2/3 Ω (0.67 Ω)",
          "1.5 Ω",
          "0.5 Ω",
        ],
        correct: "B",
        topic: "Power, EMF & Cell Combinations",
        explanation:
          "r_eq = (1 × 2) / (1 + 2) = 2/3 Ω ≈ 0.67 Ω.",
      },
      {
        text: "Which statement is true for Kirchhoff's loop rule?",
        options: [
          "It applies only to open circuits",
          "The algebraic sum of changes in potential around any closed loop involving resistors and cells is zero",
          "The sum of currents entering a loop is zero",
          "It is derived from Gauss's law",
        ],
        correct: "B",
        topic: "Kirchhoff's Rules & Wheatstone Bridge",
        explanation:
          "Since electric potential is a single-valued function of position, returning to the starting point around any closed loop gives net ΔV = 0.",
      },
      {
        text: "In a Wheatstone bridge, which arm is called the 'battery arm' and which is called the 'galvanometer arm'?",
        options: [
          "Adjacent arms are battery and galvanometer arms",
          "One pair of diagonally opposite vertices (AC) is the battery arm, and the other pair of diagonally opposite vertices (BD) is the galvanometer arm",
          "Both are connected in series on the same side",
          "Only resistors form the battery arm",
        ],
        correct: "B",
        topic: "Kirchhoff's Rules & Wheatstone Bridge",
        explanation:
          "Across one pair of diagonally opposite vertices (AC) the source is connected; across the other pair (BD) the galvanometer G is connected.",
      },
      {
        text: "In a balanced Wheatstone bridge, what is the current I_g flowing through the galvanometer?",
        options: [
          "Maximum current",
          "Zero (null deflection)",
          "Equal to the battery current",
          "Half the battery current",
        ],
        correct: "B",
        topic: "Kirchhoff's Rules & Wheatstone Bridge",
        explanation:
          "A balanced Wheatstone bridge gives zero/null deflection (I_g = 0).",
      },
      {
        text: "How does drift speed v_d in a copper wire compare with the thermal speed of copper atoms (~2 × 10^2 m/s at 300 K) and the speed of propagation of the electric field (3 × 10^8 m/s)?",
        options: [
          "v_d is larger than both",
          "v_d (~10^-3 m/s) is ~10^-5 times the thermal speed of atoms and ~10^-11 times the speed of the electric field",
          "v_d equals thermal speed",
          "v_d is 10^5 times thermal speed",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "NCERT Example 3.1b: v_d ≈ 1.1 × 10^-3 m/s, which is ~10^-5 times thermal speed and ~10^-11 times c.",
      },
      {
        text: "In Example 3.1, what is the approximate number density n of conduction electrons in copper (density 9.0 × 10^3 kg/m^3, atomic mass 63.5 u, 1 conduction electron per atom)?",
        options: [
          "8.5 × 10^22 m^-3",
          "8.5 × 10^28 m^-3",
          "6.0 × 10^23 m^-3",
          "1.6 × 10^19 m^-3",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "n = (6.0×10^23 / 63.5) × 9.0×10^6 ≈ 8.5 × 10^28 m^-3.",
      },
      {
        text: "If an electric field in a homogeneous conductor like silver becomes extremely strong, what happens to Ohm's law?",
        options: [
          "Resistance drops to zero",
          "There are departures from Ohm's law in all cases",
          "Current becomes independent of voltage",
          "Silver turns into an insulator",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "Points to Ponder (NCERT Ch 3): Homogeneous conductors obey Ohm's law within a range of electric field values; if E becomes too strong, departures occur.",
      },
      {
        text: "At what value of external resistance R is the current drawn from a cell of emf ε and internal resistance r maximum?",
        options: [
          "R = r",
          "R = 0 (short circuit, I_max = ε/r)",
          "R = infinity",
          "R = 2r",
        ],
        correct: "B",
        topic: "Power, EMF & Cell Combinations",
        explanation:
          "I = ε/(R + r) is maximum when R = 0, giving I_max = ε/r (though in practice cells limit current to avoid permanent damage).",
      },
      {
        text: "Two cells of emf 1.5 V each and internal resistance 0.5 Ω each are connected in series in aiding polarity to an external resistor of 5 Ω. What is the current in the circuit?",
        options: [
          "0.5 A",
          "0.25 A",
          "1.0 A",
          "0.3 A",
        ],
        correct: "A",
        topic: "Power, EMF & Cell Combinations",
        explanation:
          "ε_eq = 1.5 + 1.5 = 3.0 V; r_eq = 0.5 + 0.5 = 1.0 Ω. I = 3.0 / (5 + 1) = 0.5 A.",
      },
      {
        text: "In a circuit, 1 ohm is defined as:",
        options: [
          "1 A / V",
          "1 V A^-1",
          "1 C s^-1",
          "1 J C^-1",
        ],
        correct: "B",
        topic: "Drift Velocity, Mobility & Ohm's Law",
        explanation:
          "From R = V/I, 1 Ω = 1 V A^-1.",
      },
    ]
  ),
];
