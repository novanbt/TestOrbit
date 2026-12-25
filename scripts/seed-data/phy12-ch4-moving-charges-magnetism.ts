import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_CH4_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-c4-t1",
      slug: "class-12-physics-ch4-lorentz-force-motion-in-magnetic-field",
      title: "Moving Charges & Magnetism: Lorentz Force & Motion in B-Field",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering Oersted's experiment, Lorentz force F = q(E + v × B), magnetic force on a current-carrying wire, circular & helical motion, and cyclotron frequency (NCERT Class 12 Physics Ch 4).",
      topics: [
        "Lorentz Force & Magnetic Field Unit",
        "Force on a Current-Carrying Conductor",
        "Circular & Helical Motion in Magnetic Field",
        "Cyclotron Frequency & Pitch",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 4", "Lorentz Force", "Magnetism"],
    },
    [
      {
        text: "What did Hans Christian Oersted conclude in 1820 from the deflection of a magnetic compass needle near a current-carrying straight wire?",
        options: [
          "Static charges produce magnetic fields",
          "Moving charges or electric currents produce a magnetic field in the surrounding space",
          "Magnetic needles attract plastic rods",
          "Earth's magnetic field is zero",
        ],
        correct: "B",
        topic: "Lorentz Force & Magnetic Field Unit",
        explanation:
          "Oersted observed concentric magnetic field lines around a current-carrying wire and concluded that moving charges/currents produce magnetic fields.",
      },
      {
        text: "Which statement is true about the magnetic force F_magnetic = q (v × B) acting on a charge q moving with velocity v in a magnetic field B?",
        options: [
          "It does positive work on the charge and increases its kinetic energy",
          "It is always perpendicular to both v and B, so it does zero work and cannot change the speed of the charge",
          "It is maximum when v is parallel to B",
          "It acts even if the charge is stationary (v = 0)",
        ],
        correct: "B",
        topic: "Lorentz Force & Magnetic Field Unit",
        explanation:
          "Because q(v × B) is perpendicular to v, F · v = 0, so no work is done and speed remains constant (only direction of velocity/momentum changes).",
      },
      {
        text: "If a magnetic field B is parallel to the +y axis and a charged particle moves along the +x axis, in which direction does the Lorentz force act on (a) an electron and (b) a proton?",
        options: [
          "(a) +z axis; (b) -z axis",
          "(a) -z axis; (b) +z axis",
          "(a) +x axis; (b) -x axis",
          "Zero force on both",
        ],
        correct: "B",
        topic: "Lorentz Force & Magnetic Field Unit",
        explanation:
          "v × B = î × ĵ = k̂ (+z). Thus positive proton experiences force along +z, and negative electron along -z (NCERT Example 4.2).",
      },
      {
        text: "What is 1 tesla (T) in gauss (G), and what is the approximate magnitude of Earth's magnetic field?",
        options: [
          "1 T = 10^4 G; Earth's field ≈ 3.6 × 10^-5 T",
          "1 T = 10^-4 G; Earth's field ≈ 3.6 T",
          "1 T = 10^2 G; Earth's field ≈ 1 T",
          "1 T = 10^6 G; Earth's field ≈ 10^-9 T",
        ],
        correct: "A",
        topic: "Lorentz Force & Magnetic Field Unit",
        explanation:
          "1 gauss = 10^-4 T (so 1 T = 10^4 G), and Earth's magnetic field is about 3.6 × 10^-5 T (NCERT Section 4.2.2).",
      },
      {
        text: "A straight wire of mass 200 g and length 1.5 m carries a current of 2 A. It is suspended in mid-air by a uniform horizontal magnetic field B perpendicular to the wire. What is the magnitude of B?",
        options: [
          "0.32 T",
          "0.65 T",
          "1.30 T",
          "0.15 T",
        ],
        correct: "B",
        topic: "Force on a Current-Carrying Conductor",
        explanation:
          "mg = IlB => B = (0.2 × 9.8) / (2 × 1.5) = 1.96 / 3 ≈ 0.65 T (NCERT Example 4.1).",
      },
      {
        text: "What is the magnitude of magnetic force per unit length on a wire carrying 8 A making an angle of 30° with a uniform magnetic field of 0.15 T?",
        options: [
          "1.2 N/m",
          "0.6 N/m",
          "0.3 N/m",
          "2.4 N/m",
        ],
        correct: "B",
        topic: "Force on a Current-Carrying Conductor",
        explanation:
          "F/l = I B sin 30° = 8 × 0.15 × 0.5 = 0.6 N/m (NCERT Exercise 4.5).",
      },
      {
        text: "A 3.0 cm wire carrying 10 A is placed inside a solenoid perpendicular to its axis, where B = 0.27 T. What is the magnetic force on the wire?",
        options: [
          "0.081 N",
          "0.81 N",
          "8.1 N",
          "0 N",
        ],
        correct: "A",
        topic: "Force on a Current-Carrying Conductor",
        explanation:
          "F = I l B sin 90° = 10 × 0.03 × 0.27 = 0.081 N (NCERT Exercise 4.6).",
      },
      {
        text: "When a charged particle moves with velocity v having BOTH a perpendicular component (v_⊥) and a parallel component (v_||) to a uniform magnetic field B, what is its trajectory?",
        options: [
          "A straight line",
          "A circle",
          "A helix of radius r = m v_⊥ / (qB) and pitch p = 2π m v_|| / (qB)",
          "A parabola",
        ],
        correct: "C",
        topic: "Circular & Helical Motion in Magnetic Field",
        explanation:
          "v_⊥ produces circular motion of radius mv_⊥/(qB) while unchanged v_|| translates the particle along B, forming a helix (Eqs. 4.5, 4.6b).",
      },
      {
        text: "An electron (m = 9 × 10^-31 kg, e = 1.6 × 10^-19 C) enters a uniform magnetic field of 6 × 10^-4 T perpendicularly at 3 × 10^7 m/s. What is the radius of its circular path?",
        options: [
          "2.8 cm",
          "28 cm",
          "14 cm",
          "56 cm",
        ],
        correct: "B",
        topic: "Circular & Helical Motion in Magnetic Field",
        explanation:
          "r = mv / (qB) = (9×10^-31 × 3×10^7) / (1.6×10^-19 × 6×10^-4) = 0.281 m ≈ 28 cm (NCERT Example 4.3).",
      },
      {
        text: "In a uniform magnetic field B, the cyclotron frequency ν_c = qB / (2πm) of a charged particle is:",
        options: [
          "Directly proportional to the particle's speed v",
          "Inversely proportional to the radius r",
          "Independent of the particle's speed, radius, and kinetic energy",
          "Zero for protons",
        ],
        correct: "C",
        topic: "Cyclotron Frequency & Pitch",
        explanation:
          "ω = 2πν_c = qB/m depends only on q/m and B, not on speed or energy — the key principle behind the cyclotron.",
      },
      {
        text: "An electron is shot normally into a uniform magnetic field of 6.5 G (6.5 × 10^-4 T) at 4.8 × 10^6 m/s. Does its frequency of revolution depend on its speed?",
        options: [
          "Yes, doubling speed doubles frequency",
          "No, frequency ν = eB / (2πm_e) is independent of speed",
          "Yes, frequency is inversely proportional to speed",
          "Yes, it stops after one revolution",
        ],
        correct: "B",
        topic: "Cyclotron Frequency & Pitch",
        explanation:
          "Both radius r = mv/(qB) and circumference 2πr scale with v, so period T = 2πr/v = 2πm/(qB) and frequency ν are independent of v (NCERT Exercise 4.12).",
      },
      {
        text: "Why is the Lorentz force F = q(v × B + E) consistent with the principle that there is no universal preferred frame of reference?",
        options: [
          "Because if one switches to a frame moving with velocity v, the magnetic force vanishes and an appropriate electric field appears in the new frame",
          "Because B is zero in all frames",
          "Because E is always zero",
          "Because v is absolute",
        ],
        correct: "A",
        topic: "Lorentz Force & Magnetic Field Unit",
        explanation:
          "Points to Ponder (NCERT Ch 4): Electricity and magnetism are linked phenomena; transforming to a co-moving frame converts magnetic force into electric force.",
      },
      {
        text: "What are the dimensions of magnetic field B?",
        options: [
          "[M L T^-2 A^-1]",
          "[M T^-2 A^-1]",
          "[M L^2 T^-2 A^-2]",
          "[L^2 A]",
        ],
        correct: "B",
        topic: "Lorentz Force & Magnetic Field Unit",
        explanation:
          "From F = qvB, [B] = [M L T^-2] / ([A T][L T^-1]) = [M T^-2 A^-1].",
      },
      {
        text: "In the convention used in NCERT Magnetism chapters, what do a dot (⊙) and a cross (⊗) represent?",
        options: [
          "Dot: into the plane; Cross: out of the plane",
          "Dot: emerging OUT of the plane of the paper; Cross: going INTO the plane of the paper",
          "Dot: positive charge; Cross: negative charge",
          "Dot: zero field; Cross: infinite field",
        ],
        correct: "B",
        topic: "Lorentz Force & Magnetic Field Unit",
        explanation:
          "A dot resembles the tip of an arrow pointing at you (out of paper), while a cross resembles the tail feathers moving away (into paper).",
      },
      {
        text: "A horizontal overhead power line carries 90 A from east to west. What is the magnitude and direction of magnetic field 1.5 m directly below the line?",
        options: [
          "1.2 × 10^-5 T towards South",
          "1.2 × 10^-5 T towards North",
          "2.4 × 10^-5 T towards East",
          "6.0 × 10^-6 T upwards",
        ],
        correct: "A",
        topic: "Lorentz Force & Magnetic Field Unit",
        explanation:
          "B = μ_0 I / (2πr) = (2×10^-7 × 90) / 1.5 = 1.2 × 10^-5 T. By right-hand thumb rule (thumb West, below wire), fingers point South (NCERT Exercise 4.4).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c4-t2",
      slug: "class-12-physics-ch4-biot-savart-ampere-solenoid-parallel-wires",
      title: "Moving Charges & Magnetism: Biot-Savart, Ampere's Law & Parallel Currents",
      difficulty: "Intermediate",
      durationMinutes: 25,
      description:
        "Topic-wise test covering Biot-Savart law, circular loop axial & centre field, Ampere's circuital law, straight wire & solenoid fields, and force between two parallel currents (NCERT Class 12 Physics Ch 4).",
      topics: [
        "Biot-Savart Law & Circular Loop",
        "Ampere's Circuital Law",
        "Solenoid Magnetic Field",
        "Force Between Parallel Currents & Ampere Definition",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 4", "Biot-Savart", "Ampere's Law"],
    },
    [
      {
        text: "According to Biot-Savart law, what is the magnetic field dB due to a current element I dl at a point with displacement vector r?",
        options: [
          "dB = (μ_0 / 4π) (I dl · r) / r^2",
          "dB = (μ_0 / 4π) (I dl × r) / r^3",
          "dB = (μ_0 / 4π) (I dl × r) / r^2",
          "dB = (μ_0 / 2π) (I dl) / r",
        ],
        correct: "B",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "dB = (μ_0 / 4π) (I dl × r) / r^3, with magnitude (μ_0 / 4π)(I dl sinθ / r^2) [Eq. 4.7a, b].",
      },
      {
        text: "What is the magnetic field at any point lying along the line of a straight current element I dl (θ = 0° or 180°)?",
        options: [
          "μ_0 I dl / (4π r^2)",
          "Zero",
          "Infinite",
          "μ_0 I / (2r)",
        ],
        correct: "B",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "Along the line of dl, sin θ = sin 0° = 0, so |dB| = 0.",
      },
      {
        text: "An element Δl = Δx î (Δx = 1 cm) is placed at the origin and carries I = 10 A. What is the magnetic field on the y-axis at y = 0.5 m?",
        options: [
          "4 × 10^-8 T along +z",
          "4 × 10^-8 T along -z",
          "2 × 10^-7 T along +z",
          "8 × 10^-8 T along +y",
        ],
        correct: "A",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "|dB| = 10^-7 × (10 × 10^-2 × sin 90°) / (0.5)^2 = 4 × 10^-8 T; î × ĵ = k̂ (+z) (NCERT Example 4.4).",
      },
      {
        text: "What is the magnitude of the magnetic field at the centre of a tightly wound 100-turn circular coil of radius 10 cm carrying a current of 1 A?",
        options: [
          "6.28 × 10^-5 T",
          "6.28 × 10^-4 T",
          "3.14 × 10^-4 T",
          "1.26 × 10^-3 T",
        ],
        correct: "B",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "B = μ_0 N I / (2R) = (4π × 10^-7 × 100 × 1) / (2 × 0.1) = 2π × 10^-4 = 6.28 × 10^-4 T (NCERT Example 4.6).",
      },
      {
        text: "A straight wire carrying 12 A is bent into a semicircular arc of radius 2.0 cm. What is the contribution of the straight segments to the magnetic field B at the centre of the arc, and what is the field due to the semicircle?",
        options: [
          "Straight segments: 1.9 × 10^-4 T; Semicircle: 0",
          "Straight segments: 0; Semicircle: 1.9 × 10^-4 T (half of a full circular loop)",
          "Both contribute equally",
          "Total field is 3.8 × 10^-4 T",
        ],
        correct: "B",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "For straight segments, dl × r = 0. For the semicircle, B = (1/2) (μ_0 I / 2R) = μ_0 I / (4R) ≈ 1.9 × 10^-4 T (NCERT Example 4.5).",
      },
      {
        text: "What is the relationship between permittivity of free space ε_0, permeability of free space μ_0, and speed of light c in vacuum?",
        options: [
          "ε_0 μ_0 = c^2",
          "ε_0 μ_0 = 1 / c^2",
          "μ_0 / ε_0 = c^2",
          "ε_0 + μ_0 = c",
        ],
        correct: "B",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "ε_0 μ_0 = 1 / c^2 = 1 / (3 × 10^8)^2 (NCERT Section 4.4).",
      },
      {
        text: "A long straight wire of circular cross-section (radius a) carries a steady current I uniformly distributed across its cross-section. How does the magnetic field B vary with distance r from the axis for r < a and r > a?",
        options: [
          "B ∝ 1/r for r < a; B ∝ r for r > a",
          "B ∝ r for r < a; B ∝ 1/r for r > a",
          "B = 0 for r < a; B ∝ 1/r^2 for r > a",
          "B is constant for both",
        ],
        correct: "B",
        topic: "Ampere's Circuital Law",
        explanation:
          "For r < a, I_e = I(r^2/a^2) gives B = (μ_0 I / 2πa^2) r (B ∝ r). For r > a, I_e = I gives B = μ_0 I / (2πr) (B ∝ 1/r) (NCERT Example 4.7).",
      },
      {
        text: "A solenoid of length 0.5 m and radius 1 cm is made of 500 turns and carries 5 A. What is the magnetic field inside the solenoid?",
        options: [
          "6.28 × 10^-3 T",
          "3.14 × 10^-3 T",
          "1.26 × 10^-2 T",
          "6.28 × 10^-4 T",
        ],
        correct: "A",
        topic: "Solenoid Magnetic Field",
        explanation:
          "n = 500 / 0.5 = 1000 turns/m. B = μ_0 n I = 4π × 10^-7 × 1000 × 5 = 2π × 10^-3 ≈ 6.28 × 10^-3 T (NCERT Example 4.8).",
      },
      {
        text: "A closely wound solenoid 80 cm long has 5 layers of windings of 400 turns each, and carries 8.0 A. What is the magnitude of B inside the solenoid near its centre?",
        options: [
          "5.0 × 10^-3 T",
          "2.5 × 10^-2 T",
          "1.25 × 10^-2 T",
          "8.0 × 10^-3 T",
        ],
        correct: "B",
        topic: "Solenoid Magnetic Field",
        explanation:
          "Total turns N = 5 × 400 = 2000; n = 2000 / 0.8 = 2500 turns/m. B = 4π×10^-7 × 2500 × 8.0 ≈ 2.51 × 10^-2 T (NCERT Exercise 4.8).",
      },
      {
        text: "Two long straight parallel conductors carry steady currents in the SAME direction and in OPPOSITE directions respectively. What is the nature of the magnetic force between them?",
        options: [
          "Parallel currents repel; antiparallel currents attract",
          "Parallel currents attract; antiparallel currents repel",
          "Both attract",
          "Both experience zero force",
        ],
        correct: "B",
        topic: "Force Between Parallel Currents & Ampere Definition",
        explanation:
          "Unlike electrostatics (where like charges repel), parallel currents attract and antiparallel currents repel (NCERT Section 4.8).",
      },
      {
        text: "Two long parallel wires A and B carrying 8.0 A and 5.0 A in the same direction are 4.0 cm apart. What is the force on a 10 cm section of wire A?",
        options: [
          "2 × 10^-5 N (attractive, towards B)",
          "2 × 10^-5 N (repulsive, away from B)",
          "2 × 10^-4 N (attractive)",
          "4 × 10^-5 N (attractive)",
        ],
        correct: "A",
        topic: "Force Between Parallel Currents & Ampere Definition",
        explanation:
          "F = (μ_0 I_a I_b L) / (2π d) = (2×10^-7 × 8.0 × 5.0 × 0.10) / 0.04 = 2 × 10^-5 N attractive (NCERT Exercise 4.7).",
      },
      {
        text: "In the SI definition of the ampere (adopted in 1946), two very long parallel wires 1 m apart in vacuum each carrying 1 A produce a force per unit length on each other equal to:",
        options: [
          "4π × 10^-7 N/m",
          "2 × 10^-7 N/m",
          "10^-7 N/m",
          "9 × 10^9 N/m",
        ],
        correct: "B",
        topic: "Force Between Parallel Currents & Ampere Definition",
        explanation:
          "f = μ_0 (1)(1) / (2π × 1) = 2 × 10^-7 N/m (NCERT Section 4.8).",
      },
      {
        text: "A long straight wire carries 35 A. What is the magnitude of B at a point 20 cm from the wire?",
        options: [
          "3.5 × 10^-5 T",
          "7.0 × 10^-5 T",
          "1.75 × 10^-5 T",
          "3.5 × 10^-4 T",
        ],
        correct: "A",
        topic: "Ampere's Circuital Law",
        explanation:
          "B = μ_0 I / (2πr) = (2×10^-7 × 35) / 0.20 = 3.5 × 10^-5 T (NCERT Exercise 4.2).",
      },
      {
        text: "Which statement correctly describes the relationship between Ampere's circuital law and Biot-Savart law?",
        options: [
          "Ampere's law is completely independent of Biot-Savart law",
          "Ampere's law can be derived from Biot-Savart law (just as Gauss's law relates to Coulomb's law), and both hold for steady currents",
          "Ampere's law holds only for time-varying currents",
          "Biot-Savart law cannot be applied to straight wires",
        ],
        correct: "B",
        topic: "Ampere's Circuital Law",
        explanation:
          "Points to Ponder (NCERT Ch 4): Ampere's circuital law is to Biot-Savart law what Gauss's law is to Coulomb's law.",
      },
      {
        text: "For a circular current loop of radius R and current I, at large axial distances x >> R, the magnetic field B equals:",
        options: [
          "(μ_0 / 4π) (2m / x^3), where m = I A is the magnetic dipole moment",
          "(μ_0 / 4π) (m / x^2)",
          "μ_0 I / (2π x)",
          "Zero",
        ],
        correct: "A",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "For x >> R, B = μ_0 I R^2 / (2x^3) = (μ_0 / 4π)(2m / x^3), identical in form to the axial electric dipole field (Eq. 4.25a).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c4-t3",
      slug: "class-12-physics-ch4-magnetic-dipole-torque-galvanometer",
      title: "Moving Charges & Magnetism: Current Loop Torque & Galvanometer",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering torque on a current loop in a uniform B-field, magnetic dipole moment, moving coil galvanometer (MCG), current & voltage sensitivity, and conversion to ammeter/voltmeter (NCERT Class 12 Physics Ch 4).",
      topics: [
        "Torque on a Current Loop",
        "Circular Loop as Magnetic Dipole",
        "Moving Coil Galvanometer (MCG)",
        "Ammeter & Voltmeter Conversion",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 4", "Galvanometer", "Magnetic Moment"],
    },
    [
      {
        text: "A rectangular loop of N turns, area A, and current I is placed in a uniform magnetic field B such that the angle between B and the normal to the coil is θ. What are the net force and torque on the loop?",
        options: [
          "Net force = NIB; Torque = 0",
          "Net force = 0; Torque τ = m × B with magnitude N I A B sinθ",
          "Net force = N I A B; Torque = N I A B cosθ",
          "Both force and torque are zero",
        ],
        correct: "B",
        topic: "Torque on a Current Loop",
        explanation:
          "In a uniform B-field, net force on any closed current loop is zero, and torque is τ = m × B with |τ| = NIAB sinθ (Eqs. 4.21–4.24).",
      },
      {
        text: "A square coil of side 10 cm has 20 turns and carries 12 A. It is suspended vertically and the normal to the plane makes 30° with a uniform horizontal field of 0.80 T. What is the magnitude of torque on the coil?",
        options: [
          "0.96 N m",
          "1.92 N m",
          "1.66 N m",
          "0.48 N m",
        ],
        correct: "A",
        topic: "Torque on a Current Loop",
        explanation:
          "A = (0.10)^2 = 0.01 m^2. τ = NIAB sin 30° = 20 × 12 × 0.01 × 0.80 × 0.5 = 0.96 N m (NCERT Exercise 4.9).",
      },
      {
        text: "A circular coil of 30 turns and radius 8.0 cm carrying 6.0 A is suspended vertically in a uniform horizontal field of 1.0 T making 60° with the normal. If replaced by an irregular planar coil of the same area, turns, and current, does the counter torque change?",
        options: [
          "Yes, it doubles",
          "No, because τ = NIAB sinθ depends on the enclosed area A, not the shape of the planar loop",
          "Yes, it becomes zero",
          "Only if it is a square",
        ],
        correct: "B",
        topic: "Torque on a Current Loop",
        explanation:
          "Magnetic moment m = NIA and torque τ = NIAB sinθ depend only on the area enclosed, not the shape (NCERT Exercise 4.13b).",
      },
      {
        text: "If a flexible irregular wire loop carrying current is placed in an external magnetic field, why does it assume a circular shape with its plane normal to the field?",
        options: [
          "To minimise magnetic flux",
          "To maximise magnetic flux, because for a given perimeter a circle encloses the maximum area",
          "Because circular wires have zero resistance",
          "Due to gravitational force",
        ],
        correct: "B",
        topic: "Circular Loop as Magnetic Dipole",
        explanation:
          "Stable equilibrium aligns area vector A with B to maximise flux, and a circle encloses the largest area for a fixed perimeter (NCERT Example 4.11c).",
      },
      {
        text: "What are the SI unit and dimensional formula of magnetic dipole moment m = NIA?",
        options: [
          "T m; [M L T^-2 A^-1]",
          "A m^2 (or J/T); [L^2 A]",
          "N m rad^-1; [M L^2 T^-2]",
          "A m^-1; [L^-1 A]",
        ],
        correct: "B",
        topic: "Circular Loop as Magnetic Dipole",
        explanation:
          "m = NIA has units A m^2 (or J T^-1) and dimensions [L^2 A].",
      },
      {
        text: "In a moving coil galvanometer (MCG), what is the dual function of the cylindrical soft-iron core placed inside the coil?",
        options: [
          "It stops the coil from rotating and acts as an insulator",
          "It makes the magnetic field radial (so sinθ = 1) and increases the strength of the magnetic field",
          "It provides the restoring spring torque",
          "It converts ac to dc",
        ],
        correct: "B",
        topic: "Moving Coil Galvanometer (MCG)",
        explanation:
          "The cylindrical soft-iron core concentrates field lines to strengthen B and makes the field radial so torque is always NIAB (θ = 90°).",
      },
      {
        text: "In a moving coil galvanometer, the equilibrium angular deflection φ is given by φ = (NAB / k) I. What is k?",
        options: [
          "Coulomb's constant",
          "Torsional constant of the spring (restoring torque per unit twist)",
          "Boltzmann constant",
          "Dielectric constant",
        ],
        correct: "B",
        topic: "Moving Coil Galvanometer (MCG)",
        explanation:
          "At equilibrium, magnetic torque NIAB balances spring restoring torque kφ, where k is the torsional constant in N m rad^-1.",
      },
      {
        text: "How is a moving coil galvanometer converted into (i) an ammeter and (ii) a voltmeter?",
        options: [
          "(i) Large resistance in series; (ii) Small shunt resistance in parallel",
          "(i) Very small shunt resistance r_s in parallel; (ii) Large resistance R in series",
          "(i) Capacitor in series; (ii) Inductor in parallel",
          "No modification is needed for either",
        ],
        correct: "B",
        topic: "Ammeter & Voltmeter Conversion",
        explanation:
          "An ammeter needs very low resistance (small shunt r_s in parallel); a voltmeter needs very high resistance (large R in series) (Figs. 4.21, 4.22).",
      },
      {
        text: "If we double the number of turns N of a galvanometer coil (N -> 2N), what happens to its current sensitivity (φ/I) and voltage sensitivity (φ/V) respectively?",
        options: [
          "Both double",
          "Current sensitivity doubles, while voltage sensitivity remains unchanged (since coil resistance R also doubles)",
          "Current sensitivity stays unchanged; voltage sensitivity doubles",
          "Both halve",
        ],
        correct: "B",
        topic: "Moving Coil Galvanometer (MCG)",
        explanation:
          "φ/I = NAB/k doubles when N -> 2N; however R_G also doubles, so φ/V = (NAB/k)(1/R) remains unchanged (NCERT Section 4.10).",
      },
      {
        text: "In a circuit with a 3.00 V battery and a 3.00 Ω resistor, what current is measured if an ammeter is actually a galvanometer of R_G = 60.0 Ω shunted with r_s = 0.02 Ω?",
        options: [
          "0.048 A",
          "0.99 A (very close to the ideal 1.00 A)",
          "0.50 A",
          "1.50 A",
        ],
        correct: "B",
        topic: "Ammeter & Voltmeter Conversion",
        explanation:
          "Equivalent resistance of shunted galvanometer ≈ 0.02 Ω. Total R = 3.02 Ω => I = 3.00 / 3.02 ≈ 0.99 A (NCERT Example 4.12).",
      },
      {
        text: "Two moving coil meters M_1 and M_2 have: R_1 = 10 Ω, N_1 = 30, A_1 = 3.6×10^-3 m^2, B_1 = 0.25 T; and R_2 = 14 Ω, N_2 = 42, A_2 = 1.8×10^-3 m^2, B_2 = 0.50 T (identical k). What is the ratio of current sensitivity of M_2 to M_1?",
        options: [
          "1.0",
          "1.4",
          "0.7",
          "2.0",
        ],
        correct: "B",
        topic: "Moving Coil Galvanometer (MCG)",
        explanation:
          "(N_2 A_2 B_2) / (N_1 A_1 B_1) = (42 × 1.8 × 0.50) / (30 × 3.6 × 0.25) = 37.8 / 27 = 1.4 (NCERT Exercise 4.10a).",
      },
      {
        text: "In the previous question, what is the ratio of voltage sensitivity of M_2 to M_1?",
        options: [
          "1.4",
          "1.0",
          "0.7",
          "1.96",
        ],
        correct: "B",
        topic: "Moving Coil Galvanometer (MCG)",
        explanation:
          "Voltage sensitivity ratio = (Current sensitivity ratio) × (R_1 / R_2) = 1.4 × (10 / 14) = 1.0 (NCERT Exercise 4.10b).",
      },
      {
        text: "Why can a moving coil galvanometer NOT be used directly as an ammeter without modification?",
        options: [
          "Because it gives full-scale deflection for μA currents and has a large resistance that would alter the circuit current when connected in series",
          "Because it only detects voltage",
          "Because its resistance is zero",
          "Because it has no pointer",
        ],
        correct: "A",
        topic: "Ammeter & Voltmeter Conversion",
        explanation:
          "MCG is too sensitive (μA full-scale) and its large coil resistance in series disturbs the current being measured.",
      },
      {
        text: "A 100-turn circular coil of radius 10 cm carries 3.2 A. What is its magnetic moment m?",
        options: [
          "1.0 A m^2",
          "10 A m^2",
          "3.2 A m^2",
          "32 A m^2",
        ],
        correct: "B",
        topic: "Circular Loop as Magnetic Dipole",
        explanation:
          "m = N I π r^2 = 100 × 3.2 × 3.14 × (0.1)^2 ≈ 10 A m^2 (NCERT Example 4.10b).",
      },
      {
        text: "In the previous question, the coil (moment of inertia I = 0.1 kg m^2) is placed in a 2 T field with its axis initially along B (θ = 0°) and rotates by 90°. What is the angular speed ω_f acquired at θ = 90°?",
        options: [
          "10 s^-1",
          "20 s^-1",
          "40 s^-1",
          "2 s^-1",
        ],
        correct: "B",
        topic: "Torque on a Current Loop",
        explanation:
          "ω_f = sqrt(2 m B / I_moment) = sqrt(2 × 10 × 2 / 0.1) = sqrt(400) = 20 s^-1 (NCERT Example 4.10d).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c4-ch",
      slug: "class-12-physics-ch4-moving-charges-magnetism-complete-test",
      title: "Chapter 4 Complete Test: Moving Charges and Magnetism",
      difficulty: "Intermediate",
      durationMinutes: 40,
      description:
        "Comprehensive 25-question chapter test covering Lorentz force, motion in magnetic fields, Biot-Savart law, circular loop, Ampere's circuital law, solenoid, parallel wires, torque on current loop, and MCG (NCERT Class 12 Physics Ch 4).",
      topics: [
        "Lorentz Force & Particle Motion",
        "Biot-Savart Law & Circular Loop",
        "Ampere's Law, Solenoid & Parallel Wires",
        "Torque on Loop & Galvanometer",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 4", "Chapter Test", "Magnetism"],
    },
    [
      {
        text: "Under what condition does a moving charge q experience ZERO magnetic force in a non-zero magnetic field B?",
        options: [
          "When v is perpendicular to B",
          "When v is parallel or antiparallel to B (θ = 0° or 180°)",
          "When q is positive",
          "When v is at 45° to B",
        ],
        correct: "B",
        topic: "Lorentz Force & Particle Motion",
        explanation:
          "F = qvB sinθ vanishes when sinθ = 0 (v parallel or antiparallel to B) or when v = 0.",
      },
      {
        text: "A 1 SI unit (1 tesla) magnetic field is defined as the field in which a unit charge (1 C) moving perpendicular to B at 1 m/s experiences a force of:",
        options: [
          "10^-7 N",
          "1 N",
          "9 × 10^9 N",
          "1.6 × 10^-19 N",
        ],
        correct: "B",
        topic: "Lorentz Force & Particle Motion",
        explanation:
          "From F = qvB sin 90°, B = 1 T when F = 1 N for q = 1 C and v = 1 m/s.",
      },
      {
        text: "An electron is shot normally into a uniform magnetic field of 6.5 × 10^-4 T at 4.8 × 10^6 m/s. What is the radius of its circular orbit? (e = 1.6 × 10^-19 C, m_e = 9.1 × 10^-31 kg)",
        options: [
          "4.2 cm",
          "42 cm",
          "21 cm",
          "8.4 cm",
        ],
        correct: "A",
        topic: "Lorentz Force & Particle Motion",
        explanation:
          "r = mv/(eB) = (9.1×10^-31 × 4.8×10^6) / (1.6×10^-19 × 6.5×10^-4) = 0.042 m = 4.2 cm (NCERT Exercise 4.11).",
      },
      {
        text: "In a helical path of a charged particle in a uniform magnetic field B, what is 'pitch'?",
        options: [
          "The radius of the circular component",
          "The distance moved along the magnetic field in one complete rotation: p = v_|| T = 2π m v_|| / (qB)",
          "The angle between v and B",
          "The kinetic energy of the particle",
        ],
        correct: "B",
        topic: "Lorentz Force & Particle Motion",
        explanation:
          "Pitch p is the axial distance covered along B during one revolution T (Eq. 4.6b).",
      },
      {
        text: "How does Biot-Savart law differ from Coulomb's law?",
        options: [
          "Coulomb's law is inverse-square, Biot-Savart is inverse-cube",
          "Coulomb's law has a scalar source (q) and field along r; Biot-Savart has a vector source (I dl), field perpendicular to the plane of dl and r, and an angle dependence sinθ",
          "Superposition applies only to Coulomb's law",
          "Coulomb's law is short range",
        ],
        correct: "B",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "Both are long-range (1/r^2) and obey superposition, but Biot-Savart has a vector source I dl, cross-product direction, and sinθ dependence (NCERT Section 4.4).",
      },
      {
        text: "What is the exact SI value of μ_0 / (4π)?",
        options: [
          "9 × 10^9 T m/A",
          "10^-7 T m/A",
          "4π × 10^-7 T m/A",
          "8.854 × 10^-12 T m/A",
        ],
        correct: "B",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "μ_0 = 4π × 10^-7 T m/A, so μ_0 / (4π) = 10^-7 T m/A.",
      },
      {
        text: "What is the magnetic field at the centre of a circular coil of 100 turns, radius 8.0 cm, carrying a current of 0.40 A?",
        options: [
          "3.14 × 10^-4 T",
          "6.28 × 10^-4 T",
          "1.57 × 10^-4 T",
          "3.14 × 10^-5 T",
        ],
        correct: "A",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "B = μ_0 N I / (2R) = (4π × 10^-7 × 100 × 0.40) / (2 × 0.08) = π × 10^-4 = 3.14 × 10^-4 T (NCERT Exercise 4.1).",
      },
      {
        text: "On the axis of a circular current loop of radius R at distance x from its centre, the magnetic field is:",
        options: [
          "μ_0 I R^2 / [2 (x^2 + R^2)^(3/2)]",
          "μ_0 I / (2R)",
          "μ_0 I / (2π x)",
          "μ_0 I R / [2 (x^2 + R^2)]",
        ],
        correct: "A",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "B_x = μ_0 I R^2 / [2(x^2 + R^2)^(3/2)] (Eq. 4.11), which reduces to μ_0 I / (2R) at x = 0.",
      },
      {
        text: "A long straight wire in a horizontal plane carries 50 A from north to south. What is the magnitude and direction of B at a point 2.5 m east of the wire?",
        options: [
          "4 × 10^-6 T vertically upwards",
          "4 × 10^-6 T vertically downwards",
          "2 × 10^-6 T towards north",
          "4 × 10^-5 T vertically upwards",
        ],
        correct: "A",
        topic: "Ampere's Law, Solenoid & Parallel Wires",
        explanation:
          "B = (2×10^-7 × 50) / 2.5 = 4 × 10^-6 T. By right-hand thumb rule (thumb South, point East of wire), fingers curl vertically upwards (NCERT Exercise 4.3).",
      },
      {
        text: "According to Ampere's circuital law, the line integral ∮ B · dl around any closed loop C equals:",
        options: [
          "μ_0 / I",
          "μ_0 I_enclosed",
          "Zero always",
          "ε_0 I_enclosed",
        ],
        correct: "B",
        topic: "Ampere's Law, Solenoid & Parallel Wires",
        explanation:
          "∮ B · dl = μ_0 I, where I is the total steady current passing through the surface bounded by C (Eq. 4.13a).",
      },
      {
        text: "What is the magnetic field inside an ideal very long solenoid carrying current I with n turns per unit length (and outside the solenoid)?",
        options: [
          "Inside: 0; Outside: μ_0 n I",
          "Inside: μ_0 n I (uniform along axis); Outside: approaches zero",
          "Inside: μ_0 I / (2πr); Outside: μ_0 n I",
          "Inside: μ_0 n I / 2; Outside: μ_0 n I / 2",
        ],
        correct: "B",
        topic: "Ampere's Law, Solenoid & Parallel Wires",
        explanation:
          "Inside a long solenoid, B = μ_0 n I uniformly along the axis, while outside it approaches zero (Eq. 4.16).",
      },
      {
        text: "In an Ampere's circuital law derivation for a long solenoid using a rectangular Amperian loop abcd (ab inside parallel to axis, cd outside, bc & ad perpendicular), why do bc and ad contribute zero to ∮ B · dl?",
        options: [
          "Because their length is zero",
          "Because B is perpendicular to dl along transverse sections bc and ad (cos 90° = 0)",
          "Because current is zero",
          "Because they are outside the universe",
        ],
        correct: "B",
        topic: "Ampere's Law, Solenoid & Parallel Wires",
        explanation:
          "Along transverse arms bc and ad, the field inside is parallel to the axis and hence perpendicular to dl, making B · dl = 0.",
      },
      {
        text: "For two parallel conductors carrying steady currents I_a and I_b separated by distance d, the force per unit length on each is:",
        options: [
          "μ_0 I_a I_b / (2π d)",
          "μ_0 I_a I_b / (4π d^2)",
          "μ_0 I_a I_b d / (2π)",
          "Zero",
        ],
        correct: "A",
        topic: "Ampere's Law, Solenoid & Parallel Wires",
        explanation:
          "f_ba = μ_0 I_a I_b / (2π d) (Eq. 4.19), consistent with Newton's third law F_ba = -F_ab.",
      },
      {
        text: "A very long straight conductor carries 1 A on a horizontal table in Earth's horizontal magnetic field of 3.0 × 10^-5 T (south to north). What is the force per unit length when current flows from south to north?",
        options: [
          "3 × 10^-5 N/m",
          "0 N/m",
          "2 × 10^-7 N/m",
          "1.5 × 10^-5 N/m",
        ],
        correct: "B",
        topic: "Ampere's Law, Solenoid & Parallel Wires",
        explanation:
          "Current (south to north) is parallel to B (south to north), so θ = 0° and f = I B sin 0° = 0 (NCERT Example 4.9b).",
      },
      {
        text: "When is the equilibrium of a current loop of magnetic moment m in a uniform magnetic field B STABLE vs UNSTABLE?",
        options: [
          "Stable when m is perpendicular to B; Unstable when parallel",
          "Stable when m is parallel to B (θ = 0°); Unstable when m is antiparallel to B (θ = 180°)",
          "Stable when antiparallel; Unstable when parallel",
          "Never in equilibrium",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "When m || B, small rotation creates a restoring torque back to θ = 0° (stable); when antiparallel, small rotation increases deviation (unstable).",
      },
      {
        text: "A circular coil of 30 turns, radius 8.0 cm, carrying 6.0 A is in a uniform 1.0 T field making 60° with the normal to the coil. What counter torque prevents it from turning? (Take π ≈ 3.14)",
        options: [
          "1.56 N m",
          "3.13 N m",
          "6.26 N m",
          "0.78 N m",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "τ = N I (π r^2) B sin 60° = 30 × 6.0 × 3.1416 × (0.08)^2 × 1.0 × 0.866 ≈ 3.13 N m (NCERT Exercise 4.13a).",
      },
      {
        text: "What is the current sensitivity of a moving coil galvanometer?",
        options: [
          "φ / V = NAB / (kR)",
          "φ / I = NAB / k (deflection per unit current)",
          "I / φ = k / (NAB)",
          "kφ = NIAB",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "Current sensitivity is defined as deflection per unit current: φ/I = NAB/k (Eq. 4.27).",
      },
      {
        text: "When a galvanometer is used as a current detector in a Wheatstone bridge, where is the neutral (zero-current) position of its pointer?",
        options: [
          "At the extreme left end",
          "In the middle of the scale (so it can deflect left or right depending on current direction)",
          "At the extreme right end",
          "Outside the scale",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "As a null detector (e.g., Wheatstone bridge), zero is in the middle of the scale so deflection left or right indicates current direction.",
      },
      {
        text: "Why does converting a galvanometer into an ammeter require R_G >> r_s?",
        options: [
          "So that almost all current passes through the shunt r_s and the equivalent resistance R_G r_s / (R_G + r_s) ≈ r_s is tiny, minimally disturbing the circuit",
          "So that the ammeter has infinite resistance",
          "So that the ammeter can be connected in parallel",
          "So that voltage sensitivity becomes infinite",
        ],
        correct: "A",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "A tiny parallel shunt r_s ensures low overall ammeter resistance and protects the sensitive galvanometer coil.",
      },
      {
        text: "To convert a galvanometer into a voltmeter, we connect a:",
        options: [
          "Small resistance in parallel",
          "Large resistance in series",
          "Small resistance in series",
          "Large resistance in parallel",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "A voltmeter is connected in parallel and must draw negligible current, so a large resistance R is connected in series with the galvanometer.",
      },
      {
        text: "Even though elementary particles like electrons and protons have no circulating macroscopic currents, they still possess:",
        options: [
          "Zero magnetic moment",
          "An intrinsic magnetic moment",
          "Magnetic monopoles",
          "Infinite mass",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "NCERT Section 4.9.2 notes that elementary particles such as electrons and protons carry an intrinsic magnetic moment not accounted for by circulating currents.",
      },
      {
        text: "A 100-turn circular coil of radius 10 cm carries 3.2 A. What is the magnetic field at its centre? (Use π × 3.2 ≈ 10)",
        options: [
          "2 × 10^-3 T",
          "2 × 10^-4 T",
          "4 × 10^-3 T",
          "1 × 10^-3 T",
        ],
        correct: "A",
        topic: "Biot-Savart Law & Circular Loop",
        explanation:
          "B = μ_0 N I / (2R) = (4π × 10^-7 × 100 × 3.2) / (2 × 0.1) = (4 × 10^-5 × 10) / 0.2 = 2 × 10^-3 T (NCERT Example 4.10a).",
      },
      {
        text: "Can a uniform magnetic field be set up such that a current-carrying circular loop lying on a smooth horizontal plane turns around itself (around the vertical axis)?",
        options: [
          "Yes, if B is vertical",
          "No, because A is vertical and τ = I A × B always lies in the horizontal plane of the loop, never vertical",
          "Yes, if B is horizontal",
          "Yes, if current is alternating",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "Since A is vertical, A × B is always perpendicular to A (i.e., horizontal), so torque can never be along the vertical axis (NCERT Example 4.11a).",
      },
      {
        text: "What is the SI unit of torsion constant k of a galvanometer spring?",
        options: [
          "N m^-1",
          "N m rad^-1",
          "T m A^-1",
          "A m^2",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "From τ = kφ, k = τ/φ has unit N m rad^-1 and dimensions [M L^2 T^-2].",
      },
      {
        text: "In an ideal ammeter, the internal resistance is:",
        options: [
          "Infinite",
          "Zero",
          "60 Ω",
          "1000 Ω",
        ],
        correct: "B",
        topic: "Torque on Loop & Galvanometer",
        explanation:
          "An ideal ammeter has zero resistance so it introduces zero voltage drop when placed in series.",
      },
    ]
  ),
];
