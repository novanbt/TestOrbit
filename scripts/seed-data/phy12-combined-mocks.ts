import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_COMBINED_MOCKS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-part1-electro-current-mega",
      slug: "class-12-physics-mega-mock-electrostatics-current-electricity",
      title: "Class 12 Physics Mega Mock: Electrostatics & Current Electricity (Ch 1–3)",
      difficulty: "Advanced",
      durationMinutes: 45,
      description:
        "30-question multi-chapter mock test integrating NCERT Class 12 Physics Chapters 1, 2, and 3 (Electric Charges & Fields, Electrostatic Potential & Capacitance, and Current Electricity).",
      topics: [
        "Ch 1: Electric Charges & Gauss's Law",
        "Ch 2: Potential, Conductors & Capacitance",
        "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Mega Mock", "Chapter 1", "Chapter 2", "Chapter 3"],
    },
    [
      // 10 Qs from Ch 1
      {
        text: "Two point charges +4 μC and +1 μC are separated by 30 cm in air. Where on the line joining them is the net electric field zero?",
        options: [
          "10 cm from +4 μC",
          "20 cm from +4 μC (10 cm from +1 μC)",
          "15 cm from both",
          "Nowhere between them",
        ],
        correct: "B",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "4/x^2 = 1/(30-x)^2 => 2/x = 1/(30-x) => 60 - 2x = x => x = 20 cm from +4 μC.",
      },
      {
        text: "What is the ratio of electric field on the axial line to that on the equatorial line of a short electric dipole at the same large distance r?",
        options: [
          "1 : 2",
          "2 : 1",
          "1 : 1",
          "4 : 1",
        ],
        correct: "B",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "E_axial = 2kp/r^3 and E_eq = kp/r^3, so the ratio is 2 : 1.",
      },
      {
        text: "A point charge of +10 μC is 5 cm directly above the centre of a square of side 10 cm. What is the electric flux through the square?",
        options: [
          "1.88 × 10^5 N m^2/C",
          "1.13 × 10^6 N m^2/C",
          "3.76 × 10^5 N m^2/C",
          "0 N m^2/C",
        ],
        correct: "A",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "By symmetry of a cube of side 10 cm, flux through one face = q/(6ε_0) ≈ 1.88 × 10^5 N m^2/C.",
      },
      {
        text: "If the radius of a spherical Gaussian surface enclosing a point charge is tripled, the electric flux through the surface:",
        options: [
          "Becomes 1/9 times",
          "Becomes 1/3 times",
          "Remains unchanged (q / ε_0)",
          "Triples",
        ],
        correct: "C",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "By Gauss's law, Φ = q / ε_0 depends only on the enclosed charge, not the radius.",
      },
      {
        text: "Two large thin parallel metal plates carry opposite surface charge densities +σ and -σ on their inner faces. What is the electric field between the plates?",
        options: [
          "σ / (2ε_0)",
          "σ / ε_0",
          "Zero",
          "2σ / ε_0",
        ],
        correct: "B",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "Fields σ/(2ε_0) from both plates point in the same direction between them, adding to σ/ε_0.",
      },
      {
        text: "What is the electric field at all points inside a uniformly charged thin spherical shell of radius R?",
        options: [
          "σ / ε_0",
          "Zero",
          "q / (4πε_0 R^2)",
          "q r / (4πε_0 R^3)",
        ],
        correct: "B",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "A Gaussian sphere of radius r < R encloses zero charge, so E = 0 inside.",
      },
      {
        text: "An electric dipole of moment 4 × 10^-9 C m is at 30° to a uniform field 5 × 10^4 N/C. What is the torque on it?",
        options: [
          "1 × 10^-4 N m",
          "2 × 10^-4 N m",
          "1.73 × 10^-4 N m",
          "0 N m",
        ],
        correct: "A",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "τ = pE sin 30° = 4×10^-9 × 5×10^4 × 0.5 = 1 × 10^-4 N m.",
      },
      {
        text: "The ratio of electrostatic force to gravitational force between an electron and a proton is approximately:",
        options: [
          "1.3 × 10^36",
          "2.4 × 10^39",
          "9 × 10^9",
          "1",
        ],
        correct: "B",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "ke^2 / (G m_e m_p) ≈ 2.4 × 10^39.",
      },
      {
        text: "Which property of electrostatic field lines reflects the conservative nature of the electrostatic field?",
        options: [
          "They can cross each other",
          "They never form closed loops",
          "They start on negative charges",
          "They are always straight",
        ],
        correct: "B",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "Closed field loops would imply non-zero work in a closed path, contradicting conservation.",
      },
      {
        text: "An infinite line charge produces a field of 9 × 10^4 N/C at a distance of 2 cm. What is its linear charge density λ?",
        options: [
          "0.1 μC/m",
          "1.0 μC/m",
          "10 μC/m",
          "0.01 μC/m",
        ],
        correct: "A",
        topic: "Ch 1: Electric Charges & Gauss's Law",
        explanation:
          "λ = E r / (2k) = (9×10^4 × 0.02)/(1.8×10^10) = 10^-7 C/m = 0.1 μC/m.",
      },

      // 10 Qs from Ch 2
      {
        text: "At what point(s) on the line joining 3 × 10^-8 C and -2 × 10^-8 C (15 cm apart) is the electric potential zero (distance measured from +ve charge)?",
        options: [
          "9 cm and 45 cm",
          "9 cm only",
          "6 cm and 30 cm",
          "15 cm",
        ],
        correct: "A",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "3/x = 2/(15-x) gives x = 9 cm; 3/x = 2/(x-15) gives x = 45 cm.",
      },
      {
        text: "What is the electrostatic potential inside a uniformly charged spherical conducting shell of radius R and charge q?",
        options: [
          "Zero",
          "Constant everywhere inside and equal to q / (4πε_0 R)",
          "q / (4πε_0 r)",
          "Infinite",
        ],
        correct: "B",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "Since E = 0 inside, V is constant and equals the surface potential q/(4πε_0 R).",
      },
      {
        text: "Equipotential surfaces for a uniform electric field along the z-axis are:",
        options: [
          "Concentric spheres",
          "Planes parallel to the x-y plane",
          "Co-axial cylinders",
          "Planes parallel to the x-z plane",
        ],
        correct: "B",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "Equipotentials are always perpendicular to E, so for E along z they are planes parallel to the x-y plane.",
      },
      {
        text: "What is the electric field just outside a charged conductor of surface charge density σ?",
        options: [
          "(σ / 2ε_0) n̂",
          "(σ / ε_0) n̂",
          "Zero",
          "(2σ / ε_0) n̂",
        ],
        correct: "B",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "By Gauss's law on a pillbox at the surface, E = (σ/ε_0) n̂.",
      },
      {
        text: "A parallel plate capacitor has capacitance 8 pF with air. If plate separation is halved and a dielectric of K = 6 is inserted completely, the new capacitance is:",
        options: [
          "48 pF",
          "96 pF",
          "24 pF",
          "16 pF",
        ],
        correct: "B",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "C' = 2 K C_0 = 2 × 6 × 8 = 96 pF.",
      },
      {
        text: "A capacitor charged to 100 V is DISCONNECTED from the battery, and a dielectric slab of K = 6 is inserted. What happens to the potential difference V and stored energy U?",
        options: [
          "Both increase 6 times",
          "Both decrease by a factor of 6 (V -> V/6, U -> U/6)",
          "Both remain unchanged",
          "V increases 6 times, U stays constant",
        ],
        correct: "B",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "Q is constant; C becomes 6C_0, so V = Q/C drops to V/6 and U = Q^2/(2C) drops to U/6.",
      },
      {
        text: "A 600 pF capacitor charged by a 200 V supply is disconnected and connected to another uncharged 600 pF capacitor. How much electrostatic energy is lost?",
        options: [
          "1.2 × 10^-5 J",
          "6 × 10^-6 J",
          "3 × 10^-6 J",
          "0 J",
        ],
        correct: "B",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "U_initial = 0.5 × 600×10^-12 × 200^2 = 1.2 × 10^-5 J; half is lost on sharing with an identical uncharged capacitor => 6 × 10^-6 J.",
      },
      {
        text: "Three capacitors of 9 pF each are connected in series across 120 V. What is the equivalent capacitance and potential drop across each?",
        options: [
          "3 pF; 40 V",
          "27 pF; 120 V",
          "3 pF; 120 V",
          "9 pF; 40 V",
        ],
        correct: "A",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "C_eq = 9/3 = 3 pF; V across each = 120/3 = 40 V.",
      },
      {
        text: "The energy density of an electric field E in vacuum is:",
        options: [
          "(1/2) ε_0 E",
          "(1/2) ε_0 E^2",
          "ε_0 E^2",
          "E^2 / (2ε_0)",
        ],
        correct: "B",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "u_E = (1/2) ε_0 E^2.",
      },
      {
        text: "Why is a cavity inside a conductor (with no charges in the cavity) shielded from any external electric field?",
        options: [
          "Because charges on the outer surface redistribute so E = 0 everywhere inside the conductor and its charge-free cavity",
          "Because air blocks electric fields",
          "Because potential inside is zero",
          "Because dielectrics have K = 1",
        ],
        correct: "A",
        topic: "Ch 2: Potential, Conductors & Capacitance",
        explanation:
          "Electrostatic shielding keeps E = 0 inside any charge-free cavity in a conductor.",
      },

      // 10 Qs from Ch 3
      {
        text: "In terms of electron number density n, charge e, mass m, and relaxation time τ, electrical conductivity σ is:",
        options: [
          "m / (n e^2 τ)",
          "(n e^2 τ) / m",
          "n e τ / m",
          "n e^2 / (m τ)",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "σ = (n e^2 τ) / m (Eq. 3.23).",
      },
      {
        text: "Why does the resistivity of a semiconductor DECREASE with increasing temperature?",
        options: [
          "Relaxation time τ increases rapidly",
          "Charge carrier density n increases strongly with temperature, more than compensating the decrease in τ",
          "Electrons stop colliding",
          "n remains constant",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "In semiconductors, n increases rapidly with T, reducing ρ = m/(n e^2 τ).",
      },
      {
        text: "A battery of emf 10 V and internal resistance 3 Ω delivers 0.5 A to a resistor R. What is R and the terminal voltage V?",
        options: [
          "R = 17 Ω; V = 8.5 V",
          "R = 20 Ω; V = 10 V",
          "R = 14 Ω; V = 7 V",
          "R = 23 Ω; V = 11.5 V",
        ],
        correct: "A",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "R + 3 = 10/0.5 = 20 => R = 17 Ω; V = 10 - 0.5(3) = 8.5 V.",
      },
      {
        text: "During CHARGING of a battery of emf ε and internal resistance r by a current I, the terminal potential difference across it is:",
        options: [
          "ε - Ir",
          "ε + Ir",
          "ε",
          "Ir",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "During charging, current enters the positive terminal, so V = ε + Ir.",
      },
      {
        text: "Two cells (ε_1, r_1) and (ε_2, r_2) are connected in parallel (positive to positive). Their equivalent internal resistance r_eq and emf ε_eq satisfy:",
        options: [
          "r_eq = r_1 + r_2; ε_eq = ε_1 + ε_2",
          "1/r_eq = 1/r_1 + 1/r_2; ε_eq/r_eq = ε_1/r_1 + ε_2/r_2",
          "r_eq = r_1 r_2/(r_1 + r_2); ε_eq = (ε_1 + ε_2)/2",
          "ε_eq = ε_1 - ε_2",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "From Eqs. (3.56) and (3.57): 1/r_eq = 1/r_1 + 1/r_2 and ε_eq/r_eq = ε_1/r_1 + ε_2/r_2.",
      },
      {
        text: "What is the equivalent resistance between two diagonally opposite corners of a cube made of 12 identical 1 Ω resistors?",
        options: [
          "1 Ω",
          "5/6 Ω",
          "7/12 Ω",
          "3/4 Ω",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "By symmetry and Kirchhoff's rules, R_eq = (5/6) R = 5/6 Ω.",
      },
      {
        text: "Kirchhoff's junction rule and loop rule are based on conservation of _____ and _____ respectively.",
        options: [
          "Energy; Charge",
          "Charge; Energy",
          "Momentum; Charge",
          "Mass; Energy",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "Junction rule = charge conservation; Loop rule = energy conservation.",
      },
      {
        text: "In a balanced Wheatstone bridge, if R_1 = 10 Ω, R_2 = 20 Ω, and R_3 = 15 Ω (where R_2/R_1 = R_4/R_3), what is R_4?",
        options: [
          "7.5 Ω",
          "30 Ω",
          "15 Ω",
          "45 Ω",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "R_4 = R_3 (R_2 / R_1) = 15 × (20 / 10) = 30 Ω.",
      },
      {
        text: "Why are Manganin and Constantan used for standard resistors?",
        options: [
          "Very high temperature coefficient of resistivity",
          "Very weak temperature dependence of resistivity (negligible α)",
          "Zero resistivity",
          "Negative resistance region",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "Their resistance values remain nearly constant with temperature changes.",
      },
      {
        text: "Which device exhibits a negative resistance region and non-unique V for a given I, violating Ohm's law?",
        options: [
          "Nichrome wire",
          "GaAs (Gallium Arsenide)",
          "Silver",
          "Carbon resistor",
        ],
        correct: "B",
        topic: "Ch 3: Drift Velocity, Cells & Kirchhoff's Rules",
        explanation:
          "GaAs exhibits a non-unique V-I relation with a negative resistance region (Fig. 3.7).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-part1-mag-emi-ac-emw-mega",
      slug: "class-12-physics-mega-mock-magnetism-emi-ac-emwaves",
      title: "Class 12 Physics Mega Mock: Magnetism, EMI, AC & EM Waves (Ch 4–8)",
      difficulty: "Advanced",
      durationMinutes: 45,
      description:
        "30-question multi-chapter mock test integrating NCERT Class 12 Physics Chapters 4, 5, 6, 7, and 8 (Moving Charges & Magnetism, Magnetism & Matter, EMI, Alternating Current, and EM Waves).",
      topics: [
        "Ch 4: Lorentz Force, Biot-Savart, Ampere & MCG",
        "Ch 5: Dipoles, Gauss's Law & Magnetic Materials",
        "Ch 6: Faraday, Lenz, Motional EMF & Inductance",
        "Ch 7: LCR, Resonance, Power Factor & Transformers",
        "Ch 8: Displacement Current & EM Spectrum",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Mega Mock", "Chapter 4", "Chapter 5", "Chapter 6", "Chapter 7", "Chapter 8"],
    },
    [
      // 6 Qs from Ch 4
      {
        text: "An electron moves perpendicular to a uniform magnetic field B with speed v. Which statement is true?",
        options: [
          "Its kinetic energy increases continuously",
          "Its path is circular of radius mv/(eB), and its frequency eB/(2πm) is independent of speed",
          "Its path is a straight line",
          "Magnetic force does positive work on it",
        ],
        correct: "B",
        topic: "Ch 4: Lorentz Force, Biot-Savart, Ampere & MCG",
        explanation:
          "Perpendicular magnetic force acts as centripetal force (zero work), giving circular motion with speed-independent cyclotron frequency.",
      },
      {
        text: "Two long parallel wires carrying currents in the same direction _____, while currents in opposite directions _____.",
        options: [
          "Repel; Attract",
          "Attract; Repel",
          "Both repel",
          "Exert zero force",
        ],
        correct: "B",
        topic: "Ch 4: Lorentz Force, Biot-Savart, Ampere & MCG",
        explanation:
          "Parallel currents attract and antiparallel currents repel, with force per unit length μ_0 I_a I_b / (2πd).",
      },
      {
        text: "What is the magnetic field inside a long air-core solenoid of 1000 turns/m carrying 5 A?",
        options: [
          "6.28 × 10^-3 T",
          "3.14 × 10^-3 T",
          "1.26 × 10^-2 T",
          "6.28 × 10^-4 T",
        ],
        correct: "A",
        topic: "Ch 4: Lorentz Force, Biot-Savart, Ampere & MCG",
        explanation:
          "B = μ_0 n I = 4π × 10^-7 × 1000 × 5 = 6.28 × 10^-3 T.",
      },
      {
        text: "Why does doubling the number of turns N of a moving coil galvanometer double its current sensitivity but leave its voltage sensitivity unchanged?",
        options: [
          "Because magnetic field B halves",
          "Because coil resistance R also doubles (proportional to wire length), cancelling the factor of 2 in φ/V = NAB/(kR)",
          "Because torsional constant k doubles",
          "Because shunt resistance becomes infinite",
        ],
        correct: "B",
        topic: "Ch 4: Lorentz Force, Biot-Savart, Ampere & MCG",
        explanation:
          "N -> 2N doubles φ/I = NAB/k, but also doubles R, leaving φ/V = NAB/(kR) unchanged.",
      },
      {
        text: "To convert a galvanometer into an ammeter, we connect a _____ in _____, whereas for a voltmeter we connect a _____ in _____.",
        options: [
          "Large resistance in parallel; Small resistance in series",
          "Small shunt resistance in parallel; Large resistance in series",
          "Small resistance in series; Large resistance in parallel",
          "Capacitor in parallel; Inductor in series",
        ],
        correct: "B",
        topic: "Ch 4: Lorentz Force, Biot-Savart, Ampere & MCG",
        explanation:
          "Ammeter uses a tiny parallel shunt r_s; voltmeter uses a large series resistance R.",
      },
      {
        text: "In Biot-Savart law, what is the magnetic field at any point on the line of the straight current element I dl?",
        options: [
          "Maximum",
          "Zero (since sin 0° = 0)",
          "μ_0 I / (2πr)",
          "Infinite",
        ],
        correct: "B",
        topic: "Ch 4: Lorentz Force, Biot-Savart, Ampere & MCG",
        explanation:
          "Since dl × r = 0 along the line of dl, dB = 0.",
      },

      // 6 Qs from Ch 5
      {
        text: "What is the net magnetic flux through any closed Gaussian surface?",
        options: [
          "μ_0 I",
          "Zero (reflecting the non-existence of magnetic monopoles)",
          "q_m / ε_0",
          "B A",
        ],
        correct: "B",
        topic: "Ch 5: Dipoles, Gauss's Law & Magnetic Materials",
        explanation:
          "Gauss's law for magnetism: Σ B · ΔS = 0.",
      },
      {
        text: "A short bar magnet of magnetic moment 0.48 J/T produces a magnetic field at 10 cm on its axis and on its equator equal to:",
        options: [
          "0.96 G (axial); 0.48 G (equatorial)",
          "0.48 G (axial); 0.96 G (equatorial)",
          "1.92 G; 0.96 G",
          "0.24 G; 0.12 G",
        ],
        correct: "A",
        topic: "Ch 5: Dipoles, Gauss's Law & Magnetic Materials",
        explanation:
          "B_A = 10^-7 × (2 × 0.48)/0.1^3 = 9.6 × 10^-5 T = 0.96 G; B_E = 0.48 G.",
      },
      {
        text: "Which material exhibits the Meissner effect (perfect diamagnetism with χ = -1, μ_r = 0)?",
        options: [
          "Soft iron",
          "Superconductor cooled below critical temperature",
          "Aluminium",
          "Alnico",
        ],
        correct: "B",
        topic: "Ch 5: Dipoles, Gauss's Law & Magnetic Materials",
        explanation:
          "Superconductors expel magnetic flux completely (χ = -1, μ_r = 0).",
      },
      {
        text: "How are relative permeability μ_r and magnetic susceptibility χ related?",
        options: [
          "μ_r = 1 - χ",
          "μ_r = 1 + χ",
          "μ_r = χ",
          "μ_r = μ_0 χ",
        ],
        correct: "B",
        topic: "Ch 5: Dipoles, Gauss's Law & Magnetic Materials",
        explanation:
          "μ_r = 1 + χ (Eq. 5.15).",
      },
      {
        text: "For a ferromagnetic material at high enough temperature:",
        options: [
          "It becomes a superconductor",
          "Its domain structure disintegrates and it becomes a paramagnet",
          "It becomes a permanent magnet",
          "Its susceptibility becomes -1",
        ],
        correct: "B",
        topic: "Ch 5: Dipoles, Gauss's Law & Magnetic Materials",
        explanation:
          "Heating disrupts cooperative domain alignment, turning a ferromagnet into a paramagnet.",
      },
      {
        text: "Which of the following is a diamagnetic substance?",
        options: [
          "Aluminium",
          "Sodium",
          "Bismuth",
          "Cobalt",
        ],
        correct: "C",
        topic: "Ch 5: Dipoles, Gauss's Law & Magnetic Materials",
        explanation:
          "Bismuth (along with copper, lead, silicon, water, NaCl) is diamagnetic; Al and Na are paramagnetic; Co is ferromagnetic.",
      },

      // 6 Qs from Ch 6
      {
        text: "Lenz's law is a direct consequence of the law of conservation of:",
        options: [
          "Charge",
          "Energy",
          "Angular momentum",
          "Mass",
        ],
        correct: "B",
        topic: "Ch 6: Faraday, Lenz, Motional EMF & Inductance",
        explanation:
          "Opposing the flux change requires mechanical work, which is dissipated as Joule heat, preserving energy conservation.",
      },
      {
        text: "A 1.0 m metallic rod rotates at 400 rad/s about one end in a uniform axial magnetic field of 0.5 T. What is the induced emf between the centre and the rim?",
        options: [
          "200 V",
          "100 V",
          "50 V",
          "400 V",
        ],
        correct: "B",
        topic: "Ch 6: Faraday, Lenz, Motional EMF & Inductance",
        explanation:
          "ε = (1/2) B ω R^2 = 0.5 × 0.5 × 400 × 1^2 = 100 V.",
      },
      {
        text: "Current in a circuit falls from 5.0 A to 0.0 A in 0.1 s, inducing an average emf of 200 V. What is the self-inductance L?",
        options: [
          "2 H",
          "4 H",
          "10 H",
          "0.4 H",
        ],
        correct: "B",
        topic: "Ch 6: Faraday, Lenz, Motional EMF & Inductance",
        explanation:
          "L = ε / (ΔI/Δt) = 200 / 50 = 4 H.",
      },
      {
        text: "What is the magnetic energy density in a region with magnetic field B?",
        options: [
          "(1/2) μ_0 B^2",
          "B^2 / (2μ_0)",
          "B / (2μ_0)",
          "2μ_0 B^2",
        ],
        correct: "B",
        topic: "Ch 6: Faraday, Lenz, Motional EMF & Inductance",
        explanation:
          "u_B = B^2 / (2μ_0) (Eq. 6.18).",
      },
      {
        text: "In an AC generator with N turns, area A, rotating at angular speed ω in field B, the peak induced emf ε_0 is:",
        options: [
          "NBA / ω",
          "N B A ω",
          "N B ω",
          "(1/2) N B A ω",
        ],
        correct: "B",
        topic: "Ch 6: Faraday, Lenz, Motional EMF & Inductance",
        explanation:
          "ε = NBAω sin(ωt), so peak emf ε_0 = NBAω.",
      },
      {
        text: "Mutual inductance of two long co-axial solenoids of length l, turns per unit length n_1, n_2, and inner radius r_1 (in air) is:",
        options: [
          "μ_0 n_1 n_2 π r_2^2 l",
          "μ_0 n_1 n_2 π r_1^2 l",
          "μ_0 n_1^2 π r_1^2 l",
          "μ_0 n_1 n_2 r_1 l",
        ],
        correct: "B",
        topic: "Ch 6: Faraday, Lenz, Motional EMF & Inductance",
        explanation:
          "M = μ_0 n_1 n_2 π r_1^2 l (Eq. 6.9).",
      },

      // 6 Qs from Ch 7
      {
        text: "In a pure inductor connected to an ac source, the current _____ the voltage by _____, and average power dissipated is _____.",
        options: [
          "Leads; π/2; VI",
          "Lags; π/2; Zero",
          "Lags; π; Zero",
          "Is in phase; 0; VI",
        ],
        correct: "B",
        topic: "Ch 7: LCR, Resonance, Power Factor & Transformers",
        explanation:
          "In a pure inductor, current lags voltage by π/2 and cos(π/2) = 0 gives zero average power.",
      },
      {
        text: "At what frequency does a series LCR circuit (L = 5.0 H, C = 80 μF, R = 40 Ω) resonate?",
        options: [
          "ω_0 = 50 rad/s",
          "ω_0 = 25 rad/s",
          "ω_0 = 100 rad/s",
          "ω_0 = 10 rad/s",
        ],
        correct: "A",
        topic: "Ch 7: LCR, Resonance, Power Factor & Transformers",
        explanation:
          "ω_0 = 1/√(5.0 × 80×10^-6) = 1/0.02 = 50 rad/s.",
      },
      {
        text: "What is the power factor cosφ of a series LCR circuit with R = 3 Ω, X_L = 8 Ω, and X_C = 4 Ω?",
        options: [
          "0.8",
          "0.6",
          "1.0",
          "0.43",
        ],
        correct: "B",
        topic: "Ch 7: LCR, Resonance, Power Factor & Transformers",
        explanation:
          "Z = √[3^2 + (8 - 4)^2] = 5 Ω; cosφ = R/Z = 3/5 = 0.6.",
      },
      {
        text: "A 100 W bulb is rated for 220 V ac. What is the peak voltage of the ac supply?",
        options: [
          "220 V",
          "311 V",
          "155 V",
          "440 V",
        ],
        correct: "B",
        topic: "Ch 7: LCR, Resonance, Power Factor & Transformers",
        explanation:
          "v_m = √2 × 220 ≈ 311 V.",
      },
      {
        text: "In an ideal step-up transformer (N_s > N_p):",
        options: [
          "V_s > V_p and I_s > I_p",
          "V_s > V_p and I_s < I_p",
          "V_s < V_p and I_s > I_p",
          "V_s = V_p",
        ],
        correct: "B",
        topic: "Ch 7: LCR, Resonance, Power Factor & Transformers",
        explanation:
          "Voltage is stepped up while current is reduced in the same proportion to conserve power.",
      },
      {
        text: "How are eddy current losses minimised in a transformer core?",
        options: [
          "By using a laminated soft-iron core",
          "By using thin wire",
          "By using air gaps",
          "By using a dc input",
        ],
        correct: "A",
        topic: "Ch 7: LCR, Resonance, Power Factor & Transformers",
        explanation:
          "Laminating the iron core restricts eddy current paths and reduces heating.",
      },

      // 6 Qs from Ch 8
      {
        text: "What is the displacement current I_d in a region where electric flux Φ_E changes with time?",
        options: [
          "μ_0 (dΦ_E / dt)",
          "ε_0 (dΦ_E / dt)",
          "ε_0 (dΦ_B / dt)",
          "0",
        ],
        correct: "B",
        topic: "Ch 8: Displacement Current & EM Spectrum",
        explanation:
          "I_d = ε_0 (dΦ_E / dt).",
      },
      {
        text: "If an electromagnetic wave propagates along +z and its electric field E is along +x, what is the direction of its magnetic field B?",
        options: [
          "+x",
          "+y (since î × ĵ = k̂)",
          "-y",
          "-z",
        ],
        correct: "B",
        topic: "Ch 8: Displacement Current & EM Spectrum",
        explanation:
          "Propagation is along E × B = î × ĵ = k̂ (+z), so B is along +y.",
      },
      {
        text: "In a plane EM wave in vacuum, if E_0 = 60 V/m, what is B_0?",
        options: [
          "2 × 10^-7 T",
          "1.8 × 10^10 T",
          "5 × 10^6 T",
          "6 × 10^-8 T",
        ],
        correct: "A",
        topic: "Ch 8: Displacement Current & EM Spectrum",
        explanation:
          "B_0 = E_0 / c = 60 / (3 × 10^8) = 2 × 10^-7 T.",
      },
      {
        text: "Which electromagnetic waves are used in LASIK eye surgery and germicidal water purifiers?",
        options: [
          "Infrared",
          "Ultraviolet (UV)",
          "Microwaves",
          "Radio waves",
        ],
        correct: "B",
        topic: "Ch 8: Displacement Current & EM Spectrum",
        explanation:
          "UV rays can be focused into narrow precision beams for LASIK and kill microbes in water purifiers.",
      },
      {
        text: "Which electromagnetic radiation is used in radar navigation and microwave ovens?",
        options: [
          "X-rays",
          "Microwaves",
          "Gamma rays",
          "Visible light",
        ],
        correct: "B",
        topic: "Ch 8: Displacement Current & EM Spectrum",
        explanation:
          "Microwaves (1 mm to 0.1 m) are used in radar and microwave ovens.",
      },
      {
        text: "What is the momentum transferred when an electromagnetic wave of energy U is completely REFLECTED by a surface at normal incidence?",
        options: [
          "U / c",
          "2U / c",
          "0",
          "U c",
        ],
        correct: "B",
        topic: "Ch 8: Displacement Current & EM Spectrum",
        explanation:
          "Complete reflection reverses momentum from +U/c to -U/c, transferring 2U/c.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-part1-grand",
      slug: "class-12-physics-part1-complete-grand-mock",
      title: "Complete Class 12 Physics (Part 1) Grand Mock (All 8 Chapters)",
      difficulty: "Advanced",
      durationMinutes: 60,
      isFeatured: true,
      negativeMarkingNote: "+4 for correct answer, -1 for incorrect answer",
      description:
        "Full-length 40-question Grand Mock covering all 8 chapters of NCERT Class 12 Physics Part 1 (Ch 1–8: Electric Charges & Fields, Potential & Capacitance, Current Electricity, Moving Charges & Magnetism, Magnetism & Matter, EMI, AC, and Electromagnetic Waves — 5 questions per chapter) with +4/-1 marking.",
      topics: [
        "Ch 1: Electric Charges & Fields",
        "Ch 2: Potential & Capacitance",
        "Ch 3: Current Electricity",
        "Ch 4: Moving Charges & Magnetism",
        "Ch 5: Magnetism & Matter",
        "Ch 6: Electromagnetic Induction",
        "Ch 7: Alternating Current",
        "Ch 8: Electromagnetic Waves",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Grand Mock", "Full Syllabus", "Board Exam"],
    },
    [
      // --- 5 Qs Ch 1 ---
      {
        text: "What is the electrostatic force between charges 2 × 10^-7 C and 3 × 10^-7 C placed 30 cm apart in air?",
        options: [
          "6 × 10^-3 N",
          "6 × 10^-4 N",
          "1.8 × 10^-3 N",
          "5.4 × 10^-3 N",
        ],
        correct: "A",
        topic: "Ch 1: Electric Charges & Fields",
        negativeMarks: 1,
        explanation:
          "F = (9×10^9 × 2×10^-7 × 3×10^-7)/(0.3)^2 = 6 × 10^-3 N.",
      },
      {
        text: "How does the electric field of a short dipole vary with distance r at large distances (r >> a)?",
        options: [
          "1/r",
          "1/r^2",
          "1/r^3",
          "1/r^4",
        ],
        correct: "C",
        topic: "Ch 1: Electric Charges & Fields",
        negativeMarks: 1,
        explanation:
          "Both axial and equatorial dipole fields vary as 1/r^3.",
      },
      {
        text: "A point charge of 2.0 μC is at the centre of a cubic Gaussian surface of edge 9.0 cm. What is the net electric flux through the surface?",
        options: [
          "2.26 × 10^5 N m^2/C",
          "1.13 × 10^5 N m^2/C",
          "3.76 × 10^4 N m^2/C",
          "0",
        ],
        correct: "A",
        topic: "Ch 1: Electric Charges & Fields",
        negativeMarks: 1,
        explanation:
          "Φ = q / ε_0 = (2.0 × 10^-6)/(8.854 × 10^-12) ≈ 2.26 × 10^5 N m^2/C.",
      },
      {
        text: "What is the electric field near a uniformly charged infinite plane sheet of surface charge density σ?",
        options: [
          "σ / ε_0",
          "σ / (2ε_0)",
          "σ / (4πε_0 r^2)",
          "0",
        ],
        correct: "B",
        topic: "Ch 1: Electric Charges & Fields",
        negativeMarks: 1,
        explanation:
          "E = σ / (2ε_0), independent of distance from the sheet.",
      },
      {
        text: "Why can two electrostatic field lines never cross each other?",
        options: [
          "They repel each other",
          "At an intersection, the electric field would not have a unique direction",
          "They form closed loops",
          "They are always parallel",
        ],
        correct: "B",
        topic: "Ch 1: Electric Charges & Fields",
        negativeMarks: 1,
        explanation:
          "Tangent to a field line gives the unique direction of net E at that point.",
      },

      // --- 5 Qs Ch 2 ---
      {
        text: "What is the potential at the centre of a regular hexagon of side 10 cm having 5 μC charge at each of its six vertices?",
        options: [
          "2.7 × 10^6 V",
          "4.5 × 10^5 V",
          "0 V",
          "9.0 × 10^5 V",
        ],
        correct: "A",
        topic: "Ch 2: Potential & Capacitance",
        negativeMarks: 1,
        explanation:
          "V = 6 × (9×10^9 × 5×10^-6)/0.10 = 2.7 × 10^6 V.",
      },
      {
        text: "What is the electrostatic potential at any point on the equatorial plane of an electric dipole?",
        options: [
          "p / (4πε_0 r^2)",
          "-p / (4πε_0 r^2)",
          "Zero",
          "2p / (4πε_0 r^2)",
        ],
        correct: "C",
        topic: "Ch 2: Potential & Capacitance",
        negativeMarks: 1,
        explanation:
          "V = (p cos 90°)/(4πε_0 r^2) = 0.",
      },
      {
        text: "What is the electric field at any point inside a charged conductor in static equilibrium?",
        options: [
          "σ / ε_0",
          "Zero",
          "q / (4πε_0 R^2)",
          "Infinite",
        ],
        correct: "B",
        topic: "Ch 2: Potential & Capacitance",
        negativeMarks: 1,
        explanation:
          "In static equilibrium, free charges distribute on the surface so E = 0 everywhere inside.",
      },
      {
        text: "A 12 pF capacitor is connected to a 50 V battery. How much electrostatic energy is stored in it?",
        options: [
          "1.5 × 10^-8 J",
          "3.0 × 10^-8 J",
          "6.0 × 10^-10 J",
          "1.5 × 10^-6 J",
        ],
        correct: "A",
        topic: "Ch 2: Potential & Capacitance",
        negativeMarks: 1,
        explanation:
          "U = (1/2) C V^2 = 0.5 × 12×10^-12 × 2500 = 1.5 × 10^-8 J.",
      },
      {
        text: "A dielectric slab of constant K and thickness (3/4)d is inserted between plates of a parallel plate capacitor of separation d. The capacitance becomes:",
        options: [
          "K C_0",
          "[4K / (K + 3)] C_0",
          "[(K + 3) / 4K] C_0",
          "(3/4)K C_0",
        ],
        correct: "B",
        topic: "Ch 2: Potential & Capacitance",
        negativeMarks: 1,
        explanation:
          "V = V_0 (K + 3)/(4K), so C = [4K/(K + 3)] C_0.",
      },

      // --- 5 Qs Ch 3 ---
      {
        text: "What is the SI unit and formula of mobility μ of charge carriers?",
        options: [
          "m^2 V^-1 s^-1; μ = |v_d| / E = e τ / m",
          "V s / m^2; μ = E / v_d",
          "A m^-2; μ = n e v_d",
          "Ω m; μ = m / (n e^2 τ)",
        ],
        correct: "A",
        topic: "Ch 3: Current Electricity",
        negativeMarks: 1,
        explanation:
          "μ = |v_d|/E = eτ/m in m^2/(V s).",
      },
      {
        text: "A car battery has emf 12 V and internal resistance 0.4 Ω. What is the maximum current that can be drawn from it?",
        options: [
          "4.8 A",
          "30 A",
          "12 A",
          "3.0 A",
        ],
        correct: "B",
        topic: "Ch 3: Current Electricity",
        negativeMarks: 1,
        explanation:
          "I_max = ε / r = 12 / 0.4 = 30 A.",
      },
      {
        text: "At 27.0 °C, a heating element has resistance 100 Ω. At what temperature is its resistance 117 Ω (α = 1.70 × 10^-4 °C^-1)?",
        options: [
          "1000 °C",
          "1027 °C",
          "973 °C",
          "847 °C",
        ],
        correct: "B",
        topic: "Ch 3: Current Electricity",
        negativeMarks: 1,
        explanation:
          "ΔT = 17 / (100 × 1.70×10^-4) = 1000 °C => T = 1027 °C.",
      },
      {
        text: "Why is electrical power transmitted over long distances at very high voltages?",
        options: [
          "Cable power loss P_c = P^2 R_c / V^2 is inversely proportional to V^2",
          "Transformers only work at high voltage",
          "Resistance of cables becomes zero",
          "Current becomes infinite",
        ],
        correct: "A",
        topic: "Ch 3: Current Electricity",
        negativeMarks: 1,
        explanation:
          "Raising V lowers current I = P/V and cuts I^2 R_c losses drastically.",
      },
      {
        text: "Which practical instrument works on the balanced Wheatstone bridge principle?",
        options: [
          "Moving coil galvanometer",
          "Meter bridge",
          "Transformer",
          "Cyclotron",
        ],
        correct: "B",
        topic: "Ch 3: Current Electricity",
        negativeMarks: 1,
        explanation:
          "The meter bridge uses the null-point condition R_2/R_1 = R_4/R_3 of a Wheatstone bridge.",
      },

      // --- 5 Qs Ch 4 ---
      {
        text: "A straight wire of mass 200 g and length 1.5 m carrying 2 A is suspended in mid-air by a uniform horizontal magnetic field B. What is B?",
        options: [
          "0.65 T",
          "0.32 T",
          "1.30 T",
          "0.15 T",
        ],
        correct: "A",
        topic: "Ch 4: Moving Charges & Magnetism",
        negativeMarks: 1,
        explanation:
          "B = mg / (Il) = (0.2 × 9.8)/(2 × 1.5) ≈ 0.65 T.",
      },
      {
        text: "What is the magnetic field at the centre of a tightly wound 100-turn circular coil of radius 8.0 cm carrying 0.40 A?",
        options: [
          "3.14 × 10^-4 T",
          "6.28 × 10^-4 T",
          "1.57 × 10^-4 T",
          "3.14 × 10^-5 T",
        ],
        correct: "A",
        topic: "Ch 4: Moving Charges & Magnetism",
        negativeMarks: 1,
        explanation:
          "B = μ_0 N I / (2R) = (4π×10^-7 × 100 × 0.40)/(2 × 0.08) = π × 10^-4 = 3.14 × 10^-4 T.",
      },
      {
        text: "Inside a long straight cylindrical wire of radius a carrying uniformly distributed current I, how does B vary with radial distance r < a?",
        options: [
          "B ∝ 1/r",
          "B ∝ r",
          "B = 0",
          "B ∝ 1/r^2",
        ],
        correct: "B",
        topic: "Ch 4: Moving Charges & Magnetism",
        negativeMarks: 1,
        explanation:
          "B = (μ_0 I / 2πa^2) r, so B ∝ r for r < a.",
      },
      {
        text: "A square coil of side 10 cm with 20 turns carries 12 A in a 0.80 T field making 30° with the normal to the coil. What is the torque on the coil?",
        options: [
          "0.96 N m",
          "1.92 N m",
          "0.48 N m",
          "1.66 N m",
        ],
        correct: "A",
        topic: "Ch 4: Moving Charges & Magnetism",
        negativeMarks: 1,
        explanation:
          "τ = NIAB sin 30° = 20 × 12 × 0.01 × 0.80 × 0.5 = 0.96 N m.",
      },
      {
        text: "In a moving coil galvanometer, why is a cylindrical soft-iron core placed inside the coil?",
        options: [
          "To make the field radial and increase the magnetic field strength",
          "To reduce current sensitivity to zero",
          "To act as a shunt resistor",
          "To convert ac to dc",
        ],
        correct: "A",
        topic: "Ch 4: Moving Charges & Magnetism",
        negativeMarks: 1,
        explanation:
          "The soft-iron core makes B radial (sinθ = 1) and strengthens the field.",
      },

      // --- 5 Qs Ch 5 ---
      {
        text: "Why do magnetic field lines form continuous closed loops?",
        options: [
          "Because magnetic monopoles do not exist",
          "Because electric charges move in circles",
          "Because Earth is a magnet",
          "Because B is a scalar",
        ],
        correct: "A",
        topic: "Ch 5: Magnetism & Matter",
        negativeMarks: 1,
        explanation:
          "Absence of isolated magnetic poles means there are no sources or sinks of B.",
      },
      {
        text: "A bar magnet of moment 0.32 J/T is placed in a 0.15 T uniform field. What is its potential energy in stable equilibrium?",
        options: [
          "+0.048 J",
          "-0.048 J",
          "0 J",
          "-0.024 J",
        ],
        correct: "B",
        topic: "Ch 5: Magnetism & Matter",
        negativeMarks: 1,
        explanation:
          "U = -mB cos 0° = -0.32 × 0.15 = -0.048 J.",
      },
      {
        text: "What is the relation between total magnetic field B, magnetic intensity H, and magnetisation M?",
        options: [
          "B = μ_0 (H - M)",
          "B = μ_0 (H + M)",
          "B = H / μ_0 + M",
          "B = μ_0 M / H",
        ],
        correct: "B",
        topic: "Ch 5: Magnetism & Matter",
        negativeMarks: 1,
        explanation:
          "B = μ_0 (H + M) (Eq. 5.12).",
      },
      {
        text: "Which class of magnetic materials has -1 ≤ χ < 0 and 0 ≤ μ_r < 1?",
        options: [
          "Paramagnetic",
          "Diamagnetic",
          "Ferromagnetic",
          "Ferrimagnetic",
        ],
        correct: "B",
        topic: "Ch 5: Magnetism & Matter",
        negativeMarks: 1,
        explanation:
          "Diamagnetic materials have small negative susceptibility (-1 ≤ χ < 0) and 0 ≤ μ_r < 1.",
      },
      {
        text: "Which pair consists of hard and soft ferromagnetic materials respectively?",
        options: [
          "Hard: Alnico; Soft: Soft iron",
          "Hard: Soft iron; Soft: Alnico",
          "Hard: Copper; Soft: Bismuth",
          "Hard: Aluminium; Soft: Sodium",
        ],
        correct: "A",
        topic: "Ch 5: Magnetism & Matter",
        negativeMarks: 1,
        explanation:
          "Alnico retains magnetisation (hard ferromagnet); soft iron loses it when external field is removed (soft ferromagnet).",
      },

      // --- 5 Qs Ch 6 ---
      {
        text: "What is the SI unit of magnetic flux Φ_B?",
        options: [
          "Tesla (T)",
          "Weber (Wb = T m^2)",
          "Henry (H)",
          "Gauss (G)",
        ],
        correct: "B",
        topic: "Ch 6: Electromagnetic Induction",
        negativeMarks: 1,
        explanation:
          "Φ_B = B · A has SI unit weber (Wb = T m^2).",
      },
      {
        text: "A wheel with 10 spokes each 0.5 m long rotates at 120 rev/min normal to Earth's horizontal field of 0.4 G. What is the induced emf between axle and rim?",
        options: [
          "6.28 × 10^-5 V",
          "6.28 × 10^-4 V",
          "6.28 × 10^-6 V",
          "0 V",
        ],
        correct: "A",
        topic: "Ch 6: Electromagnetic Induction",
        negativeMarks: 1,
        explanation:
          "ε = (1/2) ω B R^2 = 0.5 × 4π × 0.4×10^-4 × 0.25 = 6.28 × 10^-5 V.",
      },
      {
        text: "What is the self-inductance L of a long solenoid of length l, area A, and n turns per unit length with air core?",
        options: [
          "μ_0 n A l",
          "μ_0 n^2 A l",
          "μ_0 n^2 l / A",
          "μ_0 n^2 A / l",
        ],
        correct: "B",
        topic: "Ch 6: Electromagnetic Induction",
        negativeMarks: 1,
        explanation:
          "L = μ_0 n^2 A l (Eq. 6.15).",
      },
      {
        text: "A pair of adjacent coils has mutual inductance 1.5 H. If current in one coil changes from 0 to 20 A in 0.5 s, what is the change of flux linkage in the other coil?",
        options: [
          "30 Wb",
          "60 Wb",
          "15 Wb",
          "10 Wb",
        ],
        correct: "A",
        topic: "Ch 6: Electromagnetic Induction",
        negativeMarks: 1,
        explanation:
          "Δ(NΦ) = M ΔI = 1.5 × 20 = 30 Wb.",
      },
      {
        text: "In an AC generator (100 turns, area 0.10 m^2, B = 0.01 T, rotating at 0.5 rev/s), what is the maximum induced emf?",
        options: [
          "0.314 V",
          "0.628 V",
          "3.14 V",
          "0.157 V",
        ],
        correct: "A",
        topic: "Ch 6: Electromagnetic Induction",
        negativeMarks: 1,
        explanation:
          "ε_0 = NBA (2πν) = 100 × 0.01 × 0.10 × 2 × 3.14 × 0.5 = 0.314 V.",
      },

      // --- 5 Qs Ch 7 ---
      {
        text: "A 100 Ω resistor is connected to a 220 V, 50 Hz ac supply. What is the net power consumed over a full cycle?",
        options: [
          "484 W",
          "220 W",
          "0 W",
          "968 W",
        ],
        correct: "A",
        topic: "Ch 7: Alternating Current",
        negativeMarks: 1,
        explanation:
          "P = V^2 / R = 220^2 / 100 = 484 W.",
      },
      {
        text: "What is the phase difference between voltage and current in a pure capacitive ac circuit?",
        options: [
          "Current lags voltage by π/2",
          "Current leads voltage by π/2",
          "In phase (0)",
          "Out of phase by π",
        ],
        correct: "B",
        topic: "Ch 7: Alternating Current",
        negativeMarks: 1,
        explanation:
          "In a pure capacitor, i = i_m sin(ωt + π/2) leads v = v_m sin(ωt) by π/2.",
      },
      {
        text: "A charged 30 μF capacitor is connected to a 27 mH inductor. What is the angular frequency of free oscillations?",
        options: [
          "1.11 × 10^3 rad/s",
          "3.7 × 10^3 rad/s",
          "9.0 × 10^2 rad/s",
          "1.11 × 10^6 rad/s",
        ],
        correct: "A",
        topic: "Ch 7: Alternating Current",
        negativeMarks: 1,
        explanation:
          "ω_0 = 1/√(27×10^-3 × 30×10^-6) = 1 / (9×10^-4) ≈ 1.11 × 10^3 rad/s.",
      },
      {
        text: "What is the quality factor Q of a series RLC circuit at resonant angular frequency ω_0?",
        options: [
          "ω_0 L / R",
          "R / (ω_0 L)",
          "ω_0 C R",
          "1 / (L C)",
        ],
        correct: "A",
        topic: "Ch 7: Alternating Current",
        negativeMarks: 1,
        explanation:
          "Q = ω_0 L / R = 1 / (ω_0 C R).",
      },
      {
        text: "Why is a transformer core laminated?",
        options: [
          "To reduce eddy current heating losses",
          "To increase flux leakage",
          "To increase winding resistance",
          "To allow dc operation",
        ],
        correct: "A",
        topic: "Ch 7: Alternating Current",
        negativeMarks: 1,
        explanation:
          "Laminations break up eddy current loops in the iron core, reducing I^2 R heating.",
      },

      // --- 5 Qs Ch 8 ---
      {
        text: "What is Maxwell's displacement current I_d?",
        options: [
          "ε_0 (dΦ_E / dt)",
          "μ_0 (dΦ_B / dt)",
          "ε_0 Φ_E",
          "I_c / ε_0",
        ],
        correct: "A",
        topic: "Ch 8: Electromagnetic Waves",
        negativeMarks: 1,
        explanation:
          "I_d = ε_0 (dΦ_E / dt).",
      },
      {
        text: "What is the speed c of electromagnetic waves in vacuum?",
        options: [
          "1 / √(μ_0 ε_0)",
          "√(μ_0 ε_0)",
          "μ_0 / ε_0",
          "1 / (μ_0 ε_0)",
        ],
        correct: "A",
        topic: "Ch 8: Electromagnetic Waves",
        negativeMarks: 1,
        explanation:
          "c = 1/√(μ_0 ε_0) ≈ 3 × 10^8 m/s.",
      },
      {
        text: "In a plane EM wave in vacuum, if E_0 = 48 V/m, what is B_0?",
        options: [
          "1.6 × 10^-7 T",
          "1.44 × 10^10 T",
          "4.8 × 10^-8 T",
          "3.2 × 10^-7 T",
        ],
        correct: "A",
        topic: "Ch 8: Electromagnetic Waves",
        negativeMarks: 1,
        explanation:
          "B_0 = E_0 / c = 48 / (3×10^8) = 1.6 × 10^-7 T.",
      },
      {
        text: "Which electromagnetic waves are trapped by greenhouse gases (CO_2, H_2O) to keep Earth warm?",
        options: [
          "Infrared waves",
          "Ultraviolet rays",
          "X-rays",
          "Radio waves",
        ],
        correct: "A",
        topic: "Ch 8: Electromagnetic Waves",
        negativeMarks: 1,
        explanation:
          "Earth radiates infrared heat waves, which are absorbed and re-radiated by greenhouse gases.",
      },
      {
        text: "Arrange Radio waves, Visible light, X-rays, and Microwaves in INCREASING order of frequency:",
        options: [
          "Radio waves < Microwaves < Visible light < X-rays",
          "X-rays < Visible light < Microwaves < Radio waves",
          "Microwaves < Radio waves < Visible light < X-rays",
          "Radio waves < Visible light < Microwaves < X-rays",
        ],
        correct: "A",
        topic: "Ch 8: Electromagnetic Waves",
        negativeMarks: 1,
        explanation:
          "Frequency increases from Radio -> Microwaves -> IR -> Visible -> UV -> X-rays -> Gamma rays.",
      },
    ]
  ),
];
