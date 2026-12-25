import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_CH8_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-c8-t1",
      slug: "class-12-physics-ch8-displacement-current-maxwell-equations",
      title: "Electromagnetic Waves: Displacement Current & Maxwell's Equations",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering Maxwell's inconsistency in Ampere's law, displacement current I_d = ε_0 dΦ_E/dt, Ampere-Maxwell law, and Maxwell's four equations (NCERT Class 12 Physics Ch 8).",
      topics: [
        "Inconsistency of Ampere's Law",
        "Displacement Current (I_d)",
        "Ampere-Maxwell Law",
        "Maxwell's Equations",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 8", "Electromagnetic Waves", "Displacement Current"],
    },
    [
      {
        text: "What inconsistency did James Clerk Maxwell discover when applying Ampere's circuital law ∮ B · dl = μ_0 I to a charging parallel plate capacitor?",
        options: [
          "Magnetic field outside the wire was infinite",
          "A circular Amperian loop around the wire gave B ≠ 0 for a flat surface cutting the wire, but B = 0 for a pot-shaped surface passing between the capacitor plates (where conduction current is zero)",
          "Gauss's law failed inside the wire",
          "The capacitor plates lost all charge",
        ],
        correct: "B",
        topic: "Inconsistency of Ampere's Law",
        explanation:
          "Different surfaces bounded by the same Amperian loop enclosed different conduction currents (I vs 0) during charging, violating uniqueness of B unless a displacement current was added.",
      },
      {
        text: "What is the formula for displacement current I_d introduced by Maxwell?",
        options: [
          "I_d = μ_0 (dΦ_B / dt)",
          "I_d = ε_0 (dΦ_E / dt)",
          "I_d = ε_0 Φ_E",
          "I_d = (1/ε_0) (dΦ_E / dt)",
        ],
        correct: "B",
        topic: "Displacement Current (I_d)",
        explanation:
          "Maxwell showed that a time-varying electric flux Φ_E produces an equivalent current I_d = ε_0 (dΦ_E / dt).",
      },
      {
        text: "In a charging parallel plate capacitor, what is the relation between conduction current I_c in the connecting wires and displacement current I_d in the gap between the plates?",
        options: [
          "I_d = 0 always",
          "I_d = I_c (maintaining continuity of total current I_c + I_d throughout the circuit)",
          "I_d = 2 I_c",
          "I_d is opposite to I_c",
        ],
        correct: "B",
        topic: "Displacement Current (I_d)",
        explanation:
          "Since Φ_E = EA = Q/ε_0 between the plates, I_d = ε_0 d(Q/ε_0)/dt = dQ/dt = I_c, preserving current continuity.",
      },
      {
        text: "What is the generalised Ampere-Maxwell law?",
        options: [
          "∮ B · dl = μ_0 I_c",
          "∮ B · dl = μ_0 I_c + μ_0 ε_0 (dΦ_E / dt)",
          "∮ E · dl = -dΦ_B / dt",
          "∮ B · dA = 0",
        ],
        correct: "B",
        topic: "Ampere-Maxwell Law",
        explanation:
          "The Ampere-Maxwell law states ∮ B · dl = μ_0 (I_c + I_d) = μ_0 I_c + μ_0 ε_0 (dΦ_E / dt).",
      },
      {
        text: "A parallel plate capacitor with circular plates of radius R = 1 m has capacitance 1 nF and is connected to a 2 V battery through a 1 MΩ resistor. Wait: if a charging current of 0.15 A flows into a parallel plate capacitor, what is the displacement current between the plates?",
        options: [
          "0 A",
          "0.15 A",
          "0.30 A",
          "0.075 A",
        ],
        correct: "B",
        topic: "Displacement Current (I_d)",
        explanation:
          "At every instant during charging, displacement current between the plates equals the conduction current in the leads: I_d = I_c = 0.15 A.",
      },
      {
        text: "A parallel plate capacitor of plate area A and separation d is being charged at a steady rate so that the electric field between the plates increases at dE/dt = 10^12 V/(m s). If A = 10^-2 m^2, what is the displacement current?",
        options: [
          "8.85 × 10^-2 A",
          "8.85 × 10^-4 A",
          "8.85 × 10^-12 A",
          "1.0 A",
        ],
        correct: "A",
        topic: "Displacement Current (I_d)",
        explanation:
          "I_d = ε_0 A (dE/dt) = 8.85 × 10^-12 × 10^-2 × 10^12 = 8.85 × 10^-2 A.",
      },
      {
        text: "Which symmetry between electricity and magnetism did Maxwell's displacement current complete?",
        options: [
          "Static charges produce magnetic fields",
          "Faraday showed a changing magnetic field produces an electric field; Maxwell showed a changing electric field produces a magnetic field",
          "Magnetic monopoles exist in pairs",
          "Electric flux through any closed surface is zero",
        ],
        correct: "B",
        topic: "Ampere-Maxwell Law",
        explanation:
          "A time-varying B produces E (Faraday's law), and a time-varying E produces B (Ampere-Maxwell law), enabling self-sustaining electromagnetic waves.",
      },
      {
        text: "Which set correctly represents Maxwell's four equations in vacuum?",
        options: [
          "∮ E·dA = q/ε_0; ∮ B·dA = 0; ∮ E·dl = -dΦ_B/dt; ∮ B·dl = μ_0 I_c + μ_0 ε_0 dΦ_E/dt",
          "∮ E·dA = 0; ∮ B·dA = q/ε_0; ∮ E·dl = μ_0 I; ∮ B·dl = -dΦ_B/dt",
          "∮ E·dA = q/ε_0; ∮ B·dA = μ_0 I; ∮ E·dl = 0; ∮ B·dl = 0",
          "None of these",
        ],
        correct: "A",
        topic: "Maxwell's Equations",
        explanation:
          "Maxwell's four equations are Gauss's law (electrostatics), Gauss's law (magnetism), Faraday's law, and Ampere-Maxwell law.",
      },
      {
        text: "Between the plates of a parallel plate capacitor during charging (with no charge carriers in the vacuum gap), what is the magnetic field at a radial distance r < R from the axis?",
        options: [
          "Zero",
          "Non-zero, given by B(2πr) = μ_0 I_d (r^2 / R^2) => B = (μ_0 I_d r) / (2π R^2)",
          "Uniform everywhere",
          "B = μ_0 I_d / (2πr)",
        ],
        correct: "B",
        topic: "Displacement Current (I_d)",
        explanation:
          "Enclosed displacement current inside radius r is I_d (r^2/R^2), giving B = μ_0 I_d r / (2π R^2), verified experimentally.",
      },
      {
        text: "What is the SI unit of displacement current I_d?",
        options: [
          "V/m",
          "Ampere (A)",
          "Tesla (T)",
          "Weber (Wb)",
        ],
        correct: "B",
        topic: "Displacement Current (I_d)",
        explanation:
          "Displacement current ε_0 (dΦ_E/dt) has the exact same unit as conduction current: ampere (A).",
      },
      {
        text: "In a circuit with an ac voltage v = v_m sin(ωt) applied across a pure capacitor C, inside the capacitor gap:",
        options: [
          "Conduction current is maximum and displacement current is zero",
          "Conduction current is zero and displacement current equals the ac current in the connecting wires at every instant",
          "Both conduction and displacement currents are zero",
          "Displacement current is dc only",
        ],
        correct: "B",
        topic: "Displacement Current (I_d)",
        explanation:
          "Inside the vacuum/dielectric gap, I_c = 0 and I_d = I_c(wires) = ω C v_m cos(ωt).",
      },
      {
        text: "Who experimentally confirmed the existence of electromagnetic waves predicted by Maxwell's equations in 1887?",
        options: [
          "Isaac Newton",
          "Heinrich Hertz (and later J.C. Bose & G. Marconi)",
          "Michael Faraday",
          "Georg Simon Ohm",
        ],
        correct: "B",
        topic: "Maxwell's Equations",
        explanation:
          "Heinrich Hertz produced and detected radio/electromagnetic waves in 1887, followed by J.C. Bose and G. Marconi.",
      },
      {
        text: "Which statement about conduction current and displacement current is correct?",
        options: [
          "Displacement current only exists in conductors",
          "Conduction current is due to flow of charges, whereas displacement current is due to a time-varying electric field (both produce magnetic fields)",
          "Displacement current does not produce a magnetic field",
          "Conduction current equals ε_0 dΦ_B/dt",
        ],
        correct: "B",
        topic: "Displacement Current (I_d)",
        explanation:
          "Both conduction current and displacement current act as sources of magnetic field in the Ampere-Maxwell law.",
      },
      {
        text: "If an ac circuit has a capacitor connected to a 220 V, 50 Hz source and carries an rms current of 2.0 A in the connecting wires, what is the rms displacement current between the capacitor plates?",
        options: [
          "0 A",
          "2.0 A",
          "1.0 A",
          "2.83 A",
        ],
        correct: "B",
        topic: "Displacement Current (I_d)",
        explanation:
          "At every instant I_d = I_c, so I_d(rms) = 2.0 A.",
      },
      {
        text: "In Maxwell's equations, what does ∮ E · dl = -dΦ_B / dt signify?",
        options: [
          "Static charges create closed E-loops",
          "A time-varying magnetic field induces a non-conservative electric field",
          "Magnetic monopoles exist",
          "Displacement current is zero",
        ],
        correct: "B",
        topic: "Maxwell's Equations",
        explanation:
          "Faraday's law in Maxwell's equations states that a changing magnetic flux induces an electric field whose line integral around a closed loop is non-zero.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c8-t2",
      slug: "class-12-physics-ch8-em-wave-properties-energy-momentum",
      title: "Electromagnetic Waves: Sources, Nature, Energy & Momentum",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering sources of EM waves, transverse nature (E, B, k), speed c = 1/√(μ_0 ε_0), E_0/B_0 = c, energy density, intensity, and radiation pressure/momentum (NCERT Class 12 Physics Ch 8).",
      topics: [
        "Sources & Transverse Nature of EM Waves",
        "Speed of EM Waves & E_0/B_0 = c",
        "Energy Density & Intensity",
        "Momentum & Radiation Pressure",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 8", "Electromagnetic Waves", "Poynting"],
    },
    [
      {
        text: "What is the fundamental physical source of electromagnetic waves?",
        options: [
          "Stationary electric charges",
          "Charges moving with uniform constant velocity",
          "Accelerated electric charges (or oscillating charges)",
          "Steady dc currents in straight wires",
        ],
        correct: "C",
        topic: "Sources & Transverse Nature of EM Waves",
        explanation:
          "Stationary charges produce only E; steady currents produce constant B; only accelerated/oscillating charges radiate electromagnetic waves.",
      },
      {
        text: "In a plane electromagnetic wave propagating along the +z direction, how are the electric field vector E and magnetic field vector B oriented?",
        options: [
          "Both E and B are parallel to the z-axis (longitudinal wave)",
          "E and B are perpendicular to each other and both are perpendicular to the direction of propagation (+z), with E × B along +z (transverse wave)",
          "E is along z and B is along x",
          "E and B are parallel to each other",
        ],
        correct: "B",
        topic: "Sources & Transverse Nature of EM Waves",
        explanation:
          "EM waves are transverse: E ⊥ B ⊥ direction of propagation, and E × B points in the direction of wave propagation.",
      },
      {
        text: "If an electromagnetic wave propagates along the +x direction and its electric field E at an instant is along +y, what is the direction of its magnetic field B at that instant?",
        options: [
          "+x",
          "+z (since ĵ × k̂ = î)",
          "-z",
          "-y",
        ],
        correct: "B",
        topic: "Sources & Transverse Nature of EM Waves",
        explanation:
          "Direction of propagation = direction of E × B. Since E is along +y (ĵ) and propagation is along +x (î), B must be along +z (k̂) because ĵ × k̂ = î.",
      },
      {
        text: "What is the speed c of electromagnetic waves in vacuum in terms of μ_0 and ε_0, and what is the speed v in a material medium of permittivity ε and permeability μ?",
        options: [
          "c = √(μ_0 ε_0); v = √(μ ε)",
          "c = 1 / √(μ_0 ε_0); v = 1 / √(μ ε) = c / √(μ_r ε_r)",
          "c = μ_0 / ε_0; v = μ / ε",
          "c = 1 / (μ_0 ε_0)",
        ],
        correct: "B",
        topic: "Speed of EM Waves & E_0/B_0 = c",
        explanation:
          "c = 1/√(μ_0 ε_0) ≈ 3 × 10^8 m/s, and in a medium v = 1/√(μ ε) = c / n where n = √(μ_r K).",
      },
      {
        text: "In a plane electromagnetic wave, what is the relation between the amplitudes of electric field E_0 and magnetic field B_0 (and instantaneous values E and B)?",
        options: [
          "E_0 = B_0 / c",
          "E_0 = c B_0 (or E_0 / B_0 = c)",
          "E_0 = c^2 B_0",
          "E_0 / B_0 = ε_0 μ_0",
        ],
        correct: "B",
        topic: "Speed of EM Waves & E_0/B_0 = c",
        explanation:
          "In an EM wave in vacuum, E_0 / B_0 = c = ω/k.",
      },
      {
        text: "In a plane electromagnetic wave, the electric field oscillates sinusoidally with amplitude E_0 = 48 V/m. What is the amplitude of the oscillating magnetic field B_0?",
        options: [
          "1.6 × 10^-7 T",
          "1.44 × 10^10 T",
          "6.25 × 10^6 T",
          "4.8 × 10^-8 T",
        ],
        correct: "A",
        topic: "Speed of EM Waves & E_0/B_0 = c",
        explanation:
          "B_0 = E_0 / c = 48 / (3 × 10^8) = 1.6 × 10^-7 T.",
      },
      {
        text: "What is the phase difference between the oscillating electric field E and magnetic field B in a plane electromagnetic wave in vacuum?",
        options: [
          "π/2",
          "π",
          "0 (they are in phase, reaching maxima and zeros together)",
          "π/4",
        ],
        correct: "C",
        topic: "Sources & Transverse Nature of EM Waves",
        explanation:
          "In E = E_0 sin(kz - ωt) and B = B_0 sin(kz - ωt), E and B are in the same phase (phase difference = 0).",
      },
      {
        text: "In an electromagnetic wave, how is the total average energy density u_avg shared between the electric field and the magnetic field?",
        options: [
          "100% in the electric field",
          "Equally shared: u_E(avg) = u_B(avg) = (1/4) ε_0 E_0^2 = B_0^2 / (4μ_0), so u_avg = (1/2) ε_0 E_0^2 = ε_0 E_rms^2",
          "75% electric, 25% magnetic",
          "25% electric, 75% magnetic",
        ],
        correct: "B",
        topic: "Energy Density & Intensity",
        explanation:
          "Electric and magnetic energy densities in an EM wave are equal on average: u_E = u_B, giving u_avg = (1/2) ε_0 E_0^2 = B_0^2 / (2μ_0).",
      },
      {
        text: "How is the intensity I of an electromagnetic wave (energy crossing unit area per unit time normal to propagation) related to its average energy density u_avg?",
        options: [
          "I = u_avg / c",
          "I = u_avg × c = (1/2) ε_0 c E_0^2",
          "I = u_avg × c^2",
          "I = u_avg",
        ],
        correct: "B",
        topic: "Energy Density & Intensity",
        explanation:
          "Intensity I = u_avg c = (1/2) ε_0 c E_0^2 = ε_0 c E_rms^2.",
      },
      {
        text: "If an electromagnetic wave of total energy U is completely ABSORBED by a surface, what is the momentum p transferred to the surface? What if it is completely REFLECTED?",
        options: [
          "Absorbed: 0; Reflected: U/c",
          "Absorbed: p = U / c; Reflected: p = 2U / c",
          "Absorbed: p = 2U / c; Reflected: p = U / c",
          "Absorbed: U c; Reflected: 2U c",
        ],
        correct: "B",
        topic: "Momentum & Radiation Pressure",
        explanation:
          "EM waves carry momentum p = U/c; complete absorption transfers U/c, while complete reflection reverses momentum and transfers 2U/c.",
      },
      {
        text: "Light with an energy flux of 20 W/cm^2 falls on a non-reflecting (absorbing) surface of area 30 cm^2 for 30 minutes. What is the total momentum delivered to the surface?",
        options: [
          "3.6 × 10^-3 kg m/s",
          "1.08 × 10^6 kg m/s",
          "7.2 × 10^-3 kg m/s",
          "1.8 × 10^-4 kg m/s",
        ],
        correct: "A",
        topic: "Momentum & Radiation Pressure",
        explanation:
          "U = I A t = 20 × 30 × (30 × 60) = 1.08 × 10^6 J. Momentum p = U/c = (1.08 × 10^6) / (3 × 10^8) = 3.6 × 10^-3 kg m/s.",
      },
      {
        text: "The magnetic field in a plane EM wave is given by B_y = 2 × 10^-7 sin(0.5 × 10^3 x + 1.5 × 10^11 t) T. What is the wavelength and frequency of the wave?",
        options: [
          "λ = 1.26 cm; ν = 23.9 GHz",
          "λ = 0.5 cm; ν = 150 GHz",
          "λ = 2.52 cm; ν = 11.9 GHz",
          "λ = 1.26 m; ν = 23.9 MHz",
        ],
        correct: "A",
        topic: "Speed of EM Waves & E_0/B_0 = c",
        explanation:
          "k = 0.5×10^3 m^-1 => λ = 2π/k = 1.257 cm. ω = 1.5×10^11 rad/s => ν = ω/(2π) ≈ 23.9 GHz (NCERT Exercise 8.6).",
      },
      {
        text: "In the previous wave B_y = 2 × 10^-7 sin(0.5 × 10^3 x + 1.5 × 10^11 t) T, which direction is the wave propagating, and what is the expression for E?",
        options: [
          "Along +x; E_y = 60 sin(...)",
          "Along -x; E_z = 60 sin(0.5 × 10^3 x + 1.5 × 10^11 t) V/m",
          "Along +z; E_x = 60 sin(...)",
          "Along -x; E_x = 60 sin(...)",
        ],
        correct: "B",
        topic: "Sources & Transverse Nature of EM Waves",
        explanation:
          "Because of (+ωt + kx), propagation is along -x (-î). E_0 = c B_0 = 3×10^8 × 2×10^-7 = 60 V/m. With E × B along -x and B along +y (ĵ), E is along +z (k̂ × ĵ = -î).",
      },
      {
        text: "Why do electromagnetic waves require NO material medium for propagation, unlike sound waves?",
        options: [
          "Because they have zero energy",
          "Because oscillating electric and magnetic fields regenerate each other continuously through space via Faraday's and Ampere-Maxwell's laws",
          "Because they are longitudinal",
          "Because c = 0 in vacuum",
        ],
        correct: "B",
        topic: "Sources & Transverse Nature of EM Waves",
        explanation:
          "Time-varying E generates B and time-varying B generates E, sustaining propagation even in empty space.",
      },
      {
        text: "If an oscillating charge has frequency ν = 10^9 Hz, what is the frequency of the electromagnetic wave it radiates?",
        options: [
          "2 × 10^9 Hz",
          "10^9 Hz (equal to the oscillation frequency of the source charge)",
          "5 × 10^8 Hz",
          "3 × 10^8 Hz",
        ],
        correct: "B",
        topic: "Sources & Transverse Nature of EM Waves",
        explanation:
          "The frequency of an electromagnetic wave equals the frequency of oscillation of the radiating charge.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c8-t3",
      slug: "class-12-physics-ch8-electromagnetic-spectrum-uses",
      title: "Electromagnetic Waves: Electromagnetic Spectrum & Applications",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering the complete electromagnetic spectrum (radio, microwaves, infrared, visible, UV, X-rays, gamma rays), wavelengths, production, detection, and practical uses (NCERT Class 12 Physics Ch 8).",
      topics: [
        "Order of Wavelength & Frequency",
        "Radio Waves & Microwaves",
        "Infrared, Visible & Ultraviolet",
        "X-Rays & Gamma Rays",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 8", "EM Spectrum", "Electromagnetic Waves"],
    },
    [
      {
        text: "Which sequence arranges electromagnetic waves in INCREASING order of frequency (and DECREASING order of wavelength)?",
        options: [
          "Gamma rays < X-rays < UV < Visible < IR < Microwaves < Radio waves",
          "Radio waves < Microwaves < Infrared < Visible < Ultraviolet < X-rays < Gamma rays",
          "Microwaves < Radio waves < IR < Visible < UV < Gamma rays < X-rays",
          "Visible < IR < Microwaves < Radio < UV < X-rays < Gamma",
        ],
        correct: "B",
        topic: "Order of Wavelength & Frequency",
        explanation:
          "Frequency increases from Radio -> Microwave -> IR -> Visible -> UV -> X-rays -> Gamma rays, while wavelength decreases in the same order.",
      },
      {
        text: "How are radio waves produced and what is the approximate frequency range of FM radio and TV waves respectively?",
        options: [
          "Produced by nuclear decay; 10^20 Hz",
          "Produced by accelerated motion of charges in conducting wires; FM band is 88–108 MHz and TV waves are 54–890 MHz",
          "Produced by klystron valves; 1–300 GHz",
          "Produced by hot bodies; 10^14 Hz",
        ],
        correct: "B",
        topic: "Radio Waves & Microwaves",
        explanation:
          "Radio waves are generated by accelerating charges in oscillating LC circuits/antennas (AM: 530 kHz–1710 kHz, FM: 88–108 MHz, TV: 54–890 MHz).",
      },
      {
        text: "Which special vacuum tubes produce microwaves, and why are microwaves used in radar systems and microwave ovens?",
        options: [
          "X-ray tubes; because they ionise metals",
          "Klystrons, magnetrons, and Gunn diodes; short wavelengths suit radar aircraft navigation, and resonant frequency (~2.45 GHz) heats water molecules in food",
          "Laser diodes; because they cause sunburn",
          "Incandescent bulbs; because they heat air",
        ],
        correct: "B",
        topic: "Radio Waves & Microwaves",
        explanation:
          "Microwaves (0.1 m to 1 mm) are produced by klystrons/magnetrons/Gunn diodes; in ovens their frequency matches water's resonant rotational frequency.",
      },
      {
        text: "Why are infrared (IR) waves often called 'heat waves', and what is their role in Earth's greenhouse effect?",
        options: [
          "They are produced by nuclear reactions",
          "They are produced by hot bodies/molecules and readily absorbed by water, CO_2, and NH_3 molecules, increasing thermal motion; greenhouse gases trap outgoing IR radiation to keep Earth warm",
          "They have the shortest wavelength",
          "They pass through ozone without absorption",
        ],
        correct: "B",
        topic: "Infrared, Visible & Ultraviolet",
        explanation:
          "Water, CO_2, and NH_3 molecules absorb IR strongly, warming the surroundings and maintaining Earth's average temperature via the greenhouse effect.",
      },
      {
        text: "Which electromagnetic waves are used in household TV remote controls, night-vision/haze photography, and physical therapy?",
        options: [
          "Ultraviolet rays",
          "Infrared (IR) waves",
          "X-rays",
          "Gamma rays",
        ],
        correct: "B",
        topic: "Infrared, Visible & Ultraviolet",
        explanation:
          "IR LEDs are used in remote switches, and IR detectors/cameras are used in haze/night photography and physiotherapy.",
      },
      {
        text: "What is the approximate wavelength range of visible light (in nm)?",
        options: [
          "1 nm to 100 nm",
          "400 nm (violet) to 700 nm (red)",
          "700 nm to 1 mm",
          "10^-3 nm to 1 nm",
        ],
        correct: "B",
        topic: "Infrared, Visible & Ultraviolet",
        explanation:
          "Human eyes are sensitive to visible light from ~400 nm (4×10^-7 m) to ~700 nm (7×10^-7 m).",
      },
      {
        text: "Why do welders wear special glass goggles or face masks with glass windows while electric arc welding?",
        options: [
          "To block radio waves",
          "To protect eyes from intense ultraviolet (UV) radiation produced by the welding arc (ordinary glass absorbs UV strongly)",
          "To block infrared only",
          "To amplify visible light",
        ],
        correct: "B",
        topic: "Infrared, Visible & Ultraviolet",
        explanation:
          "Welding arcs emit intense UV rays; ordinary glass absorbs UV radiation and protects the eyes.",
      },
      {
        text: "Which layer in the upper atmosphere (40–50 km altitude) absorbs most of the Sun's harmful ultraviolet (UV) radiation?",
        options: [
          "Ionosphere",
          "Ozone layer (O_3)",
          "Troposphere",
          "Exosphere",
        ],
        correct: "B",
        topic: "Infrared, Visible & Ultraviolet",
        explanation:
          "The stratospheric ozone layer absorbs harmful solar UV radiation, protecting living organisms (depleted by CFCs).",
      },
      {
        text: "Why is ultraviolet (UV) radiation used in LASIK eye surgery and water purifiers?",
        options: [
          "Because UV has very long wavelength",
          "UV can be focused into very narrow beams for high-precision LASIK corneal surgery, and UV lamps kill germs/bacteria in water purifiers",
          "Because UV travels faster than c",
          "Because UV heats water by resonance",
        ],
        correct: "B",
        topic: "Infrared, Visible & Ultraviolet",
        explanation:
          "Short-wavelength UV allows high-precision focusing for LASIK eye surgery and has germicidal action in water purifiers.",
      },
      {
        text: "How are X-rays commonly generated, and what are their main applications?",
        options: [
          "By oscillating LC circuits; used in FM radio",
          "By bombarding a metal target with high-energy electrons; used as diagnostic tools in medicine and cancer treatment",
          "By radioactive nuclear decay only; used in microwave ovens",
          "By hot bodies; used in TV remotes",
        ],
        correct: "B",
        topic: "X-Rays & Gamma Rays",
        explanation:
          "X-rays (10 nm to 10^-4 nm) are produced when fast electrons strike a high-atomic-number metal target, and are used in medical diagnostics and therapy.",
      },
      {
        text: "Which electromagnetic waves have the shortest wavelength (< 10^-3 nm) and highest frequency, are produced in nuclear reactions / radioactive nuclei, and are used in medicine to destroy cancer cells?",
        options: [
          "Ultraviolet rays",
          "X-rays",
          "Gamma rays",
          "Microwaves",
        ],
        correct: "C",
        topic: "X-Rays & Gamma Rays",
        explanation:
          "Gamma rays lie at the upper frequency end of the EM spectrum, originate from nuclear transitions/decay, and are used in oncology to destroy cancer cells.",
      },
      {
        text: "Do electromagnetic waves of different frequencies (radio, visible, X-rays) travel at different speeds in VACUUM?",
        options: [
          "Yes, gamma rays travel fastest",
          "No, all electromagnetic waves travel at the exact same speed c ≈ 3 × 10^8 m/s in vacuum regardless of frequency or wavelength",
          "Yes, radio waves travel fastest",
          "Only visible light travels at c",
        ],
        correct: "B",
        topic: "Order of Wavelength & Frequency",
        explanation:
          "In vacuum, all EM waves propagate at c = 1/√(μ_0 ε_0) ≈ 3 × 10^8 m/s; their speeds differ only in material media (dispersion).",
      },
      {
        text: "Is there a sharp, rigid boundary separating X-rays and gamma rays in the electromagnetic spectrum?",
        options: [
          "Yes, at exactly 1 nm",
          "No, classification into regions is based roughly on how the waves are produced/detected, and ranges overlap",
          "Yes, because they travel at different speeds in vacuum",
          "Yes, gamma rays are longitudinal",
        ],
        correct: "B",
        topic: "Order of Wavelength & Frequency",
        explanation:
          "NCERT Section 8.4 notes there is no sharp division between adjacent EM bands; regions overlap and are mainly distinguished by production/detection methods.",
      },
      {
        text: "Which detector is commonly used to detect (a) Infrared waves and (b) X-rays?",
        options: [
          "(a) Thermopiles / Bolometer / IR photographic film; (b) Photographic film / Geiger tubes / Ionisation chamber",
          "(a) Receiver aerial; (b) Human eye",
          "(a) Point contact diode; (b) Bolometer",
          "(a) Photocells; (b) Aerials",
        ],
        correct: "A",
        topic: "Infrared, Visible & Ultraviolet",
        explanation:
          "From NCERT Table 8.1: IR is detected by thermopiles/bolometer/IR film; X-rays by photographic film, Geiger tubes, and ionisation chambers.",
      },
      {
        text: "If a radio station broadcasts at 100 MHz (FM band), what is the wavelength of the emitted radio waves?",
        options: [
          "30 m",
          "3.0 m",
          "0.3 m",
          "300 m",
        ],
        correct: "B",
        topic: "Radio Waves & Microwaves",
        explanation:
          "λ = c / ν = (3 × 10^8) / (100 × 10^6) = 3.0 m.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c8-ch",
      slug: "class-12-physics-ch8-electromagnetic-waves-complete-test",
      title: "Chapter 8 Complete Test: Electromagnetic Waves",
      difficulty: "Intermediate",
      durationMinutes: 40,
      description:
        "Comprehensive 25-question chapter test covering displacement current, Ampere-Maxwell law, Maxwell's equations, EM wave propagation, energy density, intensity, momentum, and the EM spectrum (NCERT Class 12 Physics Ch 8).",
      topics: [
        "Displacement Current & Maxwell's Equations",
        "EM Wave Properties & c = 1/√(μ_0 ε_0)",
        "Energy, Intensity & Radiation Pressure",
        "Electromagnetic Spectrum & Uses",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 8", "Chapter Test", "Electromagnetic Waves"],
    },
    [
      {
        text: "Who unified electricity, magnetism, and light by predicting electromagnetic waves mathematically in 1864?",
        options: [
          "Michael Faraday",
          "James Clerk Maxwell",
          "Heinrich Hertz",
          "Andre Ampere",
        ],
        correct: "B",
        topic: "Displacement Current & Maxwell's Equations",
        explanation:
          "James Clerk Maxwell formulated the unified equations of electromagnetism and showed that light is an electromagnetic wave.",
      },
      {
        text: "The displacement current I_d = ε_0 (dΦ_E / dt) arises wherever:",
        options: [
          "A steady direct current flows in a resistor",
          "The electric field (and hence electric flux Φ_E) changes with time",
          "A static charge rests in vacuum",
          "A constant magnetic field exists",
        ],
        correct: "B",
        topic: "Displacement Current & Maxwell's Equations",
        explanation:
          "A changing electric flux produces displacement current I_d = ε_0 (dΦ_E / dt).",
      },
      {
        text: "A parallel plate capacitor with circular plates of radius 5 cm is being charged by a steady current of 2.0 A. What is the displacement current across the plates?",
        options: [
          "0 A",
          "2.0 A",
          "1.0 A",
          "4.0 A",
        ],
        correct: "B",
        topic: "Displacement Current & Maxwell's Equations",
        explanation:
          "By continuity of current, I_d = I_c = 2.0 A.",
      },
      {
        text: "In a charging capacitor, the sum of conduction current I_c and displacement current I_d:",
        options: [
          "Is zero everywhere",
          "Has the same value across any cross-section of the circuit (both in the wire and in the gap between plates)",
          "Is larger in the gap than in the wire",
          "Exists only in vacuum",
        ],
        correct: "B",
        topic: "Displacement Current & Maxwell's Equations",
        explanation:
          "I_c + I_d is continuous everywhere: I_c + 0 in the wire equals 0 + I_d in the gap.",
      },
      {
        text: "Which of Maxwell's equations is the mathematical statement that isolated magnetic monopoles do NOT exist?",
        options: [
          "∮ E · dA = q / ε_0",
          "∮ B · dA = 0",
          "∮ E · dl = -dΦ_B / dt",
          "∮ B · dl = μ_0 (I_c + I_d)",
        ],
        correct: "B",
        topic: "Displacement Current & Maxwell's Equations",
        explanation:
          "Gauss's law for magnetism ∮ B · dA = 0 expresses the absence of magnetic monopoles.",
      },
      {
        text: "An electromagnetic wave can be produced by:",
        options: [
          "A stationary charge",
          "A charge moving with constant velocity",
          "An oscillating or accelerating electric charge",
          "A neutral atom at rest in ground state",
        ],
        correct: "C",
        topic: "EM Wave Properties & c = 1/√(μ_0 ε_0)",
        explanation:
          "Accelerating/oscillating charges produce time-varying E and B fields that propagate as EM waves.",
      },
      {
        text: "In a plane EM wave in vacuum, if E = E_0 sin(kz - ωt) î, what is the direction of B and the direction of wave propagation?",
        options: [
          "B along +ĵ; propagation along +k̂ (+z)",
          "B along -ĵ; propagation along +k̂ (+z)",
          "B along +k̂; propagation along +ĵ",
          "B along +î; propagation along +k̂",
        ],
        correct: "A",
        topic: "EM Wave Properties & c = 1/√(μ_0 ε_0)",
        explanation:
          "From (kz - ωt), propagation is along +z (+k̂). Since E × B must be along +k̂ and E is along +î, B must be along +ĵ (î × ĵ = k̂).",
      },
      {
        text: "What is the speed of an electromagnetic wave in a non-magnetic (μ_r = 1) dielectric medium of dielectric constant K = 2.25?",
        options: [
          "3 × 10^8 m/s",
          "2 × 10^8 m/s",
          "4.5 × 10^8 m/s",
          "1.33 × 10^8 m/s",
        ],
        correct: "B",
        topic: "EM Wave Properties & c = 1/√(μ_0 ε_0)",
        explanation:
          "v = c / √K = (3 × 10^8) / √2.25 = (3 × 10^8) / 1.5 = 2 × 10^8 m/s.",
      },
      {
        text: "If the rms value of the electric field in a plane EM wave is E_rms = 6 V/m, what is the rms value of the magnetic field B_rms?",
        options: [
          "2 × 10^-8 T",
          "1.8 × 10^9 T",
          "6 × 10^-8 T",
          "3 × 10^-8 T",
        ],
        correct: "A",
        topic: "EM Wave Properties & c = 1/√(μ_0 ε_0)",
        explanation:
          "B_rms = E_rms / c = 6 / (3 × 10^8) = 2 × 10^-8 T.",
      },
      {
        text: "In a plane EM wave, what is the ratio of average electric energy density u_E to average magnetic energy density u_B?",
        options: [
          "c",
          "1 : 1",
          "c^2",
          "1 : 2",
        ],
        correct: "B",
        topic: "Energy, Intensity & Radiation Pressure",
        explanation:
          "Since E_0 = c B_0 and c^2 = 1/(μ_0 ε_0), u_E = (1/4)ε_0 E_0^2 = (1/4)ε_0 (c^2 B_0^2) = B_0^2/(4μ_0) = u_B.",
      },
      {
        text: "A 100 W point source radiates electromagnetic waves isotropically in all directions. What is the intensity at a distance of 2 m from the source? (Assume 100% conversion to radiation)",
        options: [
          "25 / π W/m^2 ≈ 7.96 W/m^2",
          "100 / (16π) W/m^2 ≈ 1.99 W/m^2",
          "100 / (4π) W/m^2",
          "50 / π W/m^2",
        ],
        correct: "B",
        topic: "Energy, Intensity & Radiation Pressure",
        explanation:
          "Intensity I = P / (4π r^2) = 100 / (4π × 2^2) = 100 / (16π) ≈ 1.99 W/m^2.",
      },
      {
        text: "Radiation pressure exerted by an electromagnetic wave of intensity I on a completely absorbing surface at normal incidence is:",
        options: [
          "I / c",
          "2I / c",
          "I × c",
          "0",
        ],
        correct: "A",
        topic: "Energy, Intensity & Radiation Pressure",
        explanation:
          "Force per unit area = (dp/dt)/A = (1/c)(dU/dt)/A = I/c for complete absorption (and 2I/c for perfect reflection).",
      },
      {
        text: "Which part of the electromagnetic spectrum has wavelengths in the range ~1 mm to 0.1 m and is used in aircraft radar and microwave ovens?",
        options: [
          "Infrared",
          "Microwaves",
          "Ultraviolet",
          "X-rays",
        ],
        correct: "B",
        topic: "Electromagnetic Spectrum & Uses",
        explanation:
          "Microwaves (0.1 m to 1 mm) are used in radar navigation and microwave ovens.",
      },
      {
        text: "Which electromagnetic waves are absorbed by greenhouse gases like CO_2 and water vapour in Earth's atmosphere, trapping heat?",
        options: [
          "Gamma rays",
          "Infrared waves",
          "Radio waves",
          "X-rays",
        ],
        correct: "B",
        topic: "Electromagnetic Spectrum & Uses",
        explanation:
          "Earth radiates infrared waves which are trapped by greenhouse gases, maintaining a warm surface temperature.",
      },
      {
        text: "Which band of the electromagnetic spectrum is used in LASIK eye surgery and sterilising surgical instruments / water?",
        options: [
          "Radio waves",
          "Ultraviolet (UV) radiation",
          "Microwaves",
          "Infrared",
        ],
        correct: "B",
        topic: "Electromagnetic Spectrum & Uses",
        explanation:
          "UV radiation is used in LASIK eye surgery (narrow-beam precision) and germicidal water purifiers.",
      },
      {
        text: "Which electromagnetic radiation has the highest penetrating power and originates from atomic nuclei during radioactive decay?",
        options: [
          "Infrared",
          "Ultraviolet",
          "Gamma rays",
          "Microwaves",
        ],
        correct: "C",
        topic: "Electromagnetic Spectrum & Uses",
        explanation:
          "Gamma rays have the shortest wavelengths (< 10^-3 nm), highest photon energies, and originate from nuclear reactions/decay.",
      },
      {
        text: "What is the wavelength range of X-rays in the electromagnetic spectrum?",
        options: [
          "400 nm to 700 nm",
          "~10 nm down to 10^-4 nm",
          "1 mm to 0.1 m",
          "> 0.1 m",
        ],
        correct: "B",
        topic: "Electromagnetic Spectrum & Uses",
        explanation:
          "X-rays span roughly from ~10 nm (10^-8 m) down to ~10^-4 nm (10^-13 m).",
      },
      {
        text: "Which scientist first produced and detected electromagnetic waves in the laboratory (1887) using a spark-gap oscillator?",
        options: [
          "James Clerk Maxwell",
          "Heinrich Hertz",
          "J.C. Bose",
          "Guglielmo Marconi",
        ],
        correct: "B",
        topic: "Displacement Current & Maxwell's Equations",
        explanation:
          "Heinrich Hertz generated and detected radio waves in 1887; the SI unit of frequency (hertz, Hz) is named after him.",
      },
      {
        text: "In a plane EM wave, if the frequency is 30 MHz in vacuum, what is its wavelength?",
        options: [
          "1 m",
          "10 m",
          "100 m",
          "0.1 m",
        ],
        correct: "B",
        topic: "EM Wave Properties & c = 1/√(μ_0 ε_0)",
        explanation:
          "λ = c / ν = (3 × 10^8) / (30 × 10^6) = 10 m.",
      },
      {
        text: "Which of the following is NOT an electromagnetic wave?",
        options: [
          "X-rays",
          "Ultrasonic sound waves",
          "Gamma rays",
          "Microwaves",
        ],
        correct: "B",
        topic: "Electromagnetic Spectrum & Uses",
        explanation:
          "Ultrasonic waves are mechanical longitudinal sound waves requiring a medium, not electromagnetic waves.",
      },
      {
        text: "What is the ratio of E_0 / B_0 in an electromagnetic wave propagating in vacuum?",
        options: [
          "ε_0",
          "c (3 × 10^8 m/s)",
          "1 / c",
          "μ_0",
        ],
        correct: "B",
        topic: "EM Wave Properties & c = 1/√(μ_0 ε_0)",
        explanation:
          "E_0 / B_0 = c ≈ 3 × 10^8 m/s.",
      },
      {
        text: "Why can electromagnetic waves exert a force (radiation pressure) on a surface?",
        options: [
          "Because they carry mass",
          "Because they carry both energy and momentum (p = U/c)",
          "Because they have static charge",
          "Because of air resistance",
        ],
        correct: "B",
        topic: "Energy, Intensity & Radiation Pressure",
        explanation:
          "Even though EM waves are massless fields, they carry linear momentum p = U/c and exert radiation pressure upon absorption or reflection.",
      },
      {
        text: "Which EM waves are reflected by the ionosphere, enabling long-distance shortwave radio communication around Earth's curvature?",
        options: [
          "Gamma rays",
          "Shortwave radio waves (up to ~30–40 MHz)",
          "X-rays",
          "Visible light",
        ],
        correct: "B",
        topic: "Electromagnetic Spectrum & Uses",
        explanation:
          "Shortwave radio bands are reflected by the ionosphere (skywave propagation), whereas higher-frequency TV/satellite waves pass through.",
      },
      {
        text: "In a vacuum, how does the speed of X-rays compare with the speed of radio waves?",
        options: [
          "X-rays are faster",
          "Radio waves are faster",
          "Both have the exact same speed c = 3 × 10^8 m/s",
          "Depends on amplitude",
        ],
        correct: "C",
        topic: "EM Wave Properties & c = 1/√(μ_0 ε_0)",
        explanation:
          "All electromagnetic waves travel at c = 1/√(μ_0 ε_0) ≈ 3 × 10^8 m/s in vacuum.",
      },
      {
        text: "If E_0 = 120 N/C in a plane EM wave in vacuum, what is the average total energy density u_avg? (ε_0 = 8.85 × 10^-12 F/m)",
        options: [
          "6.37 × 10^-8 J/m^3",
          "1.27 × 10^-7 J/m^3",
          "3.19 × 10^-8 J/m^3",
          "5.31 × 10^-10 J/m^3",
        ],
        correct: "A",
        topic: "Energy, Intensity & Radiation Pressure",
        explanation:
          "u_avg = (1/2) ε_0 E_0^2 = 0.5 × 8.85×10^-12 × 120^2 = 6.37 × 10^-8 J/m^3.",
      },
    ]
  ),
];
