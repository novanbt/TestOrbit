import { buildSeedEntry, type SeedTestEntry } from "./types";

export const PHY12_CH6_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "phy12-c6-t1",
      slug: "class-12-physics-ch6-faraday-lenz-law-motional-emf",
      title: "Electromagnetic Induction: Faraday's Law, Lenz's Law & Motional EMF",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering Faraday & Henry's experiments, magnetic flux, Faraday's law of induction, Lenz's law & energy conservation, and motional emf Blv (NCERT Class 12 Physics Ch 6).",
      topics: [
        "Faraday & Henry Experiments & Flux",
        "Faraday's Law of Induction",
        "Lenz's Law & Conservation of Energy",
        "Motional EMF",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 6", "Electromagnetic Induction", "Lenz's Law"],
    },
    [
      {
        text: "In Faraday and Henry's Experiment 6.3 (two stationary coils C_1 with galvanometer and C_2 with battery and tapping key K), when does the galvanometer show a deflection?",
        options: [
          "Continuously while the key K is held pressed",
          "Momentarily when key K is pressed and momentarily in the opposite direction when key K is released (enhanced dramatically with an iron rod)",
          "Never, because there is no relative motion between the coils",
          "Only when the battery is disconnected permanently",
        ],
        correct: "B",
        topic: "Faraday & Henry Experiments & Flux",
        explanation:
          "Pressing or releasing K changes the current in C_2 and hence the magnetic flux through C_1, inducing a momentary emf; steady current gives zero change in flux.",
      },
      {
        text: "A closed loop is held stationary in a constant magnetic field between the poles of a very strong permanent magnet. Can we generate a steady current in the loop?",
        options: [
          "Yes, if the magnet is strong enough",
          "No, current is induced only when magnetic flux through the loop changes with time",
          "Yes, if the loop is made of copper",
          "Only if the loop is circular",
        ],
        correct: "B",
        topic: "Faraday's Law of Induction",
        explanation:
          "By Faraday's law ε = -dΦ_B/dt, a steady (time-independent) flux induces zero emf regardless of field strength (NCERT Example 6.5a).",
      },
      {
        text: "A square loop of side 10 cm and resistance 0.5 Ω is placed vertically in the east-west plane. A uniform magnetic field of 0.10 T is set up in the north-east direction and decreased to zero in 0.70 s at a steady rate. What are the induced emf and current?",
        options: [
          "1.0 mV; 2 mA",
          "1.4 mV; 2.8 mA",
          "0.5 mV; 1 mA",
          "2.0 mV; 4 mA",
        ],
        correct: "A",
        topic: "Faraday's Law of Induction",
        explanation:
          "Angle θ between area vector (N/S) and NE field is 45°. Φ_i = 0.10 × 10^-2 × cos 45° = 10^-3/√2 Wb. ε = ΔΦ/Δt = 10^-3/(√2 × 0.70) ≈ 1.0 mV; I = ε/R = 2 mA (NCERT Example 6.2).",
      },
      {
        text: "A circular coil of radius 10 cm, 500 turns, and resistance 2 Ω is placed perpendicular to Earth's horizontal magnetic field (3.0 × 10^-5 T) and rotated about its vertical diameter by 180° in 0.25 s. Estimate the induced emf and current.",
        options: [
          "1.9 × 10^-3 V; 0.95 mA",
          "3.8 × 10^-3 V; 1.9 mA",
          "7.6 × 10^-3 V; 3.8 mA",
          "0 V; 0 A",
        ],
        correct: "B",
        topic: "Faraday's Law of Induction",
        explanation:
          "ΔΦ = BA cos 0° - BA cos 180° = 2BA = 6π × 10^-7 Wb. ε = N ΔΦ/Δt = 500 × 6π×10^-7 / 0.25 ≈ 3.8 × 10^-3 V; I = ε/2 = 1.9 mA (NCERT Example 6.3).",
      },
      {
        text: "Lenz's law states that the polarity of induced emf is such that it tends to produce a current which opposes the change in magnetic flux that produced it. Which fundamental law of physics does Lenz's law uphold?",
        options: [
          "Conservation of charge",
          "Conservation of energy (otherwise a magnet would accelerate endlessly into a coil, creating a perpetual-motion machine)",
          "Conservation of mass",
          "Gauss's law",
        ],
        correct: "B",
        topic: "Lenz's Law & Conservation of Energy",
        explanation:
          "Because the induced current opposes the motion of the magnet, external mechanical work must be done, which appears as Joule heat (NCERT Section 6.5).",
      },
      {
        text: "When the North pole of a bar magnet is pushed towards a closed coil, what is the direction of induced current as viewed by an observer on the side of the magnet?",
        options: [
          "Clockwise (creating a South pole)",
          "Counter-clockwise (creating a North pole to repel the approaching North pole)",
          "Zero current",
          "Alternating every millisecond",
        ],
        correct: "B",
        topic: "Lenz's Law & Conservation of Energy",
        explanation:
          "To oppose the increasing flux from the approaching N-pole, the near face of the coil develops N-polarity (counter-clockwise current).",
      },
      {
        text: "A rectangular loop and a circular loop are moving out of a uniform normal magnetic field region to a field-free region with constant velocity v. In which loop is the induced emf constant during passage out?",
        options: [
          "Circular loop only",
          "Rectangular loop only (since rate of change of area dA/dt = lv is constant)",
          "Both loops",
          "Neither loop",
        ],
        correct: "B",
        topic: "Lenz's Law & Conservation of Energy",
        explanation:
          "For a rectangular loop leaving at constant v, width l is constant so dA/dt = lv is constant; for a circle the chord width varies (NCERT Example 6.5c).",
      },
      {
        text: "A straight conductor PQ of length l moves perpendicular to a uniform magnetic field B with velocity v. What is the motional emf induced across its ends?",
        options: [
          "B l / v",
          "B l v",
          "B v / l",
          "(1/2) B l v^2",
        ],
        correct: "B",
        topic: "Motional EMF",
        explanation:
          "ε = -dΦ_B/dt = Blv (also derivable from Lorentz force work W/q = qvBl/q = Blv) (Eq. 6.5).",
      },
      {
        text: "A metallic rod of length 1 m is rotated at 50 rev/s about one end hinged at the centre of a circular metallic ring of radius 1 m in a uniform axial field B = 1 T. What is the emf between the centre and the ring?",
        options: [
          "314 V",
          "157 V",
          "78.5 V",
          "50 V",
        ],
        correct: "B",
        topic: "Motional EMF",
        explanation:
          "ε = (1/2) B ω R^2 = (1/2) × 1.0 × (2π × 50) × 1^2 = 50π ≈ 157 V (NCERT Example 6.6).",
      },
      {
        text: "A wheel with 10 metallic spokes each 0.5 m long rotates at 120 rev/min normal to Earth's horizontal field H_E = 0.4 G (0.4 × 10^-4 T). What is the induced emf between axle and rim?",
        options: [
          "6.28 × 10^-4 V",
          "6.28 × 10^-5 V (number of spokes is immaterial as emfs are in parallel)",
          "6.28 × 10^-6 V",
          "0 V",
        ],
        correct: "B",
        topic: "Motional EMF",
        explanation:
          "120 rev/min = 2 rev/s => ω = 4π rad/s. ε = (1/2) ω B R^2 = 0.5 × 4π × 0.4×10^-4 × (0.5)^2 = 6.28 × 10^-5 V; parallel spokes keep the same emf (NCERT Example 6.7).",
      },
      {
        text: "A rectangular wire loop of sides 8 cm and 2 cm with a small cut moves out of a uniform normal field B = 0.3 T at velocity 1 cm/s. What is the emf developed and how long does it last when moving normal to the LONGER (8 cm) side?",
        options: [
          "2.4 × 10^-4 V; 2 s",
          "0.6 × 10^-4 V; 8 s",
          "2.4 × 10^-4 V; 8 s",
          "1.2 × 10^-4 V; 4 s",
        ],
        correct: "A",
        topic: "Motional EMF",
        explanation:
          "Moving normal to the 8 cm side: l = 0.08 m, distance = 0.02 m. ε = Blv = 0.3 × 0.08 × 0.01 = 2.4 × 10^-4 V; duration t = 2 cm / (1 cm/s) = 2 s (NCERT Exercise 6.4a).",
      },
      {
        text: "A horizontal straight wire 10 m long extending east-west falls with speed 5.0 m/s at right angles to Earth's horizontal magnetic field 0.30 × 10^-4 Wb/m^2 (south to north). What is the instantaneous induced emf?",
        options: [
          "1.5 × 10^-3 V (with West end at higher potential)",
          "1.5 × 10^-3 V (with East end at higher potential)",
          "0 V",
          "3.0 × 10^-3 V",
        ],
        correct: "A",
        topic: "Motional EMF",
        explanation:
          "ε = Blv = 0.30×10^-4 × 10 × 5.0 = 1.5 × 10^-3 V. By Lorentz force (or Fleming's right-hand rule), positive charge is pushed West, so West end is at higher potential (NCERT Exercise 6.6).",
      },
      {
        text: "When a stationary conductor is placed in a time-varying magnetic field (v = 0, so magnetic Lorentz force q(v × B) = 0), what causes the induced current?",
        options: [
          "Static charges on the magnet",
          "A time-varying magnetic field generates a non-conservative electric field E that exerts force qE on stationary charges",
          "Gravity",
          "Magnetic monopoles",
        ],
        correct: "B",
        topic: "Motional EMF",
        explanation:
          "NCERT Section 6.6: A time-varying magnetic field generates an electric field (different from electrostatic fields of static charges), exerting force F = qE.",
      },
      {
        text: "A closed loop moves normal to the constant electric field between the plates of a large capacitor. Is a current induced (i) wholly inside, or (ii) partially outside the plates?",
        options: [
          "Yes in (i) only",
          "Yes in (ii) only",
          "No current is induced in either case (changing electric flux does not induce current by Faraday's law)",
          "Yes in both cases",
        ],
        correct: "C",
        topic: "Faraday's Law of Induction",
        explanation:
          "Current is induced only by changing MAGNETIC flux, not changing electric flux in a loop (NCERT Example 6.5b).",
      },
      {
        text: "In Faraday's law ε = -N dΦ_B/dt, what does Φ_B represent?",
        options: [
          "Total flux through all N turns combined",
          "Magnetic flux linked with one turn of the closely wound coil",
          "Current in the coil",
          "Self-inductance of the coil",
        ],
        correct: "B",
        topic: "Faraday's Law of Induction",
        explanation:
          "Φ_B is the flux through a single turn, so NΦ_B is the total flux linkage (Eq. 6.4).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c6-t2",
      slug: "class-12-physics-ch6-inductance-mutual-self-magnetic-energy",
      title: "Electromagnetic Induction: Mutual & Self-Inductance & Magnetic Energy",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering flux linkage, mutual inductance of co-axial solenoids & concentric coils, self-inductance of a solenoid, back emf, and magnetic energy density B^2 / (2μ_0) (NCERT Class 12 Physics Ch 6).",
      topics: [
        "Inductance & Dimensions",
        "Mutual Inductance (M_12 = M_21)",
        "Self-Inductance & Back EMF",
        "Magnetic Energy & Energy Density",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 6", "Inductance", "Magnetic Energy"],
    },
    [
      {
        text: "What are the SI unit and dimensional formula of inductance (self or mutual)?",
        options: [
          "Weber (Wb); [M L^2 T^-2 A^-1]",
          "Henry (H); [M L^2 T^-2 A^-2]",
          "Tesla (T); [M T^-2 A^-1]",
          "Farad (F); [M^-1 L^-2 T^4 A^2]",
        ],
        correct: "B",
        topic: "Inductance & Dimensions",
        explanation:
          "Inductance L = NΦ_B / I has SI unit henry (H) and dimensions [M L^2 T^-2 A^-2] (NCERT Section 6.7).",
      },
      {
        text: "What does inductance depend on, analogous to how capacitance depends on plate area, separation, and dielectric constant?",
        options: [
          "Only on the current I flowing through the coil",
          "Only on the geometry of the coil and intrinsic material properties (permeability μ_r) of the medium",
          "Only on the battery voltage",
          "Only on the resistance of the wire",
        ],
        correct: "B",
        topic: "Inductance & Dimensions",
        explanation:
          "Like capacitance, inductance depends only on coil geometry and intrinsic magnetic permeability of the core/medium.",
      },
      {
        text: "For two long co-axial solenoids of length l, inner radius r_1, turns per unit length n_1 and n_2, filled with air, what is their mutual inductance M = M_12 = M_21?",
        options: [
          "μ_0 n_1 n_2 π r_2^2 l",
          "μ_0 n_1 n_2 π r_1^2 l",
          "μ_0 n_1^2 π r_1^2 l",
          "μ_0 n_1 n_2 / (π r_1^2 l)",
        ],
        correct: "B",
        topic: "Mutual Inductance (M_12 = M_21)",
        explanation:
          "Since flux is confined to the inner solenoid of radius r_1, M = μ_0 n_1 n_2 π r_1^2 l (Eq. 6.9, 6.11). With a medium of μ_r, multiply by μ_r.",
      },
      {
        text: "Two concentric co-axial circular coils of radii r_1 and r_2 (r_1 << r_2) have coinciding centres. What is the mutual inductance M of the arrangement?",
        options: [
          "μ_0 π r_2^2 / (2 r_1)",
          "μ_0 π r_1^2 / (2 r_2)",
          "μ_0 π r_1 r_2 / 2",
          "μ_0 r_1^2 / (2 r_2)",
        ],
        correct: "B",
        topic: "Mutual Inductance (M_12 = M_21)",
        explanation:
          "Field at centre due to outer coil B_2 = μ_0 I_2 / (2r_2); flux through inner coil Φ_1 = πr_1^2 B_2 => M = μ_0 π r_1^2 / (2 r_2) (NCERT Example 6.8).",
      },
      {
        text: "A pair of adjacent coils has a mutual inductance of 1.5 H. If the current in one coil changes from 0 to 20 A in 0.5 s, what is the change of flux linkage with the other coil?",
        options: [
          "60 Wb",
          "30 Wb",
          "15 Wb",
          "10 Wb",
        ],
        correct: "B",
        topic: "Mutual Inductance (M_12 = M_21)",
        explanation:
          "Δ(NΦ) = M ΔI = 1.5 × (20 - 0) = 30 Wb (NCERT Exercise 6.8).",
      },
      {
        text: "What is the self-inductance L of a long solenoid of length l, cross-sectional area A, and n turns per unit length, filled with a core of relative permeability μ_r?",
        options: [
          "L = μ_r μ_0 n A l",
          "L = μ_r μ_0 n^2 A l",
          "L = μ_0 n^2 A / l",
          "L = μ_r μ_0 n^2 l / A",
        ],
        correct: "B",
        topic: "Self-Inductance & Back EMF",
        explanation:
          "L = μ_r μ_0 n^2 A l (Eq. 6.16).",
      },
      {
        text: "Why is self-inductance L called the 'electrical inertia' (electromagnetic analogue of mass m in mechanics)?",
        options: [
          "Because L depends on the mass of copper",
          "Because self-induced back emf ε = -L (dI/dt) opposes any growth or decay of current in the circuit, and magnetic energy (1/2)LI^2 mirrors kinetic energy (1/2)mv^2",
          "Because inductors have infinite resistance",
          "Because L is measured in kilograms",
        ],
        correct: "B",
        topic: "Self-Inductance & Back EMF",
        explanation:
          "L plays the role of inertia against changes in current, and W = (1/2)LI^2 is analogous to (1/2)mv^2 (NCERT Section 6.7.2).",
      },
      {
        text: "Current in a circuit falls from 5.0 A to 0.0 A in 0.1 s. If an average emf of 200 V is induced, what is the self-inductance of the circuit?",
        options: [
          "2 H",
          "4 H",
          "10 H",
          "0.4 H",
        ],
        correct: "B",
        topic: "Self-Inductance & Back EMF",
        explanation:
          "|ε| = L |ΔI / Δt| => 200 = L × (5.0 / 0.1) = 50 L => L = 4 H (NCERT Exercise 6.7).",
      },
      {
        text: "What is the magnetic energy per unit volume (energy density u_B) in a region where a magnetic field B exists?",
        options: [
          "(1/2) μ_0 B^2",
          "B^2 / (2 μ_0)",
          "B / (2 μ_0)",
          "2 μ_0 B^2",
        ],
        correct: "B",
        topic: "Magnetic Energy & Energy Density",
        explanation:
          "u_B = B^2 / (2 μ_0) (Eq. 6.18), analogous to electrostatic energy density u_E = (1/2) ε_0 E^2.",
      },
      {
        text: "Why can sensitive electrical instruments in the vicinity of an electromagnet be damaged when the electromagnet is turned on or off?",
        options: [
          "Because the electromagnet heats the air",
          "Because rapid change in magnetic flux induces large emfs and currents in nearby circuits when switched on or off",
          "Because electromagnets emit X-rays",
          "Because static charges leak into them",
        ],
        correct: "B",
        topic: "Self-Inductance & Back EMF",
        explanation:
          "Footnote (NCERT p. 157): Rapidly changing flux during switching induces large emfs/currents in nearby instruments.",
      },
      {
        text: "When currents I_1 and I_2 flow simultaneously in two nearby coils of self-inductances L_1, L_2 and mutual inductance M_12, the induced emf ε_1 in coil 1 is:",
        options: [
          "ε_1 = -L_1 (dI_1/dt) - M_12 (dI_2/dt)",
          "ε_1 = -L_1 (dI_2/dt) - M_12 (dI_1/dt)",
          "ε_1 = -(L_1 + M_12)(I_1 + I_2)",
          "ε_1 = -L_1 (dI_1/dt)",
        ],
        correct: "A",
        topic: "Mutual Inductance (M_12 = M_21)",
        explanation:
          "Total flux linkage N_1 Φ_1 = L_1 I_1 + M_12 I_2, so differentiating gives ε_1 = -L_1 (dI_1/dt) - M_12 (dI_2/dt) (NCERT Section 6.7.2).",
      },
      {
        text: "A long solenoid with 15 turns per cm has a small loop of area 2.0 cm^2 placed inside it normal to its axis. If current changes steadily from 2.0 A to 4.0 A in 0.1 s, what is the induced emf in the small loop?",
        options: [
          "7.5 × 10^-6 V",
          "7.5 × 10^-5 V",
          "3.8 × 10^-6 V",
          "1.5 × 10^-5 V",
        ],
        correct: "A",
        topic: "Mutual Inductance (M_12 = M_21)",
        explanation:
          "n = 1500 m^-1, A = 2×10^-4 m^2, ΔI/Δt = 20 A/s. ε = μ_0 n A (ΔI/Δt) = 4π×10^-7 × 1500 × 2×10^-4 × 20 ≈ 7.54 × 10^-6 V (NCERT Exercise 6.3).",
      },
      {
        text: "How much magnetic energy is stored in an inductor of 2 H carrying a steady current of 3 A?",
        options: [
          "6 J",
          "9 J",
          "18 J",
          "3 J",
        ],
        correct: "B",
        topic: "Magnetic Energy & Energy Density",
        explanation:
          "W = (1/2) L I^2 = 0.5 × 2 × 3^2 = 9 J.",
      },
      {
        text: "Why is the equality M_12 = M_21 particularly useful when an inner solenoid is much shorter than an outer solenoid?",
        options: [
          "Because M_21 is easy to calculate",
          "Because M_12 is easy to calculate (inner solenoid sees uniform field of outer solenoid), whereas M_21 is very hard; M_12 = M_21 gives M_21 immediately",
          "Because both are zero",
          "Because edge effects make M_12 > M_21",
        ],
        correct: "B",
        topic: "Mutual Inductance (M_12 = M_21)",
        explanation:
          "NCERT Section 6.7.1 highlights that calculating flux linkage in the outer coil due to a short inner coil is very difficult, so M_21 = M_12 saves the day.",
      },
      {
        text: "A circular coil of 100 turns has self-inductance 20 mH. What is the magnetic flux through each turn when a current of 5 mA flows through it?",
        options: [
          "10^-6 Wb",
          "10^-4 Wb",
          "10^-2 Wb",
          "5 × 10^-5 Wb",
        ],
        correct: "A",
        topic: "Self-Inductance & Back EMF",
        explanation:
          "N Φ_B = L I => Φ_B = (20×10^-3 × 5×10^-3) / 100 = 10^-4 / 100 = 10^-6 Wb.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c6-t3",
      slug: "class-12-physics-ch6-ac-generator-flux-applications",
      title: "Electromagnetic Induction: AC Generator & Faraday's Law Applications",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering AC generator principle, slip rings & brushes, instantaneous & peak emf NBAω, commercial power generators, and Lenz's law loop problems (NCERT Class 12 Physics Ch 6).",
      topics: [
        "AC Generator Principle & Parts",
        "Instantaneous & Peak EMF (ε = NBAω sin ωt)",
        "Commercial Power Generation",
        "Lenz's Law & Deforming Loops",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 6", "AC Generator", "Faraday's Law"],
    },
    [
      {
        text: "What energy conversion does an AC generator perform, and who is credited with its development?",
        options: [
          "Electrical to mechanical energy; Thomas Edison",
          "Mechanical energy to electrical energy; Nikola Tesla",
          "Chemical to electrical energy; Volta",
          "Thermal to nuclear energy; Faraday",
        ],
        correct: "B",
        topic: "AC Generator Principle & Parts",
        explanation:
          "An AC generator converts mechanical energy into electrical energy using electromagnetic induction, credited to Nikola Tesla (NCERT Section 6.8).",
      },
      {
        text: "In a rotating-coil AC generator, how are the ends of the rotating armature coil connected to the stationary external circuit?",
        options: [
          "By fixed soldered wires",
          "By slip rings and carbon brushes",
          "By a Wheatstone bridge",
          "By a capacitor",
        ],
        correct: "B",
        topic: "AC Generator Principle & Parts",
        explanation:
          "Slip rings rotate with the coil and maintain sliding electrical contact with stationary carbon brushes (Fig. 6.13).",
      },
      {
        text: "When a coil of N turns and area A rotates at angular speed ω in a uniform magnetic field B (with θ = ωt = 0° at t = 0), what is the instantaneous induced emf ε?",
        options: [
          "ε = NBAω cos(ωt)",
          "ε = NBAω sin(ωt)",
          "ε = NBA cos(ωt)",
          "ε = NBA / ω sin(ωt)",
        ],
        correct: "B",
        topic: "Instantaneous & Peak EMF (ε = NBAω sin ωt)",
        explanation:
          "Φ_B = NBA cos(ωt), so ε = -dΦ_B/dt = NBAω sin(ωt) (Eq. 6.19).",
      },
      {
        text: "At what angles θ = ωt during the rotation of an AC generator coil does the induced emf reach its extremum (maximum magnitude ±ε_0)?",
        options: [
          "θ = 0° and 180° (when flux is maximum)",
          "θ = 90° and 270° (when the plane of the coil is parallel to B and rate of change of flux is greatest)",
          "θ = 45° and 135°",
          "θ = 0° and 360°",
        ],
        correct: "B",
        topic: "Instantaneous & Peak EMF (ε = NBAω sin ωt)",
        explanation:
          "sin(ωt) = ±1 at θ = 90° and 270°, where flux is zero but dΦ_B/dt is maximum (Fig. 6.14).",
      },
      {
        text: "Kamla pedals a stationary bicycle attached to a 100-turn coil of area 0.10 m^2 rotating at 0.5 rev/s in a uniform magnetic field of 0.01 T perpendicular to the rotation axis. What is the maximum voltage generated?",
        options: [
          "0.314 V",
          "0.628 V",
          "3.14 V",
          "0.157 V",
        ],
        correct: "A",
        topic: "Instantaneous & Peak EMF (ε = NBAω sin ωt)",
        explanation:
          "ε_0 = NBA (2πν) = 100 × 0.01 × 0.10 × 2 × 3.14 × 0.5 = 0.314 V (NCERT Example 6.10).",
      },
      {
        text: "What is the standard frequency of rotation (mains ac frequency) in commercial power generators in India versus the USA?",
        options: [
          "60 Hz in India; 50 Hz in USA",
          "50 Hz in India; 60 Hz in USA",
          "100 Hz in India; 50 Hz in USA",
          "50 Hz in both",
        ],
        correct: "B",
        topic: "Commercial Power Generation",
        explanation:
          "NCERT Section 6.8 notes 50 Hz in India and 60 Hz in countries such as the USA.",
      },
      {
        text: "In most modern commercial generators (producing up to ~500 MW), which part is held stationary and which part is rotated?",
        options: [
          "Electromagnets are stationary and armature coils rotate",
          "The armature coils are held stationary and it is the electromagnets that are rotated",
          "Both are stationary",
          "Both rotate in opposite directions",
        ],
        correct: "B",
        topic: "Commercial Power Generation",
        explanation:
          "In large commercial generators, the heavy high-voltage coils are stationary (stator) while the electromagnets rotate (rotor).",
      },
      {
        text: "A wire of irregular shape placed in a magnetic field directed INTO the page (×) is deformed into a circular shape (increasing its enclosed area). By Lenz's law, what is the direction of induced current?",
        options: [
          "Clockwise",
          "Anticlockwise (to produce an outward field opposing the increase in inward flux)",
          "Zero current",
          "Alternating",
        ],
        correct: "B",
        topic: "Lenz's Law & Deforming Loops",
        explanation:
          "Area increases => inward (×) flux increases => induced current opposes this by producing outward (⊙) flux, which is anticlockwise (NCERT Exercise 6.2a).",
      },
      {
        text: "A circular loop placed in a magnetic field directed OUT of the page (⊙) is deformed into a narrow straight wire (decreasing its enclosed area to zero). What is the direction of induced current?",
        options: [
          "Clockwise",
          "Anticlockwise (to support/maintain the decreasing outward flux)",
          "Zero current",
          "Only along the straight wire",
        ],
        correct: "B",
        topic: "Lenz's Law & Deforming Loops",
        explanation:
          "Area decreases => outward (⊙) flux decreases => induced current opposes the decrease by producing outward (⊙) flux, which is anticlockwise (NCERT Exercise 6.2b).",
      },
      {
        text: "In Fig. 6.9, a capacitor (top plate A, bottom plate B) is connected in a loop facing two bar magnets moving towards the loop from left (N-pole facing right) and right (S-pole facing left). Wait: in NCERT Fig. 6.9, left magnet moves right with N-pole facing loop, right magnet moves left with S-pole facing loop. What is the polarity of plate A?",
        options: [
          "Negative with respect to plate B",
          "Positive with respect to plate B",
          "Zero charge on both plates",
          "Alternating continuously",
        ],
        correct: "B",
        topic: "Lenz's Law & Deforming Loops",
        explanation:
          "As stated in NCERT Example 6.5(d), plate 'A' acquires positive polarity with respect to plate 'B'.",
      },
      {
        text: "A horizontal straight loop has a vertical current-carrying wire passing through its centre with current I directed upwards and DECREASING at a steady rate (NCERT Fig. 6.15f). What is the induced current in the horizontal loop?",
        options: [
          "Clockwise",
          "Anticlockwise",
          "No induced current (since B due to the wire lies in the plane of the loop, so magnetic flux through the loop is zero)",
          "Vertical",
        ],
        correct: "C",
        topic: "Lenz's Law & Deforming Loops",
        explanation:
          "Magnetic field lines around the vertical wire are concentric circles lying in the horizontal plane of the loop, so Φ_B = 0 at all times and no emf is induced (NCERT Exercise 6.1f).",
      },
      {
        text: "In an AC generator, if the angular speed ω of the coil is doubled while keeping N, B, and A constant, what happens to the peak emf ε_0 and frequency?",
        options: [
          "Both remain unchanged",
          "Both double",
          "Peak emf doubles, frequency halves",
          "Peak emf quadruples, frequency doubles",
        ],
        correct: "B",
        topic: "Instantaneous & Peak EMF (ε = NBAω sin ωt)",
        explanation:
          "ε_0 = NBAω and ν = ω/(2π), so doubling ω doubles both peak emf and frequency.",
      },
      {
        text: "What are the three main types of commercial power generators classified by the mechanical energy source rotating the armature?",
        options: [
          "Solar, wind, and chemical",
          "Hydro-electric (falling water), thermal (steam from coal/other sources), and nuclear power generators",
          "Electrostatic, capacitive, and inductive",
          "Galvanic, voltaic, and dry-cell",
        ],
        correct: "B",
        topic: "Commercial Power Generation",
        explanation:
          "NCERT Section 6.8 lists hydro-electric, thermal, and nuclear power generators.",
      },
      {
        text: "When a rectangular loop moves completely INSIDE a uniform magnetic field region (without crossing the boundary), what is the induced current in it?",
        options: [
          "Constant non-zero current",
          "Zero, because magnetic flux through the loop is not changing",
          "Maximum current",
          "Proportional to velocity v",
        ],
        correct: "B",
        topic: "Lenz's Law & Deforming Loops",
        explanation:
          "While wholly inside a uniform field, Φ_B = BA is constant so dΦ_B/dt = 0 and no current is induced (NCERT Example 6.4).",
      },
      {
        text: "In a rotating coil AC generator, at t = 0 when the plane of the coil is perpendicular to B (θ = 0°), the magnetic flux is _____ and the induced emf is _____.",
        options: [
          "Zero; Maximum",
          "Maximum (BA); Zero",
          "Zero; Zero",
          "Maximum; Maximum",
        ],
        correct: "B",
        topic: "Instantaneous & Peak EMF (ε = NBAω sin ωt)",
        explanation:
          "At θ = 0°, Φ_B = BA cos 0° = BA (maximum), while ε = NBAω sin 0° = 0.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "phy12-c6-ch",
      slug: "class-12-physics-ch6-electromagnetic-induction-complete-test",
      title: "Chapter 6 Complete Test: Electromagnetic Induction",
      difficulty: "Intermediate",
      durationMinutes: 40,
      description:
        "Comprehensive 25-question chapter test covering Faraday's & Henry's experiments, magnetic flux, Faraday's law, Lenz's law, motional emf, mutual & self-inductance, magnetic energy, and AC generator (NCERT Class 12 Physics Ch 6).",
      topics: [
        "Magnetic Flux & Faraday's Law",
        "Lenz's Law & Motional EMF",
        "Mutual & Self-Inductance",
        "Magnetic Energy & AC Generator",
      ],
      tags: ["Class 12", "Physics", "NCERT", "Chapter 6", "Chapter Test", "EMI"],
    },
    [
      {
        text: "Who independently discovered electromagnetic induction in the USA around 1830, alongside Michael Faraday in England?",
        options: [
          "Andre Ampere",
          "Joseph Henry",
          "Heinrich Lenz",
          "Hans Christian Oersted",
        ],
        correct: "B",
        topic: "Magnetic Flux & Faraday's Law",
        explanation:
          "Joseph Henry (1797–1878) independently discovered self-induction and electromagnetic induction in the USA; the unit of inductance (henry) is named after him.",
      },
      {
        text: "Magnetic flux Φ_B = B · A = BA cosθ is a _____ quantity with SI unit _____.",
        options: [
          "Vector; tesla",
          "Scalar; weber (Wb = T m^2)",
          "Vector; weber",
          "Scalar; henry",
        ],
        correct: "B",
        topic: "Magnetic Flux & Faraday's Law",
        explanation:
          "Magnetic flux is a scalar dot product of B and A, measured in weber (Wb = T m^2).",
      },
      {
        text: "In Faraday's Experiment 6.1, what happens when the bar magnet is held stationary near coil C_1?",
        options: [
          "Galvanometer shows a steady deflection",
          "Galvanometer shows zero deflection (no induced current)",
          "Galvanometer oscillates rapidly",
          "Current reverses direction",
        ],
        correct: "B",
        topic: "Magnetic Flux & Faraday's Law",
        explanation:
          "Relative motion (or changing flux) is required; when stationary, dΦ_B/dt = 0 and deflection is zero.",
      },
      {
        text: "Which of the following ways can change the magnetic flux Φ_B = BA cosθ through a coil to induce an emf?",
        options: [
          "Varying magnetic field B with time",
          "Changing the area A (shrinking or stretching the coil)",
          "Rotating the coil so the angle θ between B and A changes",
          "All of the above",
        ],
        correct: "D",
        topic: "Magnetic Flux & Faraday's Law",
        explanation:
          "Flux Φ_B = BA cosθ changes whenever any of B, A, or θ varies with time (NCERT Section 6.4).",
      },
      {
        text: "In Lenz's law, if the North pole of a magnet is pulled AWAY from a closed coil, what polarity develops on the face of the coil nearest to the magnet?",
        options: [
          "North polarity (repelling the magnet)",
          "South polarity (clockwise current, attracting the receding N-pole to oppose the decrease in flux)",
          "No polarity",
          "Alternating polarity",
        ],
        correct: "B",
        topic: "Lenz's Law & Motional EMF",
        explanation:
          "To oppose the decrease in flux as the N-pole moves away, the near face becomes a South pole (clockwise current) to attract it back.",
      },
      {
        text: "A rectangular wire loop of sides 8 cm and 2 cm with a small cut moves out of a uniform normal field B = 0.3 T at 1 cm/s. What is the emf and duration when moving normal to the SHORTER (2 cm) side?",
        options: [
          "2.4 × 10^-4 V; 2 s",
          "0.6 × 10^-4 V; 8 s",
          "0.6 × 10^-4 V; 2 s",
          "2.4 × 10^-4 V; 8 s",
        ],
        correct: "B",
        topic: "Lenz's Law & Motional EMF",
        explanation:
          "Moving normal to 2 cm side: l = 0.02 m, distance = 8 cm. ε = 0.3 × 0.02 × 0.01 = 0.6 × 10^-4 V; t = 8 cm / (1 cm/s) = 8 s (NCERT Exercise 6.4b).",
      },
      {
        text: "A 1.0 m long metallic rod is rotated with angular frequency 400 rad/s about an axis normal to the rod through one end, in a uniform axial magnetic field of 0.5 T. What is the emf between the centre and the ring?",
        options: [
          "200 V",
          "100 V",
          "50 V",
          "400 V",
        ],
        correct: "B",
        topic: "Lenz's Law & Motional EMF",
        explanation:
          "ε = (1/2) B ω R^2 = 0.5 × 0.5 × 400 × (1.0)^2 = 100 V (NCERT Exercise 6.5).",
      },
      {
        text: "Why do moving charges in a static magnetic field and stationary charges in a time-varying magnetic field yield symmetric results for Faraday's law?",
        options: [
          "Because magnetic fields are always zero",
          "It reflects the principle of relativity (switching reference frames transforms a changing B-field into an induced E-field)",
          "Because Lenz's law only works in vacuum",
          "Because conductors have zero mass",
        ],
        correct: "B",
        topic: "Lenz's Law & Motional EMF",
        explanation:
          "Points to Ponder #3 (NCERT Ch 6): This symmetry hints at the principle of relativity.",
      },
      {
        text: "What is the formula for flux linkage of a closely wound coil of N turns?",
        options: [
          "Φ_B / N",
          "N Φ_B",
          "N / Φ_B",
          "N^2 Φ_B",
        ],
        correct: "B",
        topic: "Mutual & Self-Inductance",
        explanation:
          "When flux Φ_B links each of the N turns, total flux linkage is N Φ_B = L I.",
      },
      {
        text: "If an iron rod is inserted along the axis of two stationary coils C_1 and C_2 in Experiment 6.3, what happens to the galvanometer deflection when the key is pressed?",
        options: [
          "It decreases to zero",
          "It increases dramatically (because the iron core has high μ_r, greatly increasing mutual inductance M)",
          "It stays the same",
          "It reverses direction",
        ],
        correct: "B",
        topic: "Mutual & Self-Inductance",
        explanation:
          "Soft iron increases permeability by μ_r, dramatically boosting magnetic flux and induced deflection (NCERT Section 6.2 & Example 6.1a).",
      },
      {
        text: "Mutual inductance M between two coils depends on:",
        options: [
          "Their geometry, number of turns, medium permeability, separation, and relative orientation",
          "Only the current in coil 1",
          "Only the resistance of coil 2",
          "Only time",
        ],
        correct: "A",
        topic: "Mutual & Self-Inductance",
        explanation:
          "NCERT Section 6.7.1 notes mutual inductance depends on coil geometry, medium, separation, and relative orientation.",
      },
      {
        text: "What is the self-induced emf in a coil of self-inductance L when current I varies with time?",
        options: [
          "ε = L I",
          "ε = -L (dI / dt)",
          "ε = (1/2) L I^2",
          "ε = -L / (dI / dt)",
        ],
        correct: "B",
        topic: "Mutual & Self-Inductance",
        explanation:
          "From NΦ_B = LI and Faraday's law, ε = -d(NΦ_B)/dt = -L(dI/dt) (Eq. 6.14).",
      },
      {
        text: "What is the work done against back emf in establishing a current I in a pure inductor of self-inductance L?",
        options: [
          "L I",
          "(1/2) L I^2",
          "L I^2",
          "(1/2) L^2 I",
        ],
        correct: "B",
        topic: "Magnetic Energy & AC Generator",
        explanation:
          "W = ∫_0^I L I dI = (1/2) L I^2, stored as magnetic potential energy (Eq. 6.17).",
      },
      {
        text: "If the number of turns per unit length n of a long solenoid is doubled while keeping length l and area A fixed, its self-inductance L becomes:",
        options: [
          "2 L",
          "4 L",
          "L / 2",
          "8 L",
        ],
        correct: "B",
        topic: "Mutual & Self-Inductance",
        explanation:
          "Since L = μ_0 n^2 A l, doubling n increases L by 2^2 = 4 times.",
      },
      {
        text: "Comparing magnetic energy density u_B = B^2/(2μ_0) in a solenoid with electrostatic energy density u_E = (1/2)ε_0 E^2 in a capacitor, both are proportional to:",
        options: [
          "The first power of the field strength",
          "The square of the field strength",
          "The volume of the universe",
          "The inverse of the field strength",
        ],
        correct: "B",
        topic: "Magnetic Energy & AC Generator",
        explanation:
          "Both energy densities are proportional to the square of the respective field strengths (NCERT Example 6.9).",
      },
      {
        text: "In an AC generator, if the coil rotates with frequency ν revolutions per second, the instantaneous emf is ε = ε_0 sin(2πνt), where peak emf ε_0 equals:",
        options: [
          "N B A ν",
          "2π ν N B A",
          "N B A / (2π ν)",
          "N B / (A ν)",
        ],
        correct: "B",
        topic: "Magnetic Energy & AC Generator",
        explanation:
          "ε_0 = N B A ω = N B A (2π ν) (Eqs. 6.19–6.21).",
      },
      {
        text: "In Faraday's Experiment 6.1, if the bar magnet is moved towards coil C_1 FASTER, what happens to the galvanometer deflection?",
        options: [
          "It decreases",
          "It becomes larger (greater rate of change of flux gives larger induced emf/current)",
          "It stays the same",
          "It becomes zero",
        ],
        correct: "B",
        topic: "Magnetic Flux & Faraday's Law",
        explanation:
          "Induced emf ε = -dΦ_B/dt is proportional to how fast the flux changes, so faster relative motion produces larger deflection.",
      },
      {
        text: "How can we demonstrate the presence of an induced current in Faraday's Experiment 6.2 in the absence of a galvanometer?",
        options: [
          "Connect a plastic rod",
          "Replace the galvanometer by a small torch bulb; relative motion between the coils causes the bulb to glow",
          "Use an open switch only",
          "It cannot be demonstrated without a galvanometer",
        ],
        correct: "B",
        topic: "Magnetic Flux & Faraday's Law",
        explanation:
          "NCERT Example 6.1b suggests replacing the galvanometer with a small torch bulb.",
      },
      {
        text: "Why did Earth's steady magnetic field NOT induce any emf in the stationary vertical square loop of Example 6.2 while the 0.10 T field was reduced to zero?",
        options: [
          "Because Earth's field has zero flux through the loop",
          "Because Earth's field is steady (constant in time during the experiment), so dΦ_Earth/dt = 0",
          "Because Earth's field is electric",
          "Because the loop is made of copper",
        ],
        correct: "B",
        topic: "Magnetic Flux & Faraday's Law",
        explanation:
          "Only changing magnetic flux induces an emf; a steady background field contributes zero dΦ/dt (NCERT Example 6.2).",
      },
      {
        text: "In an open circuit (broken loop) subjected to a changing magnetic flux, what happens?",
        options: [
          "Neither emf nor current is induced",
          "An emf is still induced across the open ends of the circuit (though no current flows)",
          "A continuous current flows through air",
          "Self-inductance becomes infinite",
        ],
        correct: "B",
        topic: "Lenz's Law & Motional EMF",
        explanation:
          "Faraday's law gives an induced emf across the open ends even when the circuit is open and current is zero (NCERT Section 6.5 & Exercise 6.4).",
      },
      {
        text: "Two coils have mutual inductance M = 0.5 H. If current in coil 1 changes at 10 A/s, what is the magnitude of induced emf in coil 2?",
        options: [
          "20 V",
          "5 V",
          "0.05 V",
          "10 V",
        ],
        correct: "B",
        topic: "Mutual & Self-Inductance",
        explanation:
          "|ε_2| = M |dI_1/dt| = 0.5 × 10 = 5 V.",
      },
      {
        text: "What is the dimensional formula of EMF ε?",
        options: [
          "[M L^2 T^-2 A^-1]",
          "[M L^2 T^-3 A^-1]",
          "[M L^2 T^-2 A^-2]",
          "[M T^-2 A^-1]",
        ],
        correct: "B",
        topic: "Magnetic Flux & Faraday's Law",
        explanation:
          "EMF is work per unit charge: [M L^2 T^-2] / [A T] = [M L^2 T^-3 A^-1] (Table p. 174).",
      },
      {
        text: "In Fig. 6.15(a), a bar magnet with S-pole on the left and N-pole on the right moves left towards a solenoid coil (p-q-r). Using Lenz's law, the induced current in the coil flows so that the right face of the coil becomes:",
        options: [
          "North pole",
          "South pole (opposing the approaching S-pole)",
          "Unmagnetised",
          "Positive charge",
        ],
        correct: "B",
        topic: "Lenz's Law & Deforming Loops",
        explanation:
          "To repel the approaching S-pole of the bar magnet, the near (right) face of the coil develops S-polarity (NCERT Exercise 6.1a).",
      },
      {
        text: "What is the typical output capacity of a modern commercial AC generator mentioned in NCERT Section 6.8?",
        options: [
          "100 W",
          "100 MW to 500 MW",
          "1 kW",
          "10^12 W",
        ],
        correct: "B",
        topic: "Magnetic Energy & AC Generator",
        explanation:
          "NCERT Section 6.8 mentions typical output 100 MW and modern generators up to 500 MW.",
      },
      {
        text: "If an AC generator coil of 50 turns, area 0.2 m^2, rotates at 50 Hz in a magnetic field of 0.1 T, what is the peak emf generated? (Take π ≈ 3.14)",
        options: [
          "31.4 V",
          "314 V",
          "157 V",
          "628 V",
        ],
        correct: "B",
        topic: "Magnetic Energy & AC Generator",
        explanation:
          "ε_0 = N B A (2πν) = 50 × 0.1 × 0.2 × (2 × 3.14 × 50) = 1.0 × 314 = 314 V.",
      },
    ]
  ),
];
