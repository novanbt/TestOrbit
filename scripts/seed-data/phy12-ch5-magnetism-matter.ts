import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_CH5_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-c5-t1",
      slug: "class-12-physics-ch5-bar-magnet-dipole-gauss-law",
      title: "Magnetism & Matter: Bar Magnet, Dipole Analogy & Gauss's Law",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering bar magnet field lines, bar magnet as equivalent solenoid, magnetic dipole in a uniform field, electrostatic analogy, and Gauss's law for magnetism (NCERT Class 12 Physics Ch 5).",
      topics: [
        "Bar Magnet & Magnetic Field Lines",
        "Bar Magnet as Equivalent Solenoid",
        "Dipole Torque, Energy & Electrostatic Analogy",
        "Gauss's Law for Magnetism",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 5", "Bar Magnet", "Gauss's Law"],
    },
    [
      {
        text: "Why do magnetic field lines of a bar magnet or current-carrying solenoid ALWAYS form continuous closed loops, unlike electrostatic field lines?",
        options: [
          "Because magnetic fields are weaker than electric fields",
          "Because isolated magnetic poles (magnetic monopoles) do not exist",
          "Because bar magnets are made of soft iron",
          "Because magnetic field lines can intersect",
        ],
        correct: "B",
        topic: "Bar Magnet & Magnetic Field Lines",
        explanation:
          "Since magnetic monopoles do not exist, there are no sources or sinks of B, so magnetic field lines form continuous closed loops.",
      },
      {
        text: "Why does NCERT avoid calling magnetic field lines 'magnetic lines of force'?",
        options: [
          "Because magnetic fields exert zero force",
          "Because unlike electrostatics, magnetic field lines do NOT indicate the direction of the force on a moving charge (magnetic force qv × B is always normal to B)",
          "Because magnetic field lines are straight",
          "Because only solenoids have field lines",
        ],
        correct: "B",
        topic: "Bar Magnet & Magnetic Field Lines",
        explanation:
          "Magnetic force F = q(v × B) is always perpendicular to B, so B-lines are not lines of force (Footnote p. 137 & Example 5.4a).",
      },
      {
        text: "If a bar magnet is cut into two pieces (i) transverse to its length, or (ii) along its length, what is obtained?",
        options: [
          "Isolated north and south monopoles",
          "In either case, two smaller bar magnets each with both a north and a south pole",
          "One magnet and one unmagnetised piece",
          "Both pieces lose all magnetism",
        ],
        correct: "B",
        topic: "Bar Magnet & Magnetic Field Lines",
        explanation:
          "Magnetic monopoles cannot be isolated; cutting a bar magnet in any direction yields two smaller dipoles (NCERT Example 5.1a).",
      },
      {
        text: "A magnetised needle in a uniform magnetic field experiences only a torque and no net force, whereas an iron nail near a bar magnet experiences BOTH a torque and an attractive force. Why?",
        options: [
          "The iron nail has a net electric charge",
          "The bar magnet produces a non-uniform magnetic field; the induced south pole in the nail is closer to the magnet's north pole than the induced north pole, giving a net attraction",
          "The needle has zero magnetic moment",
          "Gravity pulls the nail towards the magnet",
        ],
        correct: "B",
        topic: "Dipole Torque, Energy & Electrostatic Analogy",
        explanation:
          "In a non-uniform field, opposite induced poles experience unequal forces, producing a net attractive force (NCERT Example 5.1b).",
      },
      {
        text: "A short bar magnet placed with its axis at 30° with a uniform external magnetic field of 0.25 T experiences a torque of 4.5 × 10^-2 J. What is its magnetic moment?",
        options: [
          "0.18 J/T",
          "0.36 J/T",
          "0.72 J/T",
          "0.09 J/T",
        ],
        correct: "B",
        topic: "Dipole Torque, Energy & Electrostatic Analogy",
        explanation:
          "τ = m B sinθ => m = (4.5×10^-2) / (0.25 × sin 30°) = 0.045 / 0.125 = 0.36 J/T (NCERT Exercise 5.1).",
      },
      {
        text: "A bar magnet of magnetic moment m = 0.32 J/T is placed in a uniform magnetic field B = 0.15 T. What are its potential energies in (a) stable equilibrium (θ = 0°) and (b) unstable equilibrium (θ = 180°)?",
        options: [
          "(a) +0.048 J; (b) -0.048 J",
          "(a) -0.048 J; (b) +0.048 J",
          "(a) 0 J; (b) +0.048 J",
          "(a) -0.024 J; (b) +0.024 J",
        ],
        correct: "B",
        topic: "Dipole Torque, Energy & Electrostatic Analogy",
        explanation:
          "U = -mB cosθ. At θ = 0° (stable): U = -0.32 × 0.15 = -0.048 J. At θ = 180° (unstable): U = +0.048 J (NCERT Exercise 5.2).",
      },
      {
        text: "A bar magnet of magnetic moment 1.5 J/T lies aligned with a uniform field of 0.22 T. How much work is required by an external torque to turn it (i) normal to the field and (ii) opposite to the field?",
        options: [
          "(i) 0.33 J; (ii) 0.66 J",
          "(i) 0.165 J; (ii) 0.33 J",
          "(i) 0.66 J; (ii) 0.33 J",
          "(i) 0 J; (ii) 0.33 J",
        ],
        correct: "A",
        topic: "Dipole Torque, Energy & Electrostatic Analogy",
        explanation:
          "U_i = -mB = -0.33 J. (i) U_f = 0 => W = 0 - (-0.33) = 0.33 J. (ii) U_f = +0.33 J => W = 0.33 - (-0.33) = 0.66 J (NCERT Exercise 5.5).",
      },
      {
        text: "A short bar magnet has magnetic moment 0.48 J/T. What is the magnitude of the magnetic field produced at 10 cm from its centre on (a) the axis and (b) the equatorial line?",
        options: [
          "(a) 0.48 G; (b) 0.96 G",
          "(a) 0.96 G (9.6 × 10^-5 T); (b) 0.48 G (4.8 × 10^-5 T)",
          "(a) 1.92 G; (b) 0.96 G",
          "(a) 0.24 G; (b) 0.12 G",
        ],
        correct: "B",
        topic: "Dipole Torque, Energy & Electrostatic Analogy",
        explanation:
          "B_A = (μ_0/4π)(2m/r^3) = 10^-7 × (2 × 0.48)/(0.1)^3 = 9.6 × 10^-5 T = 0.96 G. B_E = B_A/2 = 0.48 G (NCERT Exercise 5.7).",
      },
      {
        text: "In the electrostatic-magnetism dipole analogy (Table 5.1), which replacements map electrostatic formulas to magnetic dipole formulas at large distances?",
        options: [
          "E -> B, p -> m, 1/(4πε_0) -> μ_0/(4π)",
          "E -> H, p -> M, ε_0 -> μ_0",
          "E -> B, p -> m, 1/(4πε_0) -> 4π/μ_0",
          "E -> φ_B, p -> I, ε_0 -> 1/μ_0",
        ],
        correct: "A",
        topic: "Dipole Torque, Energy & Electrostatic Analogy",
        explanation:
          "Replacing E -> B, p -> m, and 1/(4πε_0) -> μ_0/(4π) converts electric dipole field, torque, and energy equations into magnetic dipole equations.",
      },
      {
        text: "What does Gauss's law for magnetism state?",
        options: [
          "The net magnetic flux through any closed surface is μ_0 I",
          "The net magnetic flux through any closed surface is zero: Σ B · ΔS = 0",
          "The net magnetic flux through any open surface is zero",
          "Magnetic field lines originate on north poles and end on south poles",
        ],
        correct: "B",
        topic: "Gauss's Law for Magnetism",
        explanation:
          "Because magnetic monopoles do not exist, as many magnetic field lines enter any closed surface as leave it, so Φ_B = 0 (Eq. 5.6).",
      },
      {
        text: "If magnetic monopoles (magnetic charge q_m) existed, how would Gauss's law for magnetism be modified?",
        options: [
          "∮ B · ΔS = 0 always",
          "∮ B · ΔS = μ_0 q_m (analogous to q/ε_0 in electrostatics)",
          "∮ B · ΔS = q_m / μ_0",
          "∮ B · ΔS = μ_0 / q_m",
        ],
        correct: "B",
        topic: "Gauss's Law for Magnetism",
        explanation:
          "Replacing 1/ε_0 -> μ_0 and q -> q_m gives ∮ B · ΔS = μ_0 q_m (NCERT Example 5.4b).",
      },
      {
        text: "Two identical looking iron bars A and B are given, one of which is magnetised. How can you identify which one is magnetised using nothing else?",
        options: [
          "They always repel if only one is magnetised",
          "Lower one end of A onto the end and then the middle of B: if A experiences no force at the middle of B, B is the magnet (poles are strongest at ends, weakest at middle)",
          "Drop both on the floor",
          "It is impossible without a compass",
        ],
        correct: "B",
        topic: "Bar Magnet & Magnetic Field Lines",
        explanation:
          "A bar magnet's field is strongest at its ends and zero/weakest at its middle (neutral zone), allowing us to distinguish the magnetised bar (NCERT Example 5.1d).",
      },
      {
        text: "A closely wound solenoid of 800 turns and cross-sectional area 2.5 × 10^-4 m^2 carries 3.0 A. What is its associated magnetic moment?",
        options: [
          "0.60 J/T",
          "1.20 J/T",
          "0.30 J/T",
          "2.40 J/T",
        ],
        correct: "A",
        topic: "Bar Magnet as Equivalent Solenoid",
        explanation:
          "m = N I A = 800 × 3.0 × 2.5 × 10^-4 = 0.60 A m^2 (or J/T) (NCERT Exercise 5.3).",
      },
      {
        text: "Does every magnetic configuration necessarily have a north pole and a south pole? Consider a toroid or an infinite straight current-carrying wire.",
        options: [
          "Yes, every magnetic field has N and S poles",
          "Not necessarily; a configuration only has N and S poles if the source has a net non-zero magnetic moment (a toroid and infinite straight wire do not)",
          "Only bar magnets lack poles",
          "Only superconductors have poles",
        ],
        correct: "B",
        topic: "Bar Magnet as Equivalent Solenoid",
        explanation:
          "NCERT Example 5.1c: A toroid or straight infinite conductor has zero net magnetic moment and no distinct N and S poles.",
      },
      {
        text: "What are the SI unit and dimensions of magnetic flux Φ_B?",
        options: [
          "Tesla (T); [M T^-2 A^-1]",
          "Weber (Wb = T m^2); [M L^2 T^-2 A^-1]",
          "A m^-1; [L^-1 A]",
          "Henry (H); [M L^2 T^-2 A^-2]",
        ],
        correct: "B",
        topic: "Gauss's Law for Magnetism",
        explanation:
          "Magnetic flux Φ_B = B · A has SI unit weber (Wb = T m^2) and dimensions [M L^2 T^-2 A^-1].",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c5-t2",
      slug: "class-12-physics-ch5-magnetisation-magnetic-intensity-susceptibility",
      title: "Magnetism & Matter: Magnetisation, Magnetic Intensity & Permeability",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering magnetisation M, magnetic intensity H, magnetic susceptibility χ, relative permeability μ_r = 1 + χ, and solenoid core calculations (NCERT Class 12 Physics Ch 5).",
      topics: [
        "Magnetisation M & Magnetic Intensity H",
        "Susceptibility χ & Relative Permeability μ_r",
        "Solenoid Core Calculations",
        "Units & Dimensions",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 5", "Magnetisation", "Susceptibility"],
    },
    [
      {
        text: "How is magnetisation M of a material sample defined, and what are its SI unit and dimensions?",
        options: [
          "Net magnetic moment per unit mass; J/(T kg)",
          "Net magnetic moment per unit volume (M = m_net / V); SI unit A m^-1; dimensions [L^-1 A]",
          "Magnetic flux per unit area; Tesla",
          "Dimensionless scalar",
        ],
        correct: "B",
        topic: "Magnetisation M & Magnetic Intensity H",
        explanation:
          "M = m_net / V is a vector with SI unit A m^-1 and dimensions [L^-1 A] (Eq. 5.7).",
      },
      {
        text: "What is the relation between total magnetic field B, magnetic intensity H, and magnetisation M inside a material?",
        options: [
          "B = μ_0 (H - M)",
          "B = μ_0 (H + M)",
          "H = B / μ_0 + M",
          "B = H / μ_0 + M",
        ],
        correct: "B",
        topic: "Magnetisation M & Magnetic Intensity H",
        explanation:
          "From H = B/μ_0 - M, the total magnetic field is B = μ_0 (H + M) (Eq. 5.12).",
      },
      {
        text: "For a linear magnetic material where M = χ H, how is relative magnetic permeability μ_r related to magnetic susceptibility χ?",
        options: [
          "μ_r = χ",
          "μ_r = 1 + χ",
          "μ_r = 1 - χ",
          "μ_r = μ_0 (1 + χ)",
        ],
        correct: "B",
        topic: "Susceptibility χ & Relative Permeability μ_r",
        explanation:
          "B = μ_0 (1 + χ) H = μ_0 μ_r H, so μ_r = 1 + χ (both dimensionless) and μ = μ_0 μ_r (Eqs. 5.14, 5.15).",
      },
      {
        text: "A solenoid with 1000 turns per metre carries a current of 2.0 A and has a core of relative permeability μ_r = 400 (windings insulated from core). What is the magnetic intensity H?",
        options: [
          "8 × 10^5 A/m",
          "2 × 10^3 A/m",
          "1.0 A/m",
          "400 A/m",
        ],
        correct: "B",
        topic: "Solenoid Core Calculations",
        explanation:
          "H = n I = 1000 × 2.0 = 2 × 10^3 A/m, which depends only on the external current and is independent of the core material (NCERT Example 5.5a).",
      },
      {
        text: "In the same solenoid (n = 1000 m^-1, I = 2.0 A, μ_r = 400), what is the total magnetic field B inside the core?",
        options: [
          "2.5 × 10^-3 T",
          "1.0 T",
          "0.4 T",
          "4.0 T",
        ],
        correct: "B",
        topic: "Solenoid Core Calculations",
        explanation:
          "B = μ_r μ_0 H = 400 × 4π × 10^-7 × 2 × 10^3 ≈ 1.0 T (NCERT Example 5.5b).",
      },
      {
        text: "In the same solenoid (n = 1000 m^-1, I = 2.0 A, μ_r = 400), what is the magnetisation M of the core?",
        options: [
          "2 × 10^3 A/m",
          "~8 × 10^5 A/m",
          "4 × 10^2 A/m",
          "1.0 A/m",
        ],
        correct: "B",
        topic: "Solenoid Core Calculations",
        explanation:
          "M = χ H = (μ_r - 1) H = 399 × 2 × 10^3 ≈ 8 × 10^5 A/m (NCERT Example 5.5c).",
      },
      {
        text: "In Example 5.5 (n = 1000 m^-1, I = 2 A, μ_r = 400), what additional magnetising current I_M would have to be passed through the windings in the ABSENCE of the core to produce the same B = 1.0 T?",
        options: [
          "2 A",
          "798 A (NCERT gives ~794 A using B = 1.0 T)",
          "400 A",
          "100 A",
        ],
        correct: "B",
        topic: "Solenoid Core Calculations",
        explanation:
          "Without the core, B = μ_0 n (I + I_M) = 1.0 T => I + I_M ≈ 796 A => I_M ≈ 794 A (NCERT Example 5.5d).",
      },
      {
        text: "Which statement is true regarding the direction of M and H in a diamagnetic material?",
        options: [
          "M and H are in the same direction (χ > 0)",
          "M and H are opposite in direction (χ is small and negative)",
          "M is always zero",
          "M is perpendicular to H",
        ],
        correct: "B",
        topic: "Susceptibility χ & Relative Permeability μ_r",
        explanation:
          "For diamagnetic materials, χ is small and negative (-1 ≤ χ < 0), so M = χH is opposite to H.",
      },
      {
        text: "Which quantity is the magnetic analogue of the dielectric constant K in electrostatics?",
        options: [
          "Magnetic susceptibility χ",
          "Relative magnetic permeability μ_r (= 1 + χ)",
          "Magnetisation M",
          "Magnetic flux Φ_B",
        ],
        correct: "B",
        topic: "Susceptibility χ & Relative Permeability μ_r",
        explanation:
          "NCERT Section 5.4 explicitly notes that μ_r = μ/μ_0 is the analogue of the dielectric constant K = ε/ε_0 in electrostatics.",
      },
      {
        text: "Can an atomic system have a non-zero net magnetic moment even when its net electric charge is zero?",
        options: [
          "No, zero net charge always implies zero magnetic moment",
          "Yes, because circulating/bound charges in atoms can produce net current loops and magnetic moments even though total charge is zero (e.g., paramagnetic atoms)",
          "Only if it is a superconductor",
          "Only in vacuum",
        ],
        correct: "B",
        topic: "Magnetisation M & Magnetic Intensity H",
        explanation:
          "A neutral atom has equal positive and negative charges, yet orbiting/spinning electrons give a net magnetic dipole moment (NCERT Example 5.4d).",
      },
      {
        text: "Among the three quantities χ, μ_r, and μ, how many are independent?",
        options: [
          "All three are independent",
          "Only one is independent; given one, the other two can be determined from μ_r = 1 + χ and μ = μ_0 μ_r",
          "Two are independent",
          "None, all are universal constants",
        ],
        correct: "B",
        topic: "Susceptibility χ & Relative Permeability μ_r",
        explanation:
          "χ, μ_r, and μ are interrelated by μ_r = 1 + χ and μ = μ_0 μ_r, so only one is independent.",
      },
      {
        text: "What are the SI unit and dimensions of magnetic intensity H?",
        options: [
          "Tesla; [M T^-2 A^-1]",
          "A m^-1; [L^-1 A] (same as M)",
          "Weber; [M L^2 T^-2 A^-1]",
          "Dimensionless",
        ],
        correct: "B",
        topic: "Units & Dimensions",
        explanation:
          "Both M and H have SI unit A m^-1 and dimensions [L^-1 A].",
      },
      {
        text: "What are the SI unit and dimensions of magnetic permeability μ?",
        options: [
          "Dimensionless",
          "T m A^-1 (or N A^-2); [M L T^-2 A^-2]",
          "A m^2; [L^2 A]",
          "Wb; [M L^2 T^-2 A^-1]",
        ],
        correct: "B",
        topic: "Units & Dimensions",
        explanation:
          "μ = μ_0 μ_r has the same dimensions [M L T^-2 A^-2] and units (T m A^-1 or N A^-2) as μ_0 (Table p. 151).",
      },
      {
        text: "If a material has magnetic susceptibility χ = -1.5 × 10^-5, what is its relative permeability μ_r?",
        options: [
          "1.000015",
          "0.999985",
          "-1.5 × 10^-5",
          "1.5",
        ],
        correct: "B",
        topic: "Susceptibility χ & Relative Permeability μ_r",
        explanation:
          "μ_r = 1 + χ = 1 - 0.000015 = 0.999985 (0 ≤ μ_r < 1 for diamagnetic materials).",
      },
      {
        text: "If a closely wound solenoid of 2000 turns and area 1.6 × 10^-4 m^2 carries 4.0 A in a horizontal plane at 30° to a uniform horizontal field of 7.5 × 10^-2 T, what are its magnetic moment and torque?",
        options: [
          "m = 1.28 J/T; τ = 0.048 N m",
          "m = 0.64 J/T; τ = 0.024 N m",
          "m = 1.28 J/T; τ = 0.096 N m",
          "m = 2.56 J/T; τ = 0.048 N m",
        ],
        correct: "A",
        topic: "Solenoid Core Calculations",
        explanation:
          "m = NIA = 2000 × 4.0 × 1.6×10^-4 = 1.28 J/T. τ = mB sin 30° = 1.28 × 7.5×10^-2 × 0.5 = 0.048 N m (NCERT Exercise 5.6).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c5-t3",
      slug: "class-12-physics-ch5-dia-para-ferromagnetism",
      title: "Magnetism & Matter: Diamagnetic, Paramagnetic & Ferromagnetic Materials",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering classification of magnetic materials (dia-, para-, ferromagnetism), Meissner effect in superconductors, domains, and hard vs soft ferromagnets (NCERT Class 12 Physics Ch 5).",
      topics: [
        "Diamagnetism & Superconductors (Meissner Effect)",
        "Paramagnetism & Temperature Effect",
        "Ferromagnetism & Magnetic Domains",
        "Hard vs Soft Ferromagnets",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 5", "Diamagnetism", "Ferromagnetism"],
    },
    [
      {
        text: "How do diamagnetic substances behave when placed in a non-uniform external magnetic field?",
        options: [
          "They move from weaker to stronger part of the field",
          "They tend to move from stronger to weaker part of the field (weakly repelled by a magnet)",
          "They remain unaffected",
          "They become permanent magnets",
        ],
        correct: "B",
        topic: "Diamagnetism & Superconductors (Meissner Effect)",
        explanation:
          "Diamagnetic substances expel field lines slightly and tend to move from stronger to weaker regions of a non-uniform magnetic field.",
      },
      {
        text: "What are the values of susceptibility χ and relative permeability μ_r for a superconductor (perfect diamagnet) exhibiting the Meissner effect?",
        options: [
          "χ = 0, μ_r = 1",
          "χ = -1, μ_r = 0 (field lines completely expelled)",
          "χ >> 1, μ_r >> 1",
          "χ = +1, μ_r = 2",
        ],
        correct: "B",
        topic: "Diamagnetism & Superconductors (Meissner Effect)",
        explanation:
          "Superconductors cooled to very low temperatures expel magnetic field lines completely (Meissner effect), so B = 0 => μ_r = 0 and χ = -1 (NCERT Section 5.5.1).",
      },
      {
        text: "Which of the following groups contains ONLY diamagnetic materials?",
        options: [
          "Aluminium, sodium, calcium, oxygen (STP)",
          "Bismuth, copper, lead, silicon, nitrogen (STP), water, NaCl",
          "Iron, cobalt, nickel, gadolinium",
          "Alnico, soft iron, lodestone",
        ],
        correct: "B",
        topic: "Diamagnetism & Superconductors (Meissner Effect)",
        explanation:
          "Bismuth, copper, lead, silicon, nitrogen (at STP), water, and NaCl are diamagnetic (NCERT Section 5.5.1).",
      },
      {
        text: "Why is diamagnetism present in ALL substances, even though it is often not observed in paramagnetic or ferromagnetic materials?",
        options: [
          "Because induced orbital currents (by Lenz's law) occur in all atoms, but this weak effect is masked when stronger paramagnetism or ferromagnetism is present",
          "Because all atoms have zero electrons",
          "Because diamagnetism only occurs at 1000 K",
          "Because χ = +10^-5 in all materials",
        ],
        correct: "A",
        topic: "Diamagnetism & Superconductors (Meissner Effect)",
        explanation:
          "Diamagnetism is universal (orbital electrons adjust to applied B), but its tiny negative χ (~ -10^-5) is swamped by paramagnetic/ferromagnetic effects if present.",
      },
      {
        text: "Which of the following groups contains ONLY paramagnetic materials?",
        options: [
          "Bismuth, copper, water",
          "Aluminium, sodium, calcium, oxygen (at STP), copper chloride",
          "Iron, nickel, cobalt",
          "Silicon, lead, sodium chloride",
        ],
        correct: "B",
        topic: "Paramagnetism & Temperature Effect",
        explanation:
          "NCERT Section 5.5.2 lists aluminium, sodium, calcium, oxygen (at STP), and copper chloride as paramagnetic.",
      },
      {
        text: "For a paramagnetic material, how does its magnetisation change when the external magnetic field is increased or the temperature is lowered?",
        options: [
          "Magnetisation decreases",
          "Magnetisation increases until it reaches saturation (when all atomic dipoles align with the field)",
          "Magnetisation becomes negative",
          "Magnetisation is completely independent of temperature",
        ],
        correct: "B",
        topic: "Paramagnetism & Temperature Effect",
        explanation:
          "Lowering temperature reduces thermal agitation while increasing B_0 aligns more dipoles, increasing magnetisation up to saturation.",
      },
      {
        text: "Which table row correctly classifies diamagnetic, paramagnetic, and ferromagnetic materials by χ and μ_r?",
        options: [
          "Diamagnetic: 0 < χ < ε; Paramagnetic: -1 ≤ χ < 0; Ferromagnetic: χ >> 1",
          "Diamagnetic: -1 ≤ χ < 0, 0 ≤ μ_r < 1; Paramagnetic: 0 < χ < ε, 1 < μ_r < 1 + ε; Ferromagnetic: χ >> 1, μ_r >> 1",
          "Diamagnetic: χ >> 1; Paramagnetic: χ < 0; Ferromagnetic: μ_r < 1",
          "All have μ_r < 1",
        ],
        correct: "B",
        topic: "Paramagnetism & Temperature Effect",
        explanation:
          "This matches NCERT Table 5.2 exactly.",
      },
      {
        text: "What is a 'domain' in a ferromagnetic material?",
        options: [
          "A region with zero magnetic moment",
          "A macroscopic volume (typically ~1 mm, containing ~10^11 atoms) where atomic magnetic dipoles spontaneously align in a common direction",
          "A single electron",
          "An insulating layer around a solenoid",
        ],
        correct: "B",
        topic: "Ferromagnetism & Magnetic Domains",
        explanation:
          "In ferromagnets, quantum-mechanical cooperative interaction aligns ~10^11 atoms within ~1 mm domains (NCERT Section 5.5.3).",
      },
      {
        text: "When an external magnetic field B_0 is applied to a ferromagnetic material, how does bulk magnetisation arise?",
        options: [
          "All domains shrink to zero",
          "Domains orient themselves in the direction of B_0 and domains already aligned with B_0 grow in size, eventually amalgamating into a giant domain",
          "Atoms lose their dipole moments",
          "Field lines are expelled from the material",
        ],
        correct: "B",
        topic: "Ferromagnetism & Magnetic Domains",
        explanation:
          "Domain walls shift so aligned domains grow and domains rotate along B_0 (Fig. 5.8b).",
      },
      {
        text: "Which of the following are HARD ferromagnetic materials (used for permanent magnets like compass needles), and which is a SOFT ferromagnetic material?",
        options: [
          "Hard: Soft iron; Soft: Alnico, lodestone",
          "Hard: Alnico (Al-Ni-Co-Fe-Cu alloy) and lodestone; Soft: Soft iron",
          "Hard: Copper and bismuth; Soft: Aluminium",
          "Both Alnico and soft iron are diamagnetic",
        ],
        correct: "B",
        topic: "Hard vs Soft Ferromagnets",
        explanation:
          "In hard ferromagnets (Alnico, lodestone), magnetisation persists after removing the external field; in soft iron, it disappears when the field is removed.",
      },
      {
        text: "What happens to a ferromagnetic material when heated to a high enough temperature?",
        options: [
          "It becomes a superconductor",
          "Its domain structure disintegrates gradually and it becomes a paramagnet",
          "Its relative permeability becomes infinite",
          "It turns into a diamagnet",
        ],
        correct: "B",
        topic: "Ferromagnetism & Magnetic Domains",
        explanation:
          "At high enough temperature, thermal agitation disrupts domain alignment and the ferromagnet transitions gradually into a paramagnet.",
      },
      {
        text: "Which of the following elements are ferromagnetic at room temperature, with relative magnetic permeability μ_r > 1000?",
        options: [
          "Copper, bismuth, lead, silicon",
          "Iron, cobalt, nickel, gadolinium",
          "Aluminium, sodium, calcium",
          "Oxygen, nitrogen, water",
        ],
        correct: "B",
        topic: "Ferromagnetism & Magnetic Domains",
        explanation:
          "Iron, cobalt, nickel, and gadolinium are ferromagnetic elements with μ_r > 1000 (NCERT Section 5.5.3).",
      },
      {
        text: "In a figure showing magnetic field lines around a bar of material in a uniform field, if the field lines are REDUCED/EXPELLED inside the bar, the material is _____; if they are SLIGHTLY CONCENTRATED inside, it is _____.",
        options: [
          "Paramagnetic; Diamagnetic",
          "Diamagnetic; Paramagnetic",
          "Ferromagnetic; Diamagnetic",
          "Soft iron; Superconductor",
        ],
        correct: "B",
        topic: "Diamagnetism & Superconductors (Meissner Effect)",
        explanation:
          "NCERT Fig. 5.7(a) shows field lines expelled around a diamagnetic bar, and Fig. 5.7(b) shows them slightly concentrated inside a paramagnetic bar.",
      },
      {
        text: "Which quantum-mechanical theory explains superconductivity (both perfect conductivity and perfect diamagnetism) proposed in 1957?",
        options: [
          "Bohr theory",
          "BCS theory (Bardeen, Cooper, and Schrieffer)",
          "Ampere's hypothesis",
          "Kirchhoff's theory",
        ],
        correct: "B",
        topic: "Diamagnetism & Superconductors (Meissner Effect)",
        explanation:
          "Points to Ponder (NCERT Ch 5): The BCS theory (1957, Nobel Prize 1970) explains superconductivity.",
      },
      {
        text: "For typical diamagnetic and paramagnetic materials, what is the order of magnitude of magnetic susceptibility χ?",
        options: [
          "χ ≈ -10^-5 for diamagnetic; χ ≈ +10^-5 for paramagnetic",
          "χ ≈ -10^5 for diamagnetic; χ ≈ +10^5 for paramagnetic",
          "χ ≈ -1 for both",
          "χ ≈ +1000 for paramagnetic",
        ],
        correct: "A",
        topic: "Paramagnetism & Temperature Effect",
        explanation:
          "Points to Ponder (NCERT Ch 5): A minuscule change from χ ≈ -10^-5 (diamagnetic) to χ ≈ +10^-5 (paramagnetic) produces opposite magnetic behaviours.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c5-ch",
      slug: "class-12-physics-ch5-magnetism-and-matter-complete-test",
      title: "Chapter 5 Complete Test: Magnetism and Matter",
      difficulty: "Intermediate",
      durationMinutes: 40,
      description:
        "Comprehensive 25-question chapter test covering bar magnet, magnetic field lines, dipole torque & energy, Gauss's law for magnetism, M, H, χ, μ_r, and dia-/para-/ferromagnetic materials (NCERT Class 12 Physics Ch 5).",
      topics: [
        "Bar Magnet & Dipole Analogy",
        "Gauss's Law for Magnetism",
        "Magnetisation, H, χ & Permeability",
        "Dia-, Para- & Ferromagnetism",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 5", "Chapter Test", "Magnetism and Matter"],
    },
    [
      {
        text: "When a bar magnet is freely suspended, which pole points towards the geographic north?",
        options: [
          "The south pole of the magnet",
          "The north pole of the magnet",
          "Neither; it aligns east-west",
          "It spins continuously",
        ],
        correct: "B",
        topic: "Bar Magnet & Dipole Analogy",
        explanation:
          "The tip pointing to geographic north is called the north pole of the magnet.",
      },
      {
        text: "What is the net force and torque on a bar magnet of magnetic moment m placed in a UNIFORM magnetic field B at angle θ?",
        options: [
          "Force = mB sinθ; Torque = 0",
          "Force = 0; Torque τ = m × B (magnitude mB sinθ)",
          "Force = mB cosθ; Torque = mB sinθ",
          "Both force and torque are zero",
        ],
        correct: "B",
        topic: "Bar Magnet & Dipole Analogy",
        explanation:
          "In a uniform field, forces on the two poles cancel (net force = 0), while the couple produces torque τ = m × B.",
      },
      {
        text: "At what orientation of a magnetic dipole m in a uniform magnetic field B is its potential energy U = -m · B taken to be zero by NCERT convention?",
        options: [
          "θ = 0°",
          "θ = 90° (when m is perpendicular to B)",
          "θ = 180°",
          "θ = 45°",
        ],
        correct: "B",
        topic: "Bar Magnet & Dipole Analogy",
        explanation:
          "Fixing the integration constant to zero corresponds to U = 0 at θ = 90°.",
      },
      {
        text: "What is the far axial magnetic field B_A and far equatorial magnetic field B_E of a bar magnet of magnetic moment m at distance r >> l?",
        options: [
          "B_A = (μ_0/4π)(m/r^3); B_E = -(μ_0/4π)(2m/r^3)",
          "B_A = (μ_0/4π)(2m/r^3); B_E = -(μ_0/4π)(m/r^3)",
          "B_A = (μ_0/2π)(m/r^2); B_E = -(μ_0/4π)(m/r^2)",
          "Both are equal to (μ_0/4π)(m/r^3)",
        ],
        correct: "B",
        topic: "Bar Magnet & Dipole Analogy",
        explanation:
          "Axial field has magnitude twice the equatorial field and points along m, whereas equatorial field points opposite to m (Eqs. 5.4, 5.5).",
      },
      {
        text: "In NCERT Example 5.2, a small magnetised needle P is at the origin pointing along +y. Another needle Q is placed at Q_6 along the +y axis (axial) pointing along +y, and at Q_3 along the +x axis (equatorial) pointing along -y. Which configurations are in STABLE equilibrium?",
        options: [
          "Neither",
          "Both PQ_3 and PQ_6 (and PQ_6 has the lowest potential energy because B_axial = 2 B_equatorial)",
          "Only PQ_3",
          "Only PQ_4",
        ],
        correct: "B",
        topic: "Bar Magnet & Dipole Analogy",
        explanation:
          "Equilibrium is stable when m_Q is parallel to B_P. Both Q_3 (along -y, parallel to equatorial B_P) and Q_6 (along +y, parallel to axial B_P) are stable, with Q_6 having lowest energy (NCERT Example 5.2).",
      },
      {
        text: "In NCERT Example 5.3, why are magnetic field lines completely confined within a toroid considered CORRECT, whereas straight, confined lines ending at the ends of a finite solenoid are WRONG?",
        options: [
          "Because a toroid has no current",
          "Because in a toroid each closed loop encloses a current-carrying region (satisfying Ampere's law), whereas straight lines ending abruptly at solenoid ends violate Ampere's law and must curve out to form closed loops",
          "Because solenoids have zero magnetic field",
          "Because toroids have magnetic monopoles",
        ],
        correct: "B",
        topic: "Gauss's Law for Magnetism",
        explanation:
          "Magnetic field lines must form closed loops enclosing current (Ampere's law); straight finite lines without fringing/looping violate Ampere's law.",
      },
      {
        text: "Does a bar magnet exert a torque on itself due to its own magnetic field?",
        options: [
          "Yes, always",
          "No, there is no force or torque on an element due to the field produced by that element itself",
          "Only if it is made of soft iron",
          "Only at high temperatures",
        ],
        correct: "B",
        topic: "Bar Magnet & Dipole Analogy",
        explanation:
          "NCERT Example 5.4c: A magnet/element exerts no net force or torque on itself due to its own field.",
      },
      {
        text: "Which of the following is the correct mathematical expression for Gauss's law of magnetism?",
        options: [
          "Φ_B = Σ B · ΔS = q_m / ε_0",
          "Φ_B = Σ B · ΔS = 0",
          "Φ_B = Σ B · ΔS = μ_0 I",
          "Φ_B = B / A",
        ],
        correct: "B",
        topic: "Gauss's Law for Magnetism",
        explanation:
          "For any closed surface, net magnetic flux Φ_B = Σ B · ΔS = 0 (Eq. 5.6).",
      },
      {
        text: "What is the magnetic field B_0 inside a long air-core solenoid of n turns per unit length carrying current I?",
        options: [
          "B_0 = μ_0 I / (2πn)",
          "B_0 = μ_0 n I",
          "B_0 = μ_0 n / I",
          "B_0 = n I / μ_0",
        ],
        correct: "B",
        topic: "Magnetisation, H, χ & Permeability",
        explanation:
          "B_0 = μ_0 n I (Eq. 5.8).",
      },
      {
        text: "When the interior of a solenoid is filled with a material of magnetisation M, the additional magnetic field B_m contributed by the core is:",
        options: [
          "B_m = M / μ_0",
          "B_m = μ_0 M",
          "B_m = μ_0 H",
          "B_m = χ H",
        ],
        correct: "B",
        topic: "Magnetisation, H, χ & Permeability",
        explanation:
          "B = B_0 + B_m = μ_0 (H + M), where B_m = μ_0 M (Eq. 5.10).",
      },
      {
        text: "Magnetic intensity H is defined as:",
        options: [
          "H = B / μ_0 + M",
          "H = B / μ_0 - M",
          "H = μ_0 B - M",
          "H = M / χ^2",
        ],
        correct: "B",
        topic: "Magnetisation, H, χ & Permeability",
        explanation:
          "H = B / μ_0 - M (Eq. 5.11).",
      },
      {
        text: "Which physical quantities in magnetism are DIMENSIONLESS?",
        options: [
          "B and H",
          "Magnetic susceptibility χ and relative magnetic permeability μ_r",
          "Magnetisation M and magnetic moment m",
          "Magnetic permeability μ and magnetic flux Φ_B",
        ],
        correct: "B",
        topic: "Magnetisation, H, χ & Permeability",
        explanation:
          "Both χ (= M/H) and μ_r (= μ/μ_0 = 1 + χ) are dimensionless scalars (Table p. 151).",
      },
      {
        text: "For a diamagnetic material, the range of χ and μ_r is:",
        options: [
          "0 < χ < ε; 1 < μ_r < 1 + ε",
          "-1 ≤ χ < 0; 0 ≤ μ_r < 1",
          "χ >> 1; μ_r >> 1",
          "χ = 0; μ_r = 1",
        ],
        correct: "B",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "From Table 5.2: Diamagnetic materials have -1 ≤ χ < 0, 0 ≤ μ_r < 1, and μ < μ_0.",
      },
      {
        text: "Which physical principle explains why orbiting electrons in a diamagnetic atom produce an induced magnetic moment opposite to the applied magnetic field?",
        options: [
          "Gauss's law",
          "Lenz's law (electrons with orbital moment along B slow down, while those opposite speed up)",
          "Coulomb's law",
          "Ohm's law",
        ],
        correct: "B",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "In accordance with Lenz's law, induced changes in orbital motion create a net magnetic moment opposite to the applied field, causing repulsion (NCERT Section 5.5.1).",
      },
      {
        text: "In a paramagnetic material, why is there no net magnetisation in the absence of an external magnetic field even though individual atoms possess permanent dipole moments?",
        options: [
          "Because the dipole moments cancel in pairs by Lenz's law",
          "Because of ceaseless random thermal motion of the atoms",
          "Because they form domains",
          "Because μ_r = 0",
        ],
        correct: "B",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "Random thermal motion keeps the permanent atomic dipoles oriented randomly, yielding zero net magnetisation until an external field aligns them.",
      },
      {
        text: "Which material is used for making electromagnet cores (where magnetisation should disappear when current is turned off) vs permanent magnets?",
        options: [
          "Electromagnet core: Alnico; Permanent magnet: Soft iron",
          "Electromagnet core: Soft iron (soft ferromagnet); Permanent magnet: Alnico / lodestone (hard ferromagnet)",
          "Electromagnet core: Copper; Permanent magnet: Bismuth",
          "Both use superconductors",
        ],
        correct: "B",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "Soft iron loses magnetisation when external field is removed (ideal for electromagnets), while hard ferromagnets like Alnico retain magnetisation.",
      },
      {
        text: "Which of the following statements about superconductors is true?",
        options: [
          "They have zero conductivity and infinite permeability",
          "They exhibit both perfect conductivity and perfect diamagnetism (Meissner effect, χ = -1, μ_r = 0)",
          "They are ferromagnetic at room temperature",
          "They attract bar magnets strongly",
        ],
        correct: "B",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "Superconductors have zero electrical resistance and expel magnetic flux completely (Meissner effect), making them useful for maglev trains.",
      },
      {
        text: "What is the approximate size and number of atoms in a typical ferromagnetic domain?",
        options: [
          "1 nm and 10 atoms",
          "1 mm and about 10^11 atoms",
          "1 m and 10^23 atoms",
          "1 μm and 10^3 atoms",
        ],
        correct: "B",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "NCERT Section 5.5.3 states typical domain size is ~1 mm, containing about 10^11 atoms.",
      },
      {
        text: "If a material has μ_r = 1500, it is classified as:",
        options: [
          "Diamagnetic",
          "Paramagnetic",
          "Ferromagnetic",
          "Superconductor",
        ],
        correct: "C",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "Ferromagnetic materials have μ_r >> 1 (often > 1000).",
      },
      {
        text: "The word 'magnet' is derived from the island of Magnesia in Greece, where deposits of magnetic ore (lodestone) were found as early as:",
        options: [
          "1820 AD",
          "600 BC",
          "1900 AD",
          "100 AD",
        ],
        correct: "B",
        topic: "Bar Magnet & Dipole Analogy",
        explanation:
          "NCERT Section 5.1 notes magnetic ore deposits in Magnesia were known as early as 600 BC.",
      },
      {
        text: "What is the dimensional formula of magnetic moment m?",
        options: [
          "[L^-1 A]",
          "[L^2 A] (note: Table 5.1/p.151 has a typo [L^-2 A] in one row, physically m = IA -> [L^2 A])",
          "[M T^-2 A^-1]",
          "[M L^2 T^-2 A^-1]",
        ],
        correct: "B",
        topic: "Magnetisation, H, χ & Permeability",
        explanation:
          "Since m = I A (unit A m^2), its physical dimensions are [L^2 A].",
      },
      {
        text: "In a paramagnetic material placed in an external field, by roughly how much is the magnetic field inside enhanced in most cases?",
        options: [
          "By a factor of 1000",
          "Slightly, by about one part in 10^5",
          "It is reduced to zero",
          "By a factor of 2",
        ],
        correct: "B",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "NCERT Section 5.5.2 notes the enhancement inside a paramagnetic bar is slight, about 1 part in 10^5 (similarly, diamagnetic reduction is ~1 part in 10^5).",
      },
      {
        text: "Which of the following is an additional type of magnetic material mentioned in Points to Ponder (besides dia-, para-, and ferromagnetic)?",
        options: [
          "Ferrimagnetic, anti-ferromagnetic, and spin glass",
          "Electro-ferric",
          "Diamagnetic glass",
          "Monopolar iron",
        ],
        correct: "A",
        topic: "Dia-, Para- & Ferromagnetism",
        explanation:
          "Points to Ponder #7 mentions ferrimagnetic, anti-ferromagnetic, and spin glass materials.",
      },
      {
        text: "A magnetising field of 1600 A/m produces a magnetic flux density of 2.4 T in an iron bar. What is the magnetic permeability μ of the bar?",
        options: [
          "1.5 × 10^-3 T m A^-1",
          "3.84 × 10^3 T m A^-1",
          "6.67 × 10^2 T m A^-1",
          "4π × 10^-7 T m A^-1",
        ],
        correct: "A",
        topic: "Magnetisation, H, χ & Permeability",
        explanation:
          "μ = B / H = 2.4 / 1600 = 1.5 × 10^-3 T m A^-1.",
      },
      {
        text: "For a solenoid of 800 turns, area 2.5 × 10^-4 m^2, carrying 3.0 A (so m = 0.60 J/T) placed in a uniform horizontal field of 0.25 T at 30° to its axis, what is the magnitude of torque on the solenoid?",
        options: [
          "0.075 N m",
          "0.15 N m",
          "0.0375 N m",
          "0.30 N m",
        ],
        correct: "A",
        topic: "Bar Magnet & Dipole Analogy",
        explanation:
          "τ = m B sin 30° = 0.60 × 0.25 × 0.5 = 0.075 N m (NCERT Exercise 5.4).",
      },
    ]
  ),
];
