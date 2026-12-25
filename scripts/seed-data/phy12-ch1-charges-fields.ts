import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_CH1_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-c1-t1",
      slug: "class-12-physics-ch1-electric-charge-coulombs-law",
      title: "Electric Charges & Fields: Charge Properties & Coulomb's Law",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering conductors & insulators, additivity, conservation, quantisation of charge, Coulomb's law, and superposition principle (NCERT Class 12 Physics Ch 1).",
      topics: [
        "Charging, Conductors & Insulators",
        "Quantisation & Conservation of Charge",
        "Coulomb's Law & Permittivity",
        "Superposition Principle",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 1", "Electrostatics", "Coulomb's Law"],
    },
    [
      {
        text: "When a glass rod is rubbed with silk cloth, what happens to the charges and why?",
        options: [
          "New positive charges are created on both glass and silk",
          "Electrons are transferred from the glass rod to the silk cloth, leaving glass positively charged and silk negatively charged with total charge conserved",
          "Protons are transferred from silk to glass",
          "Both acquire negative charge due to friction",
        ],
        correct: "B",
        topic: "Charging, Conductors & Insulators",
        explanation:
          "During rubbing, less tightly bound electrons are transferred from glass to silk; no new charge is created or destroyed, conserving total charge.",
      },
      {
        text: "Why does a plastic comb get electrified on combing dry hair, whereas a metal spoon held in bare hand does not?",
        options: [
          "Metals have zero electrons",
          "Charges on a metal spoon leak through our conducting body to the ground, whereas charges stay localised on an insulator like plastic",
          "Plastic has higher density than metal",
          "Hair cannot transfer electrons to metals",
        ],
        correct: "B",
        topic: "Charging, Conductors & Insulators",
        explanation:
          "Both metals and human bodies are conductors, so charge leaks to the earth unless the metal is held by an insulating handle.",
      },
      {
        text: "An isolated system contains five point charges: +1, +2, -3, +4, and -5 (in arbitrary units). What is the net charge of the system?",
        options: [
          "+15",
          "+1",
          "-1",
          "0",
        ],
        correct: "C",
        topic: "Quantisation & Conservation of Charge",
        explanation:
          "By additivity of charges, algebraic sum = (+1) + (+2) + (-3) + (+4) + (-5) = -1.",
      },
      {
        text: "Approximately how many electrons constitute a total charge of -1 C? (Take e = 1.6 × 10^-19 C)",
        options: [
          "6.25 × 10^16",
          "6.25 × 10^18",
          "1.6 × 10^19",
          "9 × 10^9",
        ],
        correct: "B",
        topic: "Quantisation & Conservation of Charge",
        explanation:
          "Using q = ne, n = 1 C / (1.6 × 10^-19 C) = 6.25 × 10^18 electrons.",
      },
      {
        text: "If 10^9 electrons move out of a body to another body every second, approximately how much time is required to accumulate a total charge of 1 C on the other body?",
        options: [
          "100 seconds",
          "1 year",
          "198 years (~200 years)",
          "10^9 hours",
        ],
        correct: "C",
        topic: "Quantisation & Conservation of Charge",
        explanation:
          "Charge per second = 10^9 × 1.6 × 10^-19 = 1.6 × 10^-10 C/s. Time = 1 / (1.6 × 10^-10) s = 6.25 × 10^9 s ≈ 198 years (NCERT Example 1.1).",
      },
      {
        text: "A polythene piece rubbed with wool is found to have a negative charge of 3.2 × 10^-7 C. Which statement is true about the transfer of electrons and mass?",
        options: [
          "2 × 10^12 electrons move from polythene to wool; polythene loses mass",
          "2 × 10^12 electrons move from wool to polythene; a tiny mass is transferred from wool to polythene",
          "No mass is transferred because electrons are massless",
          "Protons move from polythene to wool",
        ],
        correct: "B",
        topic: "Quantisation & Conservation of Charge",
        explanation:
          "Negative charge on polythene means electrons (n = 3.2×10^-7 / 1.6×10^-19 = 2×10^12) moved from wool to polythene, carrying mass m_e × n.",
      },
      {
        text: "What is the electrostatic force between two small charged spheres having charges 2 × 10^-7 C and 3 × 10^-7 C placed 30 cm apart in air?",
        options: [
          "6 × 10^-3 N (repulsive)",
          "6 × 10^-4 N (attractive)",
          "1.8 × 10^-3 N (repulsive)",
          "5.4 × 10^-3 N (repulsive)",
        ],
        correct: "A",
        topic: "Coulomb's Law & Permittivity",
        explanation:
          "F = (9×10^9 × 2×10^-7 × 3×10^-7) / (0.30)^2 = (5.4 × 10^-4) / 0.09 = 6 × 10^-3 N (repulsive since both charges are positive).",
      },
      {
        text: "What is the approximate value of the ratio of electric force to gravitational force between a proton and an electron (ke^2 / G m_e m_p)?",
        options: [
          "1.3 × 10^36",
          "2.4 × 10^39",
          "9 × 10^9",
          "8.85 × 10^-12",
        ],
        correct: "B",
        topic: "Coulomb's Law & Permittivity",
        explanation:
          "From NCERT Example 1.3, |F_e / F_G| for an electron and proton is ~2.4 × 10^39 (for two protons it is ~1.3 × 10^36).",
      },
      {
        text: "Two insulated charged copper spheres A and B have centres separated by distance r and repel with force F. Uncharged identical spheres C and D touch A and B respectively and are removed. If separation between A and B is then halved to r/2, what is the new force?",
        options: [
          "F/4",
          "F/2",
          "F (remains unaltered)",
          "4F",
        ],
        correct: "C",
        topic: "Coulomb's Law & Permittivity",
        explanation:
          "By symmetry, charges halve to q/2 and q'/2. New force F' = k (q/2)(q'/2) / (r/2)^2 = k qq'/r^2 = F (NCERT Example 1.4).",
      },
      {
        text: "Which statement is true about the vector form of Coulomb's law F_21 = (1/4πε_0) (q_1 q_2 / r_21^2) r̂_21?",
        options: [
          "It is valid only when q_1 and q_2 are both positive",
          "It holds for any sign of q_1 and q_2, and automatically satisfies Newton's third law (F_12 = -F_21)",
          "It violates superposition if a third charge is brought nearby",
          "ε_0 has units of N m^2 C^-2",
        ],
        correct: "B",
        topic: "Coulomb's Law & Permittivity",
        explanation:
          "The vector form handles both attraction (q_1 q_2 < 0) and repulsion (q_1 q_2 > 0) and obeys F_12 = -F_21.",
      },
      {
        text: "Four point charges q_A = 2 μC, q_B = -5 μC, q_C = 2 μC, and q_D = -5 μC are placed at the corners of a square ABCD of side 10 cm. What is the net force on a 1 μC charge placed at the centre of the square?",
        options: [
          "90 N",
          "180 N",
          "0 N",
          "45 N",
        ],
        correct: "C",
        topic: "Superposition Principle",
        explanation:
          "Forces due to opposite equal charges (q_A and q_C; q_B and q_D) at the centre are equal in magnitude and opposite in direction, cancelling to zero.",
      },
      {
        text: "Three equal charges q are placed at the vertices of an equilateral triangle of side l. What is the net force on a charge Q placed at the centroid of the triangle?",
        options: [
          "3 kQq / l^2",
          "√3 kQq / l^2",
          "Zero",
          "kQq / l^2",
        ],
        correct: "C",
        topic: "Superposition Principle",
        explanation:
          "By symmetry and parallelogram law, the three equal forces at 120° to each other sum to zero (NCERT Example 1.5).",
      },
      {
        text: "Why can quantisation of electric charge be ignored at the macroscopic level?",
        options: [
          "Because macroscopic bodies do not obey conservation of charge",
          "Because the basic quantum e = 1.6 × 10^-19 C is extremely small, so 1 μC contains ~10^13 electronic charges and charge appears continuous",
          "Because electrons lose their charge in bulk matter",
          "Because Coulomb's law fails above 1 μC",
        ],
        correct: "B",
        topic: "Quantisation & Conservation of Charge",
        explanation:
          "At macroscopic scales (~μC), the step size e is so tiny (~10^-13 of 1 μC) that charge variation appears continuous.",
      },
      {
        text: "What are the SI unit and dimensional formula of permittivity of free space ε_0?",
        options: [
          "N m^2 C^-2; [M L^3 T^-4 A^-2]",
          "C^2 N^-1 m^-2; [M^-1 L^-3 T^4 A^2]",
          "C m; [L T A]",
          "N C^-1; [M L T^-3 A^-1]",
        ],
        correct: "B",
        topic: "Coulomb's Law & Permittivity",
        explanation:
          "From F = q_1 q_2 / (4πε_0 r^2), ε_0 = q_1 q_2 / (4π F r^2), giving unit C^2 N^-1 m^-2 and dimensions [M^-1 L^-3 T^4 A^2].",
      },
      {
        text: "Why is charge considered invariant whereas kinetic energy is not?",
        options: [
          "Charge depends on the speed of the observer",
          "Charge is a scalar that remains invariant for frames of reference in relative motion, unlike kinetic energy",
          "Charge is a vector quantity",
          "Kinetic energy is always conserved in inelastic collisions",
        ],
        correct: "B",
        topic: "Quantisation & Conservation of Charge",
        explanation:
          "Charge is invariant under both rotation and frames of reference in relative motion (Points to Ponder, NCERT Ch 1).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c1-t2",
      slug: "class-12-physics-ch1-electric-field-lines-dipole",
      title: "Electric Charges & Fields: Electric Field, Field Lines & Dipole",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering electric field intensity, physical significance of fields, properties of electric field lines, electric dipole field (axial & equatorial), and torque on a dipole.",
      topics: [
        "Electric Field Intensity",
        "Electric Field Lines",
        "Electric Dipole (Axial & Equatorial)",
        "Dipole in Uniform & Non-uniform Field",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 1", "Electric Field", "Electric Dipole"],
    },
    [
      {
        text: "Why is the test charge q taken negligibly small (limit q -> 0) in defining the electric field E = lim (F/q)?",
        options: [
          "To make the electric field infinite",
          "So that the test charge does not disturb the original positions of the source charge(s)",
          "Because large charges have no electric field",
          "To ensure q violates superposition",
        ],
        correct: "B",
        topic: "Electric Field Intensity",
        explanation:
          "Bringing a finite test charge q near source charge Q exerts a force on Q and can displace it; making q -> 0 keeps source charges undisturbed.",
      },
      {
        text: "An electron and a proton fall from rest through the same distance h = 1.5 cm in a uniform electric field of magnitude 2.0 × 10^4 N/C (field reversed for proton). Which particle takes less time to fall?",
        options: [
          "Proton, because it has positive charge",
          "Electron, because its mass is much smaller so its acceleration a = eE/m is much larger",
          "Both take the exact same time, as in free fall under gravity",
          "Neither moves in a uniform field",
        ],
        correct: "B",
        topic: "Electric Field Intensity",
        explanation:
          "Unlike gravity (where a = g is mass-independent), electrical acceleration a = eE/m is inversely proportional to mass, so the much lighter electron falls much faster (NCERT Example 1.7).",
      },
      {
        text: "Two point charges q_A = +3 μC and q_B = -3 μC are located 20 cm apart in vacuum. What is the magnitude of the electric field at the midpoint O of the line AB?",
        options: [
          "0 N/C",
          "2.7 × 10^6 N/C",
          "5.4 × 10^6 N/C",
          "1.35 × 10^6 N/C",
        ],
        correct: "C",
        topic: "Electric Field Intensity",
        explanation:
          "At midpoint r = 0.10 m, fields due to +3 μC and -3 μC point in the same direction (towards -3 μC). E = 2 × (9×10^9 × 3×10^-6) / (0.10)^2 = 5.4 × 10^6 N/C.",
      },
      {
        text: "Which of the following is NOT a property of electrostatic field lines?",
        options: [
          "They start from positive charges and end at negative charges",
          "Two field lines can never cross each other",
          "Electrostatic field lines always form closed loops",
          "They are continuous curves in a charge-free region without sudden breaks",
        ],
        correct: "C",
        topic: "Electric Field Lines",
        explanation:
          "Electrostatic field lines do NOT form closed loops because the electrostatic field is conservative.",
      },
      {
        text: "Why can two electric field lines never intersect at any point?",
        options: [
          "Because charges repel each other",
          "Because if they intersected, the electric field at the point of intersection would have two different directions, which is impossible",
          "Because field lines are always straight",
          "Because magnetic fields block them",
        ],
        correct: "B",
        topic: "Electric Field Lines",
        explanation:
          "The tangent to a field line gives the unique direction of the net electric field at that point; intersection would imply two directions at one point.",
      },
      {
        text: "In a diagram of three charged particles moving in a uniform downward-directed electrostatic field (between top positive plate and bottom negative plate), tracks 1 and 2 deflect upwards towards the positive plate while track 3 deflects downwards with the largest deflection. Which track has the highest charge-to-mass ratio (q/m)?",
        options: [
          "Track 1 (negative charge)",
          "Track 2 (negative charge)",
          "Track 3 (positive charge)",
          "All have the same q/m",
        ],
        correct: "C",
        topic: "Electric Field Intensity",
        explanation:
          "Tracks 1 and 2 are negative (attracted to + plate) and track 3 is positive (attracted to - plate). Vertical deflection y = (1/2)(qE/m)t^2 is proportional to q/m, so track 3 has the largest q/m (NCERT Exercise 1.13).",
      },
      {
        text: "How does the electric field of a short electric dipole vary with distance r at large distances (r >> a)?",
        options: [
          "1/r",
          "1/r^2",
          "1/r^3",
          "1/r^4",
        ],
        correct: "C",
        topic: "Electric Dipole (Axial & Equatorial)",
        explanation:
          "For a dipole at large distances, E falls off as 1/r^3 (both on the axis and on the equatorial plane), faster than 1/r^2 for a point charge.",
      },
      {
        text: "What is the ratio of the magnitude of electric field on the axis of a short dipole to that on the equatorial plane at the same large distance r (r >> a)?",
        options: [
          "1 : 2",
          "2 : 1",
          "1 : 1",
          "4 : 1",
        ],
        correct: "B",
        topic: "Electric Dipole (Axial & Equatorial)",
        explanation:
          "E_axial = 2p / (4πε_0 r^3) and E_eq = p / (4πε_0 r^3), so E_axial : E_eq = 2 : 1.",
      },
      {
        text: "What is the direction of the electric field on the equatorial plane of an electric dipole relative to its dipole moment vector p?",
        options: [
          "Parallel to p",
          "Antiparallel (opposite) to p",
          "Perpendicular to p",
          "At 45° to p",
        ],
        correct: "B",
        topic: "Electric Dipole (Axial & Equatorial)",
        explanation:
          "E_eq = -p / (4πε_0 r^3), so it is directed opposite to the dipole moment vector p (which points from -q to +q).",
      },
      {
        text: "An electric dipole with dipole moment p = 4 × 10^-9 C m is aligned at 30° with a uniform electric field E = 5 × 10^4 N/C. What is the magnitude of the torque acting on the dipole?",
        options: [
          "2 × 10^-4 N m",
          "1 × 10^-4 N m",
          "1.73 × 10^-4 N m",
          "0 N m",
        ],
        correct: "B",
        topic: "Dipole in Uniform & Non-uniform Field",
        explanation:
          "τ = p E sinθ = (4 × 10^-9) × (5 × 10^4) × sin 30° = 2 × 10^-4 × 0.5 = 1 × 10^-4 N m.",
      },
      {
        text: "When an electric dipole is placed in a NON-UNIFORM electric field with p parallel to E, what are the net force and net torque on it?",
        options: [
          "Net torque = 0, net force = 0",
          "Net torque = 0, net force is in the direction of increasing field",
          "Net torque is maximum, net force = 0",
          "Net torque = 0, net force is in the direction of decreasing field",
        ],
        correct: "B",
        topic: "Dipole in Uniform & Non-uniform Field",
        explanation:
          "When p is parallel to E, sin 0° = 0 so torque is zero, and +q experiences a stronger field than -q, giving a net force in the direction of increasing E (Fig. 1.20).",
      },
      {
        text: "Which of the following molecules has a permanent electric dipole moment even in the absence of an external electric field?",
        options: [
          "CO_2",
          "CH_4",
          "H_2O",
          "O_2",
        ],
        correct: "C",
        topic: "Electric Dipole (Axial & Equatorial)",
        explanation:
          "Water (H_2O) is a polar molecule where centres of positive and negative charges do not coincide, giving a permanent dipole moment.",
      },
      {
        text: "What are the SI unit and dimensions of electric dipole moment p?",
        options: [
          "C/m; [L^-1 T A]",
          "C m; [L T A]",
          "N/C; [M L T^-3 A^-1]",
          "C m^2; [L^2 T A]",
        ],
        correct: "B",
        topic: "Electric Dipole (Axial & Equatorial)",
        explanation:
          "p = q × 2a, so its SI unit is C m and dimensions are [L T A].",
      },
      {
        text: "Why does a charged comb attract small uncharged bits of dry paper?",
        options: [
          "Paper has free electrons that jump to the comb",
          "The non-uniform electric field of the comb polarises the paper molecules, producing a net attractive force in the direction of increasing field (towards the comb)",
          "Gravitational attraction increases due to rubbing",
          "Paper acquires the same charge as the comb",
        ],
        correct: "B",
        topic: "Dipole in Uniform & Non-uniform Field",
        explanation:
          "The charged comb induces a dipole moment in the paper; because the comb's field is non-uniform, the induced dipole experiences a net force towards the comb.",
      },
      {
        text: "Which statement explains the true physical significance of the electric field in time-dependent phenomena?",
        options: [
          "Forces between accelerating charges act instantaneously at infinite speed",
          "Accelerated charges produce electromagnetic waves that propagate at speed c, transporting energy and momentum and explaining the time delay between cause and effect",
          "Electric fields exist only inside conductors",
          "Electric fields are purely mathematical artefacts with no energy",
        ],
        correct: "B",
        topic: "Electric Field Intensity",
        explanation:
          "In time-dependent electrodynamics, electromagnetic fields propagate at speed c and carry energy and momentum independently.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c1-t3",
      slug: "class-12-physics-ch1-electric-flux-gauss-law",
      title: "Electric Charges & Fields: Electric Flux & Gauss's Law",
      difficulty: "Intermediate",
      durationMinutes: 25,
      description:
        "Topic-wise test covering continuous charge distributions, electric flux, Gauss's law, and electric field due to infinite line charge, plane sheet, and spherical shell.",
      topics: [
        "Continuous Charge Distributions",
        "Electric Flux",
        "Gauss's Law",
        "Applications of Gauss's Law",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 1", "Gauss's Law", "Electric Flux"],
    },
    [
      {
        text: "What are the SI units of linear charge density (λ), surface charge density (σ), and volume charge density (ρ) respectively?",
        options: [
          "C m, C m^2, C m^3",
          "C m^-1, C m^-2, C m^-3",
          "C m^-2, C m^-1, C m^-3",
          "N C^-1, N m^2 C^-1, C",
        ],
        correct: "B",
        topic: "Continuous Charge Distributions",
        explanation:
          "λ = ΔQ/Δl (C/m), σ = ΔQ/ΔS (C/m^2), and ρ = ΔQ/ΔV (C/m^3).",
      },
      {
        text: "Consider a uniform electric field E = 3 × 10^3 î N/C. What is the electric flux through a square of side 10 cm whose plane is parallel to the yz-plane?",
        options: [
          "300 N m^2/C",
          "30 N m^2/C",
          "15 N m^2/C",
          "0 N m^2/C",
        ],
        correct: "B",
        topic: "Electric Flux",
        explanation:
          "Area A = (0.10)^2 = 0.01 m^2 along î. Flux φ = E · A = 3 × 10^3 × 0.01 = 30 N m^2/C (NCERT Exercise 1.14).",
      },
      {
        text: "In the same uniform field E = 3 × 10^3 î N/C, what is the flux through the 10 cm square if the normal to its plane makes a 60° angle with the x-axis?",
        options: [
          "30 N m^2/C",
          "15 N m^2/C",
          "26 N m^2/C",
          "0 N m^2/C",
        ],
        correct: "B",
        topic: "Electric Flux",
        explanation:
          "φ = E A cos 60° = 30 × 0.5 = 15 N m^2/C.",
      },
      {
        text: "What is the net outward electric flux of a uniform electric field E = 3 × 10^3 î N/C through a closed cube of side 20 cm oriented with faces parallel to the coordinate planes?",
        options: [
          "120 N m^2/C",
          "240 N m^2/C",
          "0 N m^2/C",
          "60 N m^2/C",
        ],
        correct: "C",
        topic: "Electric Flux",
        explanation:
          "In a uniform field, the flux entering one face equals the flux leaving the opposite face, so net flux through any closed surface is zero.",
      },
      {
        text: "A point charge +10 μC is placed 5 cm directly above the centre of a square of side 10 cm. What is the magnitude of electric flux through this square?",
        options: [
          "1.13 × 10^6 N m^2/C",
          "1.88 × 10^5 N m^2/C",
          "3.76 × 10^5 N m^2/C",
          "0 N m^2/C",
        ],
        correct: "B",
        topic: "Gauss's Law",
        explanation:
          "Think of the square as one of the 6 identical faces of a cube of edge 10 cm enclosing +10 μC at its centre. Flux through one face = q/(6ε_0) = 10^-5 / (6 × 8.854×10^-12) ≈ 1.88 × 10^5 N m^2/C (NCERT Exercise 1.17).",
      },
      {
        text: "A point charge causes an electric flux of -1.0 × 10^3 N m^2/C to pass through a spherical Gaussian surface of radius 10.0 cm centred on it. If the radius is doubled to 20.0 cm, how much flux passes through the new surface?",
        options: [
          "-4.0 × 10^3 N m^2/C",
          "-2.5 × 10^2 N m^2/C",
          "-1.0 × 10^3 N m^2/C (unchanged)",
          "-5.0 × 10^2 N m^2/C",
        ],
        correct: "C",
        topic: "Gauss's Law",
        explanation:
          "By Gauss's law, flux = q/ε_0 depends only on the enclosed charge, not on the size/radius of the Gaussian surface.",
      },
      {
        text: "If the net outward electric flux through the surface of a closed black box is zero, what can we conclude?",
        options: [
          "There are definitely no charges inside the box",
          "The net (algebraic sum) charge inside the box is zero (there may be equal positive and negative charges, or no charges)",
          "Only negative charges are inside",
          "Electric field is zero everywhere on the surface",
        ],
        correct: "B",
        topic: "Gauss's Law",
        explanation:
          "Zero net flux implies q_enclosed = 0, which means either no charge is present or equal and opposite charges cancel inside (NCERT Exercise 1.16b).",
      },
      {
        text: "Why should a Gaussian surface NOT pass through any discrete point charge?",
        options: [
          "Because Gauss's law is invalid for point charges",
          "Because the electric field due to a discrete point charge is not well defined (grows without bound) at the location of the charge",
          "Because discrete charges have zero flux",
          "Because Gaussian surfaces must always be spherical",
        ],
        correct: "B",
        topic: "Gauss's Law",
        explanation:
          "At the exact location of a discrete charge, E -> infinity and is undefined; however, a Gaussian surface can pass through a continuous charge distribution.",
      },
      {
        text: "In Gauss's law Φ = q_in / ε_0, the electric field E appearing in the surface integral ∫ E · dS is produced by:",
        options: [
          "Only the charges inside the Gaussian surface S",
          "Only the charges outside the Gaussian surface S",
          "All charges, both inside and outside the Gaussian surface S",
          "Only charges on the Gaussian surface",
        ],
        correct: "C",
        topic: "Gauss's Law",
        explanation:
          "While the RHS q_in includes only charges inside S, the field E on the LHS is the net field due to all charges inside and outside S.",
      },
      {
        text: "What is the electric field at a perpendicular distance r from an infinitely long thin straight wire of uniform linear charge density λ?",
        options: [
          "E = λ / (4πε_0 r^2)",
          "E = λ / (2πε_0 r)",
          "E = λ / (2ε_0)",
          "E = λ r / (2πε_0)",
        ],
        correct: "B",
        topic: "Applications of Gauss's Law",
        explanation:
          "Using a cylindrical Gaussian surface of radius r and length l: E(2πrl) = λl/ε_0 => E = λ / (2πε_0 r).",
      },
      {
        text: "An infinite line charge produces an electric field of 9 × 10^4 N/C at a distance of 2 cm. What is its linear charge density λ?",
        options: [
          "0.1 μC/m",
          "10 μC/m",
          "1.0 μC/m",
          "100 μC/m",
        ],
        correct: "A",
        topic: "Applications of Gauss's Law",
        explanation:
          "E = 2kλ/r => λ = E r / (2k) = (9×10^4 × 0.02) / (2 × 9×10^9) = 10^-7 C/m = 0.1 μC/m (NCERT Exercise 1.22).",
      },
      {
        text: "What is the magnitude of the electric field near a uniformly charged infinite plane sheet of surface charge density σ?",
        options: [
          "σ / ε_0",
          "σ / (2ε_0), independent of distance from the sheet",
          "σ / (4πε_0 r^2)",
          "2σ / ε_0",
        ],
        correct: "B",
        topic: "Applications of Gauss's Law",
        explanation:
          "By Gauss's law on a pillbox/parallelepiped straddling the sheet, 2EA = σA/ε_0 => E = σ / (2ε_0), independent of distance.",
      },
      {
        text: "Two large, thin metal plates are parallel and close to each other with opposite surface charge densities +σ and -σ on their inner faces. What is the electric field in the outer regions and between the plates respectively?",
        options: [
          "Outer: σ/ε_0; Between: 0",
          "Outer: 0; Between: σ/ε_0",
          "Outer: σ/(2ε_0); Between: σ/(2ε_0)",
          "Outer: 0; Between: σ/(2ε_0)",
        ],
        correct: "B",
        topic: "Applications of Gauss's Law",
        explanation:
          "Outside either plate, fields σ/(2ε_0) from +σ and -σ cancel to 0; between the plates, they add up to σ/ε_0 (NCERT Exercise 1.23).",
      },
      {
        text: "What is the electric field at any point inside a uniformly charged thin spherical shell of radius R and total charge q?",
        options: [
          "q / (4πε_0 R^2)",
          "q r / (4πε_0 R^3)",
          "Zero",
          "q / (4πε_0 r^2)",
        ],
        correct: "C",
        topic: "Applications of Gauss's Law",
        explanation:
          "For r < R, a spherical Gaussian surface encloses zero charge (q_in = 0), so E = 0 everywhere inside the shell.",
      },
      {
        text: "A conducting sphere of radius 10 cm has an unknown charge. If the electric field 20 cm from the centre is 1.5 × 10^3 N/C pointing radially inward, what is the net charge on the sphere?",
        options: [
          "+6.67 nC",
          "-6.67 nC",
          "-3.33 nC",
          "+3.33 nC",
        ],
        correct: "B",
        topic: "Applications of Gauss's Law",
        explanation:
          "Field points radially inward => negative charge. |q| = E r^2 / k = (1.5×10^3 × 0.20^2) / (9×10^9) = 6.67 × 10^-9 C = 6.67 nC => -6.67 nC (NCERT Exercise 1.20).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c1-ch",
      slug: "class-12-physics-ch1-electric-charges-fields-complete-test",
      title: "Chapter 1 Complete Test: Electric Charges and Fields",
      difficulty: "Intermediate",
      durationMinutes: 40,
      description:
        "Comprehensive 25-question chapter test covering charge properties, Coulomb's law, superposition, electric field, field lines, electric dipole, electric flux, and Gauss's law (NCERT Class 12 Physics Ch 1).",
      topics: [
        "Charge Properties & Coulomb's Law",
        "Electric Field & Field Lines",
        "Electric Dipole & Torque",
        "Electric Flux & Gauss's Law",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 1", "Chapter Test", "Electrostatics"],
    },
    [
      {
        text: "Which statement is true regarding conservation and quantisation of electric charge?",
        options: [
          "Charge can be created in isolation without an equal opposite charge",
          "Charge is always an integral multiple of e = 1.6 × 10^-19 C, and the net charge of an isolated system remains constant",
          "Mass is also quantised just like electric charge",
          "Quantisation means charge is a vector",
        ],
        correct: "B",
        topic: "Charge Properties & Coulomb's Law",
        explanation:
          "Electric charge is quantised (q = ne) and total charge of an isolated system is conserved.",
      },
      {
        text: "Two small spheres with charges 0.4 μC and -0.8 μC in air attract each other with a force of 0.2 N. What is the distance between them?",
        options: [
          "12 cm",
          "1.2 m",
          "6 cm",
          "24 cm",
        ],
        correct: "A",
        topic: "Charge Properties & Coulomb's Law",
        explanation:
          "r^2 = k |q_1 q_2| / F = (9×10^9 × 0.4×10^-6 × 0.8×10^-6) / 0.2 = 1.44 × 10^-2 m^2 => r = 0.12 m = 12 cm (NCERT Exercise 1.2).",
      },
      {
        text: "In the previous question, if the force on the 0.4 μC sphere due to the -0.8 μC sphere is 0.2 N, what is the force on the -0.8 μC sphere due to the 0.4 μC sphere?",
        options: [
          "0.4 N",
          "0.1 N",
          "0.2 N (equal in magnitude and opposite in direction)",
          "0.8 N",
        ],
        correct: "C",
        topic: "Charge Properties & Coulomb's Law",
        explanation:
          "By Newton's third law, mutual Coulomb forces are equal in magnitude and opposite in direction.",
      },
      {
        text: "A system has two charges q_A = 2.5 × 10^-7 C at (0, 0, -15 cm) and q_B = -2.5 × 10^-7 C at (0, 0, +15 cm). What are the total charge and magnitude of electric dipole moment?",
        options: [
          "Total charge = 5 × 10^-7 C; p = 7.5 × 10^-8 C m",
          "Total charge = 0; p = 7.5 × 10^-8 C m along -z axis",
          "Total charge = 0; p = 3.75 × 10^-8 C m along +z axis",
          "Total charge = 0; p = 7.5 × 10^-8 C m along +z axis",
        ],
        correct: "B",
        topic: "Electric Dipole & Torque",
        explanation:
          "Total charge = 0. Separation 2a = 30 cm = 0.30 m. p = q × 2a = 2.5×10^-7 × 0.30 = 7.5 × 10^-8 C m directed from -q (at +15 cm) to +q (at -15 cm), i.e., along -z axis (NCERT Exercise 1.9).",
      },
      {
        text: "What is the SI unit of electric flux?",
        options: [
          "N C^-1 m^-2",
          "N m^2 C^-1 (or V m)",
          "C m^-1",
          "J C^-1",
        ],
        correct: "B",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "Φ = E · ΔS has unit (N/C) × m^2 = N m^2 C^-1, which equals V m.",
      },
      {
        text: "Why does the electric field due to a uniformly charged infinite plane sheet NOT depend on the perpendicular distance from the sheet?",
        options: [
          "Because the sheet is infinite, the field lines remain parallel and evenly spaced normal to the sheet at all distances",
          "Because charge density is zero",
          "Because Gauss's law gives E proportional to 1/r",
          "Because the sheet is a conductor with zero field",
        ],
        correct: "A",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "By symmetry of an infinite plane, field lines are strictly normal and parallel, so their density (and hence E = σ/2ε_0) does not weaken with distance.",
      },
      {
        text: "What is the electric field at a distance r < R from the centre of a neutral early-model atom having a point nucleus +Ze surrounded by uniform negative charge density up to radius R?",
        options: [
          "Zero everywhere inside",
          "E(r) = (Ze / 4πε_0) (1/r^2 - r/R^3) radially outward",
          "E(r) = Ze / (4πε_0 r^2) radially inward",
          "E(r) = Ze r / (4πε_0 R^3)",
        ],
        correct: "B",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "Enclosed charge is Ze - Ze(r^3/R^3), giving E(r) = (Ze / 4πε_0)(1/r^2 - r/R^3) radially outward (NCERT Example 1.12).",
      },
      {
        text: "A point charge of 2.0 μC is at the centre of a cubic Gaussian surface 9.0 cm on edge. What is the net electric flux through the surface?",
        options: [
          "2.26 × 10^5 N m^2/C",
          "3.76 × 10^4 N m^2/C",
          "1.13 × 10^5 N m^2/C",
          "0 N m^2/C",
        ],
        correct: "A",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "Φ = q / ε_0 = (2.0 × 10^-6) / (8.854 × 10^-12) ≈ 2.26 × 10^5 N m^2/C (NCERT Exercise 1.18).",
      },
      {
        text: "A uniformly charged conducting sphere of 2.4 m diameter has a surface charge density of 80.0 μC/m^2. What is the total charge on the sphere?",
        options: [
          "1.45 × 10^-3 C",
          "5.79 × 10^-3 C",
          "7.24 × 10^-4 C",
          "2.89 × 10^-3 C",
        ],
        correct: "A",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "Radius R = 1.2 m. q = σ × 4πR^2 = 80×10^-6 × 4π × (1.2)^2 ≈ 1.45 × 10^-3 C (NCERT Exercise 1.21).",
      },
      {
        text: "For a point dipole, when is the dipole in STABLE equilibrium in a uniform electric field E?",
        options: [
          "When p is perpendicular to E (θ = 90°)",
          "When p is parallel to E (θ = 0°)",
          "When p is antiparallel to E (θ = 180°)",
          "Never in equilibrium",
        ],
        correct: "B",
        topic: "Electric Dipole & Torque",
        explanation:
          "At θ = 0°, τ = pE sin 0° = 0 and small angular displacements produce a restoring torque back to θ = 0°.",
      },
      {
        text: "Which law directly implies that Gauss's law for electrostatics holds, and any violation of Gauss's law would indicate departure from it?",
        options: [
          "Faraday's law",
          "Inverse-square dependence (1/r^2) in Coulomb's law",
          "Lenz's law",
          "Ohm's law",
        ],
        correct: "B",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "Gauss's law is fundamentally tied to the 1/r^2 inverse-square dependence of Coulomb's law.",
      },
      {
        text: "What is the electric field inside a hollow spherical shell of uniform charge if we move from its centre to a point just inside the wall (r < R)?",
        options: [
          "Increases linearly with r",
          "Remains zero everywhere inside",
          "Decreases as 1/r^2",
          "Becomes infinite",
        ],
        correct: "B",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "E = 0 at all points inside a uniformly charged thin spherical shell (r < R).",
      },
      {
        text: "Two charges +10 μC and -10 μC are 5.0 mm apart. What is the approximate electric field at a point 15 cm away from the centre on the axis (on the side of +10 μC)?",
        options: [
          "1.33 × 10^5 N/C",
          "2.66 × 10^5 N/C",
          "5.32 × 10^5 N/C",
          "0 N/C",
        ],
        correct: "B",
        topic: "Electric Dipole & Torque",
        explanation:
          "p = 10^-5 × 5×10^-3 = 5×10^-8 C m. E_axial = 2kp/r^3 = (2 × 9×10^9 × 5×10^-8) / (0.15)^3 ≈ 2.66 × 10^5 N/C (NCERT Example 1.9).",
      },
      {
        text: "Why is 1 coulomb considered a very large unit for electrostatic phenomena, even though 1 ampere is a reasonable unit for currents?",
        options: [
          "Because 1 C = 1 A s, and magnetic forces used to define the ampere are much weaker than electrostatic forces",
          "Because electrons have mass 1 kg",
          "Because Coulomb's constant k is very small",
          "Because 1 A = 1 C / 1000 s",
        ],
        correct: "A",
        topic: "Charge Properties & Coulomb's Law",
        explanation:
          "In SI, the ampere is defined via magnetic forces between currents (which are much weaker than electric forces), making 1 C = 1 A s huge for electrostatics (Points to Ponder, NCERT Ch 1).",
      },
      {
        text: "If E = α x^(1/2) î (with E_y = E_z = 0), α = 800 N/(C m^(1/2)), and a cube of side a = 0.1 m has its left face at x = a and right face at x = 2a, which faces have non-zero electric flux?",
        options: [
          "All six faces",
          "Only the two faces perpendicular to the x-axis (at x = a and x = 2a)",
          "Only the top and bottom faces",
          "None of the faces",
        ],
        correct: "B",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "Since E is purely along x, E · ΔS = 0 on the four faces whose normals are along ±y and ±z; only the x-faces contribute (NCERT Example 1.10).",
      },
      {
        text: "Which of the following is true for a point dipole?",
        options: [
          "2a -> infinity and q -> 0",
          "2a -> 0 and q -> infinity such that p = q × 2a is finite; then E = 2p/(4πε_0 r^3) on axis is exact for all r",
          "Its field falls off as 1/r^2",
          "Its total charge is 2q",
        ],
        correct: "B",
        topic: "Electric Dipole & Torque",
        explanation:
          "A point dipole is the limit 2a -> 0, q -> infinity with finite p = q × 2a, making the 1/r^3 formulas exact for any r.",
      },
      {
        text: "What is the direction of the area vector ΔS for any small area element on a CLOSED Gaussian surface?",
        options: [
          "Along the inward normal",
          "Along the outward normal",
          "Tangential to the surface",
          "Always along the +x axis",
        ],
        correct: "B",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "By convention, the area vector of an element on a closed surface points along the outward normal.",
      },
      {
        text: "A positive point charge +q is placed near an uncharged conducting sphere. Where is the electric field zero inside the sphere?",
        options: [
          "Only at the centre",
          "Everywhere inside the conductor in the static situation",
          "Nowhere inside",
          "Only at the surface",
        ],
        correct: "B",
        topic: "Charge Properties & Coulomb's Law",
        explanation:
          "Induced free charges redistribute on the conductor's surface until the net electrostatic field inside the conductor is zero everywhere.",
      },
      {
        text: "In an electric field diagram, closely spaced field lines in a region indicate:",
        options: [
          "A weak electric field",
          "A strong electric field",
          "Zero electric field",
          "Presence of negative charge only",
        ],
        correct: "B",
        topic: "Electric Field Lines",
        explanation:
          "Relative density (closeness) of field lines represents field strength; lines crowd where E is strong and spread apart where E is weak.",
      },
      {
        text: "Which expression gives the total electric field at a point due to a system of discrete charges q_1, q_2, ..., q_n?",
        options: [
          "Scalar sum of magnitudes |E_1| + |E_2| + ... + |E_n|",
          "Vector sum E_1 + E_2 + ... + E_n (Superposition principle)",
          "Product E_1 × E_2 × ... × E_n",
          "Only the field of the largest charge",
        ],
        correct: "B",
        topic: "Electric Field & Field Lines",
        explanation:
          "By the superposition principle, the net electric field is the vector sum of fields due to individual charges.",
      },
      {
        text: "In a right circular cylinder of length 20 cm and radius 5 cm centred at the origin along the x-axis, E = +200 î N/C for x > 0 and E = -200 î N/C for x < 0. What is the net outward flux through the cylinder?",
        options: [
          "0 N m^2/C",
          "1.57 N m^2/C",
          "3.14 N m^2/C",
          "6.28 N m^2/C",
        ],
        correct: "C",
        topic: "Electric Flux & Gauss's Law",
        explanation:
          "Both flat faces have outward flux +200 × π(0.05)^2 = +1.57 N m^2/C, and curved side flux is 0. Total flux = 1.57 + 1.57 = 3.14 N m^2/C (NCERT Example 1.11).",
      },
      {
        text: "When two charged spheres are separated by a distance r in a medium instead of vacuum, Coulomb's law in vacuum (1/4πε_0) changes primarily because:",
        options: [
          "Charges vanish in matter",
          "The intervening matter contains charged constituents that polarise and modify the net field/force",
          "Superposition fails in vacuum",
          "Gravitational force becomes stronger than electric force",
        ],
        correct: "B",
        topic: "Charge Properties & Coulomb's Law",
        explanation:
          "When charges are placed in matter, bound charges in the medium respond to the field and alter the net electrostatic force.",
      },
      {
        text: "Which of the following is NOT true about the electric field of a point charge q?",
        options: [
          "It has spherical symmetry around q",
          "Its magnitude depends only on distance r",
          "It is directed radially inward if q > 0",
          "It is independent of the magnitude of a small test charge q_0 used to measure it",
        ],
        correct: "C",
        topic: "Electric Field & Field Lines",
        explanation:
          "For q > 0, the electric field is directed radially OUTWARD; for q < 0, it is radially inward.",
      },
      {
        text: "What is the approximate number of electrons in 1 cm^3 of copper (from NCERT Example 1.1)?",
        options: [
          "2.5 × 10^18",
          "2.5 × 10^24",
          "6.02 × 10^23",
          "1.6 × 10^19",
        ],
        correct: "B",
        topic: "Charge Properties & Coulomb's Law",
        explanation:
          "NCERT Example 1.1 explicitly notes that a cubic piece of copper of side 1 cm contains about 2.5 × 10^24 electrons.",
      },
      {
        text: "Two charges +q and -q are placed at vertices A and B, and +q at vertex C of an equilateral triangle. Which principle allows us to find the net force on each charge by adding pairwise Coulomb forces?",
        options: [
          "Quantisation of charge",
          "Principle of superposition",
          "Gauss's law",
          "Lenz's law",
        ],
        correct: "B",
        topic: "Charge Properties & Coulomb's Law",
        explanation:
          "The principle of superposition states that the force between any two charges is unaffected by other charges, and the total force is the vector sum of pairwise forces.",
      },
    ]
  ),
];
