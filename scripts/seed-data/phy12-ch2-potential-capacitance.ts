import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_CH2_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-c2-t1",
      slug: "class-12-physics-ch2-potential-equipotential-surfaces",
      title: "Potential & Capacitance: Electric Potential & Equipotential Surfaces",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering electrostatic potential, potential due to a point charge, electric dipole & system of charges, equipotential surfaces, and E = -dV/dl (NCERT Class 12 Physics Ch 2).",
      topics: [
        "Electrostatic Potential & Work Done",
        "Potential Due to Point Charge & System",
        "Potential Due to an Electric Dipole",
        "Equipotential Surfaces & E-V Relation",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 2", "Electrostatic Potential", "Equipotential"],
    },
    [
      {
        text: "Why is the electrostatic potential difference between two points physically significant, whereas the absolute potential at a single point is arbitrary up to an additive constant?",
        options: [
          "Because electric force is non-conservative",
          "Because work done by an external force depends only on the difference U_P - U_R, so adding a constant leaves differences unchanged (we usually set V = 0 at infinity)",
          "Because potential is a vector quantity",
          "Because charge is not conserved",
        ],
        correct: "B",
        topic: "Electrostatic Potential & Work Done",
        explanation:
          "Only potential energy differences correspond to measurable work; choosing V = 0 at infinity fixes the additive constant.",
      },
      {
        text: "What is the electrostatic potential at a point P located 9 cm away from a point charge of 4 × 10^-7 C (with V = 0 at infinity)?",
        options: [
          "4 × 10^3 V",
          "4 × 10^4 V",
          "3.6 × 10^4 V",
          "8 × 10^4 V",
        ],
        correct: "B",
        topic: "Potential Due to Point Charge & System",
        explanation:
          "V = kQ/r = (9×10^9 × 4×10^-7) / 0.09 = 4 × 10^4 V (NCERT Example 2.1).",
      },
      {
        text: "How much work is done in bringing a charge of 2 × 10^-9 C from infinity to a point where the electrostatic potential is 4 × 10^4 V?",
        options: [
          "8 × 10^-5 J, independent of the path",
          "8 × 10^-5 J, only along a straight radial path",
          "2 × 10^-5 J",
          "4 × 10^-5 J",
        ],
        correct: "A",
        topic: "Electrostatic Potential & Work Done",
        explanation:
          "W = qV = 2×10^-9 × 4×10^4 = 8 × 10^-5 J; electrostatic forces are conservative so work is path-independent.",
      },
      {
        text: "Two charges 3 × 10^-8 C and -2 × 10^-8 C are located 15 cm apart. At what distance(s) from the positive charge on the side of the negative charge is the electric potential zero?",
        options: [
          "9 cm only",
          "9 cm and 45 cm",
          "6 cm and 30 cm",
          "15 cm only",
        ],
        correct: "B",
        topic: "Potential Due to Point Charge & System",
        explanation:
          "Between charges: 3/x - 2/(15-x) = 0 => x = 9 cm. Beyond negative charge: 3/x - 2/(x-15) = 0 => x = 45 cm (NCERT Example 2.2).",
      },
      {
        text: "A regular hexagon of side 10 cm has a charge of 5 μC at each of its six vertices. What is the potential at the centre of the hexagon?",
        options: [
          "4.5 × 10^5 V",
          "2.7 × 10^6 V",
          "0 V",
          "9.0 × 10^5 V",
        ],
        correct: "B",
        topic: "Potential Due to Point Charge & System",
        explanation:
          "Each vertex is at distance r = 10 cm = 0.10 m from the centre. V = 6 × (9×10^9 × 5×10^-6) / 0.10 = 2.7 × 10^6 V (NCERT Exercise 2.2).",
      },
      {
        text: "What is the electrostatic potential at any point on the equatorial plane (θ = π/2) of an electric dipole?",
        options: [
          "p / (4πε_0 r^2)",
          "-p / (4πε_0 r^2)",
          "Zero",
          "2p / (4πε_0 r^2)",
        ],
        correct: "C",
        topic: "Potential Due to an Electric Dipole",
        explanation:
          "V = (p cosθ) / (4πε_0 r^2); at θ = 90°, cos 90° = 0, so V = 0 everywhere on the equatorial plane.",
      },
      {
        text: "At large distances (r >> a), how does the electric potential of an electric dipole fall off with distance r?",
        options: [
          "1/r",
          "1/r^2",
          "1/r^3",
          "Independent of r",
        ],
        correct: "B",
        topic: "Potential Due to an Electric Dipole",
        explanation:
          "Unlike a single point charge (V ∝ 1/r), a dipole's potential falls off as 1/r^2.",
      },
      {
        text: "For a uniformly charged thin spherical shell of radius R and total charge q, what is the electrostatic potential at a point inside the shell (r < R)?",
        options: [
          "Zero",
          "Constant and equal to q / (4πε_0 R)",
          "q / (4πε_0 r)",
          "q r / (4πε_0 R^2)",
        ],
        correct: "B",
        topic: "Potential Due to Point Charge & System",
        explanation:
          "Since E = 0 inside the shell, no work is done moving a charge inside, so V is constant everywhere inside and equals its surface value q/(4πε_0 R).",
      },
      {
        text: "What is the shape of equipotential surfaces for (i) a single point charge and (ii) a uniform electric field along the x-axis?",
        options: [
          "(i) Parallel planes; (ii) Concentric spheres",
          "(i) Concentric spherical surfaces centred at the charge; (ii) Planes parallel to the y-z plane",
          "(i) Concentric cylinders; (ii) Spheres",
          "(i) Cones; (ii) Ellipsoids",
        ],
        correct: "B",
        topic: "Equipotential Surfaces & E-V Relation",
        explanation:
          "V = kq/r is constant on concentric spheres for a point charge; for uniform E along x, equipotentials are planes normal to x (yz-planes).",
      },
      {
        text: "Why must the electric field at every point be perpendicular (normal) to the equipotential surface passing through that point?",
        options: [
          "Because charges cannot exist on equipotential surfaces",
          "If E had a tangential component along the surface, work would be needed to move a test charge along it, contradicting V = constant",
          "Because potential is always zero on equipotential surfaces",
          "Because electric field lines form closed loops",
        ],
        correct: "B",
        topic: "Equipotential Surfaces & E-V Relation",
        explanation:
          "Since ΔV = 0 along an equipotential surface, zero work is done moving a charge on it, so E cannot have any component along the surface.",
      },
      {
        text: "Two charges +2 μC and -2 μC are placed at points A and B, 6 cm apart. Which surface is an equipotential surface of this system with V = 0?",
        options: [
          "A sphere around A of radius 3 cm",
          "The plane normal to AB passing through its midpoint (equatorial plane)",
          "A plane passing through A",
          "No equipotential surface exists",
        ],
        correct: "B",
        topic: "Equipotential Surfaces & E-V Relation",
        explanation:
          "Every point on the perpendicular bisector plane of AB is equidistant from +2 μC and -2 μC, so V = 0 everywhere on it (NCERT Exercise 2.3).",
      },
      {
        text: "Which statement correctly expresses the relation between electric field E and electrostatic potential V?",
        options: [
          "E is in the direction in which potential increases steepest",
          "E is in the direction in which potential decreases steepest, and |E| = |δV / δl| normal to the equipotential surface",
          "E = V × d",
          "E is always tangential to equipotential surfaces",
        ],
        correct: "B",
        topic: "Equipotential Surfaces & E-V Relation",
        explanation:
          "From E = -δV/δl, E points along the steepest decrease of V and its magnitude is the rate of change of V per unit normal displacement.",
      },
      {
        text: "In moving a small negative charge from a point B (closer to a negative source charge) to a point A (even closer to the negative source charge), what is the sign of work done by an external agency and what happens to its kinetic energy?",
        options: [
          "Work by external agency is negative; kinetic energy increases",
          "Work by external agency is positive; kinetic energy decreases due to repulsion",
          "Work is zero; kinetic energy is constant",
          "Work is negative; kinetic energy is zero",
        ],
        correct: "B",
        topic: "Electrostatic Potential & Work Done",
        explanation:
          "Moving a negative charge towards a negative source charge is against repulsion, so external agency does positive work and KE decreases (NCERT Example 2.3).",
      },
      {
        text: "Which of the following statements is true across the surface of a uniformly charged spherical shell?",
        options: [
          "Both electric field and electric potential are continuous",
          "Electric field is discontinuous (0 inside, σ/ε_0 outside), whereas electric potential is continuous (= q/4πε_0 R at the surface)",
          "Electric potential is discontinuous, whereas electric field is continuous",
          "Both are zero at the surface",
        ],
        correct: "B",
        topic: "Potential Due to Point Charge & System",
        explanation:
          "From Points to Ponder (NCERT Ch 2): E jumps from 0 to σ/ε_0 across the shell, while V is continuous at q/(4πε_0 R).",
      },
      {
        text: "What is 1 electron volt (1 eV) in joules?",
        options: [
          "1.6 × 10^-16 J",
          "1.6 × 10^-19 J",
          "9 × 10^9 J",
          "8.85 × 10^-12 J",
        ],
        correct: "B",
        topic: "Electrostatic Potential & Work Done",
        explanation:
          "1 eV is the energy gained by an electron (e = 1.6 × 10^-19 C) accelerated through 1 V, equal to 1.6 × 10^-19 J.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c2-t2",
      slug: "class-12-physics-ch2-potential-energy-conductors-dielectrics",
      title: "Potential & Capacitance: Potential Energy, Conductors & Dielectrics",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering electrostatic potential energy of charge systems and dipoles, electrostatics of conductors, electrostatic shielding, and dielectrics & polarisation.",
      topics: [
        "Potential Energy of Charge Systems",
        "Dipole Potential Energy",
        "Electrostatics of Conductors & Shielding",
        "Dielectrics & Polarisation",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 2", "Conductors", "Dielectrics"],
    },
    [
      {
        text: "Two charges 7 μC and -2 μC are placed at (-9 cm, 0, 0) and (9 cm, 0, 0) respectively with no external field. What is the electrostatic potential energy of the system?",
        options: [
          "+0.7 J",
          "-0.7 J",
          "-1.4 J",
          "+1.4 J",
        ],
        correct: "B",
        topic: "Potential Energy of Charge Systems",
        explanation:
          "Distance r = 18 cm = 0.18 m. U = k q_1 q_2 / r = (9×10^9 × 7×10^-6 × -2×10^-6) / 0.18 = -0.7 J (NCERT Example 2.5).",
      },
      {
        text: "How much work is required to separate the two charges (7 μC and -2 μC at 18 cm apart) infinitely far away from each other?",
        options: [
          "-0.7 J",
          "+0.7 J",
          "0 J",
          "+1.4 J",
        ],
        correct: "B",
        topic: "Potential Energy of Charge Systems",
        explanation:
          "W = U_final - U_initial = 0 - (-0.7 J) = +0.7 J.",
      },
      {
        text: "Four charges +q, -q, +q, and -q are placed at the four corners A, B, C, and D of a square of side d. What is the extra work needed to bring a charge q_0 to the centre E of the square?",
        options: [
          "q_0 q / (πε_0 d)",
          "-q_0 q / (4πε_0 d)",
          "Zero",
          "4 q_0 q / (4πε_0 d)",
        ],
        correct: "C",
        topic: "Potential Energy of Charge Systems",
        explanation:
          "At the centre E, potential due to +q at A and C cancels the potential due to -q at B and D, so V_E = 0 and W = q_0 V_E = 0 (NCERT Example 2.4b).",
      },
      {
        text: "What is the potential energy U(θ) of an electric dipole of moment p in a uniform electric field E (taking zero of potential energy at θ = 90°)?",
        options: [
          "+p · E",
          "-p · E = -pE cosθ",
          "pE sinθ",
          "-pE sinθ",
        ],
        correct: "B",
        topic: "Dipole Potential Energy",
        explanation:
          "U(θ) = -pE cosθ = -p · E, which is minimum (-pE) at θ = 0° (stable) and maximum (+pE) at θ = 180° (unstable).",
      },
      {
        text: "A mole of a polar substance (10^-29 C m per molecule, 6 × 10^23 molecules) is 100% polarised in a field of 10^6 V/m. If the field direction is suddenly changed by 60°, how much heat is released in aligning the dipoles?",
        options: [
          "6 J",
          "3 J",
          "1.5 J",
          "0 J",
        ],
        correct: "B",
        topic: "Dipole Potential Energy",
        explanation:
          "Total p = 6×10^-6 C m. U_i = -pE cos 0° = -6 J, U_f = -pE cos 60° = -3 J. Loss in PE = 3 J, released as heat (NCERT Example 2.6).",
      },
      {
        text: "Which of the following is ALWAYS true for a conductor in an electrostatic (static) situation?",
        options: [
          "Electric field inside is non-zero and uniform",
          "Electrostatic field is zero everywhere inside, excess charge resides only on the outer surface, and potential is constant throughout its volume and surface",
          "Electric field at the surface is tangential to the surface",
          "Electrostatic shielding shields the outside from charges placed inside a cavity",
        ],
        correct: "B",
        topic: "Electrostatics of Conductors & Shielding",
        explanation:
          "In static equilibrium, E = 0 inside a conductor, excess charge stays on the outer surface, V is constant, and E just outside is normal (σ/ε_0 n̂).",
      },
      {
        text: "What is the magnitude and direction of the electric field just outside the surface of a charged conductor of surface charge density σ?",
        options: [
          "σ / (2ε_0) tangential to the surface",
          "σ / ε_0 normal to the surface (outward for σ > 0, inward for σ < 0)",
          "Zero",
          "2σ / ε_0 normal to the surface",
        ],
        correct: "B",
        topic: "Electrostatics of Conductors & Shielding",
        explanation:
          "Applying Gauss's law to a small pillbox straddling the conductor surface gives E = (σ/ε_0) n̂.",
      },
      {
        text: "Which statement about electrostatic shielding is correct?",
        options: [
          "A cavity inside a conductor is shielded from outside electrical influences (E = 0 inside), and putting charges inside the cavity also shields the exterior",
          "A cavity inside a conductor is shielded from outside electrical influences (E = 0 inside when cavity has no charges), though shielding does not work the other way round if charges are placed inside",
          "Only spherical cavities are shielded",
          "Shielding requires connecting the cavity to a battery",
        ],
        correct: "B",
        topic: "Electrostatics of Conductors & Shielding",
        explanation:
          "Points to Ponder (NCERT Ch 2): Any charge-free cavity is shielded from outside fields, but charges placed inside the cavity induce charges on the outer surface so exterior is not shielded.",
      },
      {
        text: "Why are special rubber tyres of aircraft made slightly conducting, and why do vehicles carrying inflammable materials have metallic ropes touching the ground?",
        options: [
          "To increase friction with the road",
          "To conduct away static electricity accumulated by friction to the ground, preventing dangerous sparks and fire",
          "To store electrostatic energy like a capacitor",
          "To increase dielectric breakdown",
        ],
        correct: "B",
        topic: "Electrostatics of Conductors & Shielding",
        explanation:
          "Slightly conducting tyres and earthing chains safely discharge static electricity built up by friction (NCERT Example 2.7).",
      },
      {
        text: "Why does a bird perching on a bare high-power line suffer no harm, whereas a man standing on the ground touching the same line gets a fatal shock?",
        options: [
          "Birds are made of insulating feathers only",
          "Current passes only when there is a potential difference; the bird's feet are at virtually the same potential, whereas between the line and the grounded man there is a huge potential difference",
          "High-power lines carry zero current",
          "Air around the bird conducts all current away",
        ],
        correct: "B",
        topic: "Electrostatics of Conductors & Shielding",
        explanation:
          "No potential difference exists across the bird's body, so no current flows through it; touching the ground creates a large potential difference across the man.",
      },
      {
        text: "How does a dielectric behave differently from a conductor when placed in an external electric field E_0?",
        options: [
          "Both cancel the internal electric field completely to zero",
          "In a conductor free charges cancel E_0 completely (E_net = 0); in a dielectric bound surface charges only reduce E_0 (E_net ≠ 0)",
          "A dielectric increases the electric field inside it",
          "A dielectric has free electrons that flow to the surface",
        ],
        correct: "B",
        topic: "Dielectrics & Polarisation",
        explanation:
          "In a dielectric, free movement of charges is not possible; induced bound surface charges ±σ_p oppose and reduce E_0 without cancelling it completely.",
      },
      {
        text: "Which pair correctly distinguishes polar and non-polar molecules?",
        options: [
          "Polar: O_2, H_2; Non-polar: H_2O, HCl",
          "Non-polar: O_2, H_2 (no permanent dipole); Polar: H_2O, HCl (permanent dipole)",
          "Both O_2 and H_2O are polar",
          "Both HCl and H_2 are non-polar",
        ],
        correct: "B",
        topic: "Dielectrics & Polarisation",
        explanation:
          "Symmetric molecules like O_2 and H_2 have coinciding charge centres (non-polar), while HCl and H_2O have separated charge centres (polar).",
      },
      {
        text: "For a linear isotropic dielectric, polarisation P (dipole moment per unit volume) is given by:",
        options: [
          "P = ε_0 E / χ_e",
          "P = ε_0 χ_e E",
          "P = χ_e / E",
          "P = E / ε_0",
        ],
        correct: "B",
        topic: "Dielectrics & Polarisation",
        explanation:
          "For linear isotropic dielectrics, P = ε_0 χ_e E, where χ_e is the electric susceptibility (Eq. 2.37).",
      },
      {
        text: "What are the SI unit and dimensions of polarisation P?",
        options: [
          "C m; [L T A]",
          "C m^-2; [L^-2 A T]",
          "Dimensionless",
          "N C^-1; [M L T^-3 A^-1]",
        ],
        correct: "B",
        topic: "Dielectrics & Polarisation",
        explanation:
          "Polarisation is dipole moment per unit volume: (C m) / m^3 = C m^-2, with dimensions [L^-2 A T].",
      },
      {
        text: "In a uniformly polarised dielectric slab in an external field, why is there a net charge density only on the surfaces normal to the field and zero volume charge density inside?",
        options: [
          "Because dipoles exist only on the surface",
          "Inside any volume element, the positive end of one dipole sits next to the negative end of the adjacent dipole and neutralises it, leaving unneutralised bound charges only at the surfaces",
          "Because free electrons move to the centre",
          "Because χ_e = 0 inside",
        ],
        correct: "B",
        topic: "Dielectrics & Polarisation",
        explanation:
          "Adjacent opposite poles cancel inside the bulk, leaving surface charge densities +σ_p and -σ_p on the two faces normal to E.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c2-t3",
      slug: "class-12-physics-ch2-capacitors-dielectric-energy",
      title: "Potential & Capacitance: Capacitors, Combinations & Stored Energy",
      difficulty: "Intermediate",
      durationMinutes: 25,
      description:
        "Topic-wise test covering capacitance, parallel plate capacitor, dielectric constant, series & parallel combinations, energy stored, energy density, and charge sharing (NCERT Class 12 Physics Ch 2).",
      topics: [
        "Capacitance & Parallel Plate Capacitor",
        "Effect of Dielectric on Capacitance",
        "Combination of Capacitors",
        "Energy Stored & Charge Sharing",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 2", "Capacitors", "Capacitance"],
    },
    [
      {
        text: "What does the capacitance C = Q/V of a parallel plate capacitor depend on?",
        options: [
          "Directly on Q and inversely on V",
          "Only on the geometry (plate area A, separation d) and the dielectric medium between the plates",
          "Only on the battery voltage",
          "Only on the thickness of the metal plates",
        ],
        correct: "B",
        topic: "Capacitance & Parallel Plate Capacitor",
        explanation:
          "C = ε_0 K A / d depends purely on geometric configuration and the intervening dielectric, not on Q or V.",
      },
      {
        text: "What is the dielectric strength of air (the maximum electric field air can withstand without breakdown)?",
        options: [
          "3 × 10^4 V/m",
          "3 × 10^6 V/m",
          "8.85 × 10^-12 V/m",
          "9 × 10^9 V/m",
        ],
        correct: "B",
        topic: "Capacitance & Parallel Plate Capacitor",
        explanation:
          "For air, the dielectric strength is about 3 × 10^6 V/m (NCERT Section 2.11).",
      },
      {
        text: "In a parallel plate capacitor with air between plates, each plate has area 6 × 10^-3 m^2 and separation 3 mm. What is its capacitance? (ε_0 = 8.85 × 10^-12 F/m)",
        options: [
          "17.7 pF (~18 pF)",
          "8.85 pF",
          "35.4 pF",
          "1.77 nF",
        ],
        correct: "A",
        topic: "Capacitance & Parallel Plate Capacitor",
        explanation:
          "C = ε_0 A / d = (8.85×10^-12 × 6×10^-3) / (3×10^-3) = 17.7 × 10^-12 F = 17.7 pF (NCERT Exercise 2.8).",
      },
      {
        text: "A parallel plate capacitor with air has capacitance 8 pF. What will be its capacitance if the distance between plates is halved and the space is filled with a dielectric of constant K = 6?",
        options: [
          "24 pF",
          "48 pF",
          "96 pF",
          "12 pF",
        ],
        correct: "C",
        topic: "Effect of Dielectric on Capacitance",
        explanation:
          "C' = K ε_0 A / (d/2) = 2K C_0 = 2 × 6 × 8 pF = 96 pF (NCERT Exercise 2.5).",
      },
      {
        text: "A dielectric slab of constant K and area equal to the plates has thickness (3/4)d, where d is the plate separation. How does the capacitance change when inserted?",
        options: [
          "Increases to K C_0",
          "Increases to [4K / (K + 3)] C_0",
          "Decreases to [(K + 3) / 4K] C_0",
          "Increases to (3/4)K C_0",
        ],
        correct: "B",
        topic: "Effect of Dielectric on Capacitance",
        explanation:
          "V = E_0 (d/4) + (E_0/K)(3d/4) = V_0 (K + 3)/(4K), so C = Q_0/V = [4K / (K + 3)] C_0 (NCERT Example 2.8).",
      },
      {
        text: "Three capacitors each of capacitance 9 pF are connected in series across a 120 V supply. What is the total capacitance and potential difference across each capacitor?",
        options: [
          "27 pF; 40 V",
          "3 pF; 40 V",
          "3 pF; 120 V",
          "9 pF; 40 V",
        ],
        correct: "B",
        topic: "Combination of Capacitors",
        explanation:
          "1/C = 1/9 + 1/9 + 1/9 => C = 3 pF. Since they are identical in series, V across each = 120/3 = 40 V (NCERT Exercise 2.6).",
      },
      {
        text: "Three capacitors of 2 pF, 3 pF, and 4 pF are connected in parallel across a 100 V supply. What is the total capacitance and the charge on the 3 pF capacitor?",
        options: [
          "0.92 pF; 92 pC",
          "9 pF; 300 pC",
          "9 pF; 100 pC",
          "5 pF; 300 pC",
        ],
        correct: "B",
        topic: "Combination of Capacitors",
        explanation:
          "In parallel, C = 2 + 3 + 4 = 9 pF. Charge on 3 pF = CV = 3 pF × 100 V = 300 pC (NCERT Exercise 2.7).",
      },
      {
        text: "A capacitor of capacitance C_0 with air is charged by a 100 V battery. Keeping the battery connected, a mica sheet (K = 6) is inserted to completely fill the gap. What happens to V, C, and Q?",
        options: [
          "V drops to 100/6 V, C becomes 6C_0, Q stays constant",
          "V remains 100 V, C becomes 6C_0, and Q increases 6 times",
          "V, C, and Q all remain unchanged",
          "V becomes 600 V, C stays C_0",
        ],
        correct: "B",
        topic: "Effect of Dielectric on Capacitance",
        explanation:
          "With battery connected, V remains fixed at 100 V; C increases to 6C_0, so Q = CV increases 6 times (NCERT Exercise 2.9a).",
      },
      {
        text: "If in the previous question the 100 V battery is DISCONNECTED before inserting the mica sheet (K = 6), what happens to Q, C, and V?",
        options: [
          "Q increases 6 times, V stays 100 V",
          "Q remains constant, C becomes 6C_0, and V drops to 100/6 V",
          "Q drops to Q/6, V stays 100 V",
          "Both Q and V become zero",
        ],
        correct: "B",
        topic: "Effect of Dielectric on Capacitance",
        explanation:
          "With battery disconnected, charge Q is conserved; C becomes 6C_0, so V = Q/C drops by a factor of 6 (NCERT Exercise 2.9b).",
      },
      {
        text: "A 12 pF capacitor is connected to a 50 V battery. How much electrostatic energy is stored in the capacitor?",
        options: [
          "3.0 × 10^-8 J",
          "1.5 × 10^-8 J",
          "6.0 × 10^-10 J",
          "1.5 × 10^-6 J",
        ],
        correct: "B",
        topic: "Energy Stored & Charge Sharing",
        explanation:
          "U = (1/2) C V^2 = 0.5 × 12×10^-12 × 50^2 = 1.5 × 10^-8 J (NCERT Exercise 2.10).",
      },
      {
        text: "A 900 pF capacitor is charged by a 100 V battery (energy U_1). It is then disconnected and connected to another uncharged 900 pF capacitor. What is the total energy U_2 of the system, and where did the lost energy go?",
        options: [
          "U_2 = U_1; no energy is lost",
          "U_2 = U_1 / 2 = 2.25 × 10^-6 J; half the energy is lost as heat and electromagnetic radiation during transient current flow",
          "U_2 = 2 U_1",
          "U_2 = U_1 / 4",
        ],
        correct: "B",
        topic: "Energy Stored & Charge Sharing",
        explanation:
          "Charge splits equally (Q/2 each), V' = V/2, so total U_2 = 2 × (1/2)(Q/2)(V/2) = (1/4)QV = U_1/2 = 2.25 × 10^-6 J. Lost energy goes as heat and EM radiation (NCERT Example 2.10).",
      },
      {
        text: "A 600 pF capacitor is charged by a 200 V supply, disconnected, and connected to another uncharged 600 pF capacitor. How much electrostatic energy is lost in the process?",
        options: [
          "1.2 × 10^-5 J",
          "6 × 10^-6 J",
          "3 × 10^-6 J",
          "0 J",
        ],
        correct: "B",
        topic: "Energy Stored & Charge Sharing",
        explanation:
          "Initial U = (1/2) × 600×10^-12 × 200^2 = 1.2 × 10^-5 J. Half is lost on sharing with an identical uncharged capacitor => Loss = 6 × 10^-6 J (NCERT Exercise 2.11).",
      },
      {
        text: "What is the energy density (electrostatic energy stored per unit volume) in a region of vacuum with electric field E?",
        options: [
          "(1/2) ε_0 E",
          "(1/2) ε_0 E^2",
          "ε_0 E^2",
          "E^2 / (2ε_0)",
        ],
        correct: "B",
        topic: "Energy Stored & Charge Sharing",
        explanation:
          "u = (1/2) ε_0 E^2 (Eq. 2.73), valid generally for any electric field configuration.",
      },
      {
        text: "Four 10 μF capacitors are connected such that C_1, C_2, C_3 are in series and this combination is in parallel with C_4 across a 500 V supply. What is the equivalent capacitance?",
        options: [
          "40 μF",
          "13.3 μF",
          "2.5 μF",
          "20 μF",
        ],
        correct: "B",
        topic: "Combination of Capacitors",
        explanation:
          "Series of three 10 μF = 10/3 μF. Parallel with 10 μF = 10/3 + 10 = 13.3 μF (NCERT Example 2.9).",
      },
      {
        text: "In a series combination of capacitors C_1 and C_2 connected to a battery, which quantity is the same on every capacitor?",
        options: [
          "Potential difference V",
          "Magnitude of charge Q on each plate",
          "Energy stored (always equal even if C_1 ≠ C_2)",
          "Electric field between plates",
        ],
        correct: "B",
        topic: "Combination of Capacitors",
        explanation:
          "In series, charge conservation and zero field inside connecting wires ensure each capacitor carries the same charge ±Q.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c2-ch",
      slug: "class-12-physics-ch2-electrostatic-potential-capacitance-complete-test",
      title: "Chapter 2 Complete Test: Electrostatic Potential and Capacitance",
      difficulty: "Intermediate",
      durationMinutes: 40,
      description:
        "Comprehensive 25-question chapter test covering electrostatic potential, dipole potential, equipotential surfaces, potential energy, conductors, dielectrics, capacitors, and energy density (NCERT Class 12 Physics Ch 2).",
      topics: [
        "Electrostatic Potential & Equipotentials",
        "Potential Energy & Dipoles",
        "Conductors, Shielding & Dielectrics",
        "Capacitors, Combinations & Energy",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 2", "Chapter Test", "Capacitance"],
    },
    [
      {
        text: "Work done by an electrostatic field in moving a charge q from point R to point P is:",
        options: [
          "Dependent on the path taken",
          "Independent of the path taken and equal to U_R - U_P = q(V_R - V_P)",
          "Always positive",
          "Always zero",
        ],
        correct: "B",
        topic: "Electrostatic Potential & Equipotentials",
        explanation:
          "Electrostatic force is conservative; work done by the field is -ΔU = U_R - U_P, independent of path.",
      },
      {
        text: "Two charges 5 × 10^-8 C and -3 × 10^-8 C are 16 cm apart. At what point between them (measured from the positive charge) is the electric potential zero?",
        options: [
          "8 cm",
          "10 cm",
          "6 cm",
          "12 cm",
        ],
        correct: "B",
        topic: "Electrostatic Potential & Equipotentials",
        explanation:
          "5/x - 3/(16-x) = 0 => 5(16-x) = 3x => 80 = 8x => x = 10 cm (NCERT Exercise 2.1).",
      },
      {
        text: "What is the electrostatic potential on the axis of a short dipole at distance r on the side of the positive charge (+q)?",
        options: [
          "-p / (4πε_0 r^2)",
          "+p / (4πε_0 r^2)",
          "+2p / (4πε_0 r^2)",
          "0",
        ],
        correct: "B",
        topic: "Electrostatic Potential & Equipotentials",
        explanation:
          "V = (p cosθ) / (4πε_0 r^2); at θ = 0°, cos 0° = +1, giving +p / (4πε_0 r^2).",
      },
      {
        text: "Which statement about equipotential surfaces is INCORRECT?",
        options: [
          "No work is required to move a test charge on an equipotential surface",
          "Electric field is always perpendicular to the equipotential surface",
          "Two equipotential surfaces can intersect each other",
          "Electric field points in the direction of steepest decrease of potential",
        ],
        correct: "C",
        topic: "Electrostatic Potential & Equipotentials",
        explanation:
          "Equipotential surfaces cannot intersect because a point of intersection cannot have two different values of potential.",
      },
      {
        text: "A spherical conductor of radius 12 cm has a charge of 1.6 × 10^-7 C uniformly on its surface. What is the electric field (i) inside the sphere and (ii) just outside the sphere?",
        options: [
          "(i) 10^5 N/C; (ii) 0",
          "(i) 0; (ii) 10^5 N/C",
          "(i) 0; (ii) 4.4 × 10^4 N/C",
          "(i) 10^5 N/C; (ii) 10^5 N/C",
        ],
        correct: "B",
        topic: "Conductors, Shielding & Dielectrics",
        explanation:
          "Inside a conductor E = 0. Just outside (r = 0.12 m): E = (9×10^9 × 1.6×10^-7) / (0.12)^2 = 10^5 N/C (NCERT Exercise 2.4).",
      },
      {
        text: "What is the potential energy of a system of two charges q_1 and q_2 at r_1 and r_2 in an external potential V(r)?",
        options: [
          "q_1 V(r_1) + q_2 V(r_2)",
          "q_1 q_2 / (4πε_0 r_12)",
          "q_1 V(r_1) + q_2 V(r_2) + q_1 q_2 / (4πε_0 r_12)",
          "q_1 V(r_2) + q_2 V(r_1)",
        ],
        correct: "C",
        topic: "Potential Energy & Dipoles",
        explanation:
          "Total work includes bringing each charge into the external field plus their mutual interaction energy (Eq. 2.29).",
      },
      {
        text: "If q_1 q_2 < 0 (unlike charges) with no external field, the electrostatic potential energy U = q_1 q_2 / (4πε_0 r_12) is:",
        options: [
          "Positive",
          "Negative",
          "Zero",
          "Infinite",
        ],
        correct: "B",
        topic: "Potential Energy & Dipoles",
        explanation:
          "For unlike charges, the force is attractive, so negative work is done by an external agent bringing them from infinity to separation r_12.",
      },
      {
        text: "When an electric dipole of moment p is placed in a uniform electric field E, at what angle θ is its potential energy minimum (most stable equilibrium)?",
        options: [
          "θ = 180°",
          "θ = 90°",
          "θ = 0°",
          "θ = 45°",
        ],
        correct: "C",
        topic: "Potential Energy & Dipoles",
        explanation:
          "U = -pE cosθ is minimum (-pE) at θ = 0° when p is aligned with E.",
      },
      {
        text: "In a conductor with a cavity (containing no charges), why is the electric field inside the cavity always zero regardless of external fields or charges on the conductor?",
        options: [
          "Because air inside the cavity blocks electric fields",
          "Because free charges on the conductor redistribute on the outer surface such that the interior and cavity remain completely shielded (E = 0)",
          "Because cavities have zero volume",
          "Because potential inside the cavity is zero",
        ],
        correct: "B",
        topic: "Conductors, Shielding & Dielectrics",
        explanation:
          "This is electrostatic shielding: all excess/induced charges reside on the outer surface and E = 0 inside any charge-free cavity.",
      },
      {
        text: "What is the effect of thermal agitation on the alignment of permanent dipoles in a polar dielectric placed in an external electric field?",
        options: [
          "Thermal energy helps align dipoles faster",
          "Thermal energy tends to disrupt the alignment, competing with the external field's aligning tendency",
          "Thermal energy has no effect",
          "Thermal energy converts polar molecules into non-polar ones",
        ],
        correct: "B",
        topic: "Conductors, Shielding & Dielectrics",
        explanation:
          "Polarisation of a polar dielectric depends on the competition between dipole potential energy (aligning) and thermal energy (disrupting).",
      },
      {
        text: "What is the dielectric constant K of a medium in terms of its permittivity ε and vacuum permittivity ε_0?",
        options: [
          "K = ε_0 / ε",
          "K = ε / ε_0 (> 1 for dielectrics)",
          "K = ε × ε_0",
          "K = ε - ε_0",
        ],
        correct: "B",
        topic: "Conductors, Shielding & Dielectrics",
        explanation:
          "K = ε / ε_0 = C / C_0, which is dimensionless and greater than 1 for all dielectrics.",
      },
      {
        text: "Why is 1 farad (1 F) considered an inconveniently large unit of capacitance in practice?",
        options: [
          "Because a 1 F parallel plate capacitor with 1 cm plate separation would require a plate area of ~10^9 m^2 (about 30 km × 30 km)",
          "Because 1 F = 10^-12 μF",
          "Because capacitors cannot store 1 C",
          "Because 1 F violates Gauss's law",
        ],
        correct: "A",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "A = Cd/ε_0 = (1 × 10^-2) / (8.85×10^-12) ≈ 10^9 m^2 (~30 km side), so μF, nF, pF are commonly used (Eq. 2.45).",
      },
      {
        text: "In a parallel plate capacitor with plate surface charge densities +σ and -σ, what is the electric field in the outer regions above plate 1 and below plate 2?",
        options: [
          "σ / ε_0",
          "σ / (2ε_0)",
          "Zero",
          "2σ / ε_0",
        ],
        correct: "C",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "In both outer regions, fields σ/(2ε_0) from +σ and -σ point in opposite directions and cancel to zero.",
      },
      {
        text: "What is 'fringing of the field' in a parallel plate capacitor?",
        options: [
          "Total cancellation of field between plates",
          "Outward bending of electric field lines near the outer edges of finite plates",
          "Dielectric breakdown at the centre",
          "Flow of current through the dielectric",
        ],
        correct: "B",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "Near the outer boundaries of finite plates, electric field lines bend outward (fringing), which is negligible when d^2 << A.",
      },
      {
        text: "Which expression is NOT valid for the energy U stored in a capacitor of capacitance C, charge Q, and potential difference V?",
        options: [
          "(1/2) QV",
          "(1/2) CV^2",
          "Q^2 / (2C)",
          "Q^2 C / 2",
        ],
        correct: "D",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "U = Q^2/(2C) = (1/2)CV^2 = (1/2)QV (Eq. 2.69); Q^2 C / 2 is incorrect.",
      },
      {
        text: "If three capacitors C_1, C_2, C_3 are connected in parallel, the effective capacitance C is:",
        options: [
          "1/C = 1/C_1 + 1/C_2 + 1/C_3",
          "C = C_1 + C_2 + C_3",
          "C = (C_1 C_2 C_3) / (C_1 + C_2 + C_3)",
          "Always smaller than the smallest capacitor",
        ],
        correct: "B",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "In parallel, potential difference V is the same across all, and charges add: Q = Q_1 + Q_2 + Q_3 => C = C_1 + C_2 + C_3.",
      },
      {
        text: "In a capacitor, why is it important that capacitance C be large enough for storing a large charge Q without leaking?",
        options: [
          "Large C means smaller V = Q/C and smaller electric field, keeping the field below the dielectric breakdown limit of the medium",
          "Large C increases the electric field above breakdown",
          "Large C reduces plate area to zero",
          "Large C eliminates the need for an insulator",
        ],
        correct: "A",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "Since V = Q/C, a larger capacitance keeps V and E smaller so the surrounding medium does not ionise and leak charge.",
      },
      {
        text: "What are the SI unit and dimensions of capacitance C?",
        options: [
          "Volt; [M L^2 T^-3 A^-1]",
          "Farad (F = C/V); [M^-1 L^-2 T^4 A^2]",
          "Coulomb; [T A]",
          "Ohm; [M L^2 T^-3 A^-2]",
        ],
        correct: "B",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "C = Q/V has SI unit farad (1 F = 1 C V^-1) and dimensions [M^-1 L^-2 T^4 A^2].",
      },
      {
        text: "Two capacitors of 4 μF and 6 μF are connected in series. What is their equivalent capacitance?",
        options: [
          "10 μF",
          "2.4 μF",
          "5 μF",
          "1.2 μF",
        ],
        correct: "B",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "C = (4 × 6) / (4 + 6) = 24 / 10 = 2.4 μF.",
      },
      {
        text: "What is the electric field at a distance of 18 cm from the centre of a spherical conductor of radius 12 cm carrying charge 1.6 × 10^-7 C?",
        options: [
          "4.44 × 10^4 N/C",
          "1.0 × 10^5 N/C",
          "0 N/C",
          "8.88 × 10^4 N/C",
        ],
        correct: "A",
        topic: "Electrostatic Potential & Equipotentials",
        explanation:
          "For r = 0.18 m > R, E = kq/r^2 = (9×10^9 × 1.6×10^-7) / (0.18)^2 = 4.44 × 10^4 N/C (NCERT Exercise 2.4c).",
      },
      {
        text: "In the expression qV(r) for potential energy of a charge q in an external field, what is V(r)?",
        options: [
          "The potential due to q itself",
          "The potential due to external charges (excluding q, because potential due to q at its own location is infinite)",
          "Always zero",
          "The potential inside a conductor only",
        ],
        correct: "B",
        topic: "Potential Energy & Dipoles",
        explanation:
          "Points to Ponder (NCERT Ch 2): V(r) is the potential due to external sources, not q itself.",
      },
      {
        text: "When a dielectric of constant K fills the space between capacitor plates completely, the electric field inside reduces from E_0 to:",
        options: [
          "K E_0",
          "E_0 / K",
          "E_0 (K - 1)",
          "Zero",
        ],
        correct: "B",
        topic: "Conductors, Shielding & Dielectrics",
        explanation:
          "Induced bound surface charges reduce the net field inside the dielectric by a factor of K: E = E_0 / K.",
      },
      {
        text: "In a parallel plate capacitor of area A and plate separation d, the total energy stored can be viewed as stored in the electric field between the plates with volume Ad and energy density:",
        options: [
          "(1/2) ε_0 E^2",
          "ε_0 E^2",
          "(1/2) E / ε_0",
          "σ^2 / ε_0",
        ],
        correct: "A",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "U = (1/2) ε_0 E^2 × Ad, so energy per unit volume u = (1/2) ε_0 E^2.",
      },
      {
        text: "If a charged capacitor is disconnected from a battery and its plate separation d is doubled, what happens to the stored energy?",
        options: [
          "It halves",
          "It doubles",
          "It remains unchanged",
          "It becomes four times",
        ],
        correct: "B",
        topic: "Capacitors, Combinations & Energy",
        explanation:
          "With Q constant, C = ε_0 A/d halves when d is doubled; U = Q^2/(2C) therefore doubles (external work is done pulling the plates apart).",
      },
      {
        text: "Who invented the first voltaic pile (battery) consisting of alternating metal discs and moist cardboard electrolyte?",
        options: [
          "Michael Faraday",
          "Count Alessandro Volta",
          "Charles Coulomb",
          "Georg Simon Ohm",
        ],
        correct: "B",
        topic: "Electrostatic Potential & Equipotentials",
        explanation:
          "Count Alessandro Volta developed the first voltaic pile, and the SI unit of potential (volt) is named after him.",
      },
    ]
  ),
];
