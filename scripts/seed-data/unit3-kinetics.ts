import { buildSeedEntry, type SeedTestEntry } from "./types";

export const UNIT3_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "test-chem12-u3-t1",
      slug: "class-12-chem-u3-t1-rate-law-order-molecularity",
      title: "Class 12 Chemistry Unit 3 (Topic 1): Rate of Reaction, Order & Molecularity",
      difficulty: "Beginner",
      durationMinutes: 20,
      tags: ["Class 12 Chemistry", "Unit 3", "Chemical Kinetics", "Order & Molecularity", "Topic Test"],
      topics: [
        "Average & Instantaneous Rate of Reaction",
        "Factors Influencing Rate of Reaction",
        "Rate Law & Rate Constant (k)",
        "Order vs Molecularity & Units of k",
      ],
      description:
        "Topic test on NCERT Unit 3 (Chemical Kinetics) covering rate expressions, rate law determination, units of rate constant k, and differences between order and molecularity.",
    },
    [
      {
        text: "For the reaction 2N₂O₅(g) → 4NO₂(g) + O₂(g), the rate of reaction is correctly expressed as:",
        options: [
          "−d[N₂O₅]/dt = d[NO₂]/dt = d[O₂]/dt",
          "−½ d[N₂O₅]/dt = ¼ d[NO₂]/dt = d[O₂]/dt",
          "−2 d[N₂O₅]/dt = 4 d[NO₂]/dt = d[O₂]/dt",
          "d[N₂O₅]/dt = ¼ d[NO₂]/dt = d[O₂]/dt",
        ],
        correct: "B",
        topic: "Rate of Reaction",
        explanation:
          "Rate is obtained by dividing the rate of disappearance of reactants or appearance of products by their stoichiometric coefficients.",
      },
      {
        text: "For the reaction 2A + B → 3C, if the rate of disappearance of A is 0.4 mol L⁻¹ s⁻¹, what is the rate of appearance of C?",
        options: [
          "0.2 mol L⁻¹ s⁻¹",
          "0.4 mol L⁻¹ s⁻¹",
          "0.6 mol L⁻¹ s⁻¹",
          "0.8 mol L⁻¹ s⁻¹",
        ],
        correct: "C",
        topic: "Rate Stoichiometry",
        explanation:
          "Rate = −½ d[A]/dt = +⅓ d[C]/dt => d[C]/dt = (3/2) × 0.4 = 0.6 mol L⁻¹ s⁻¹.",
      },
      {
        text: "Which statement is TRUE about the order of a chemical reaction?",
        options: [
          "It is always a positive integer",
          "It is an experimental quantity and can be zero, fractional, or integer",
          "It is always equal to the sum of stoichiometric coefficients in the balanced equation",
          "It cannot be greater than 3",
        ],
        correct: "B",
        topic: "Order of Reaction",
        explanation:
          "Order of a reaction is determined experimentally from the rate law and can be 0, 1, 2, 3, or even a fraction.",
      },
      {
        text: "What is the SI-style unit of rate constant k for a zero-order reaction (concentration in mol L⁻¹, time in s)?",
        options: ["s⁻¹", "mol L⁻¹ s⁻¹", "L mol⁻¹ s⁻¹", "L² mol⁻² s⁻¹"],
        correct: "B",
        topic: "Units of Rate Constant",
        explanation:
          "General unit of k is (mol L⁻¹)^(1−n) s⁻¹. For n = 0, unit is mol L⁻¹ s⁻¹.",
      },
      {
        text: "Identify the reaction order from the rate constant k = 2.3 × 10⁻⁵ L mol⁻¹ s⁻¹.",
        options: ["Zero order", "First order", "Second order", "Third order"],
        correct: "C",
        topic: "Units of Rate Constant",
        explanation:
          "Units L mol⁻¹ s⁻¹ correspond to (mol L⁻¹)^(1−n) s⁻¹ with 1 − n = −1, giving n = 2 (second order).",
      },
      {
        text: "A reaction has rate law: Rate = k [A]^(1/2) [B]^(3/2). What is the overall order of the reaction?",
        options: ["1", "1.5", "2", "2.5"],
        correct: "C",
        topic: "Rate Law",
        explanation:
          "Overall order = sum of exponents in rate law = 1/2 + 3/2 = 2.",
      },
      {
        text: "Why are reactions with molecularity greater than three very rare?",
        options: [
          "Activation energy becomes negative",
          "Simultaneous collision of more than three molecules in proper orientation is extremely improbable",
          "Rate constant becomes infinite",
          "Thermodynamics forbids termolecular steps",
        ],
        correct: "B",
        topic: "Molecularity",
        explanation:
          "Probability of more than three molecules colliding simultaneously with sufficient energy and proper orientation is extremely low.",
      },
      {
        text: "Which of the following statements distinguishes molecularity from order of reaction?",
        options: [
          "Molecularity applies only to elementary reactions; order applies to both elementary and complex reactions",
          "Molecularity can be zero; order cannot be zero",
          "Order is purely theoretical; molecularity is experimental",
          "Molecularity can be fractional",
        ],
        correct: "A",
        topic: "Order vs Molecularity",
        explanation:
          "Molecularity is a theoretical property of an elementary step (always a positive integer ≥ 1), whereas order is experimental and applies to overall complex reactions too.",
      },
      {
        text: "In a complex reaction proceeding via multiple steps, the overall rate of reaction is controlled by:",
        options: [
          "The fastest step",
          "The slowest step (rate-determining step)",
          "The last step always",
          "The step with lowest activation energy",
        ],
        correct: "B",
        topic: "Complex Reactions",
        explanation:
          "The slowest elementary step in a reaction mechanism limits the overall rate and is called the rate-determining step.",
      },
      {
        text: "For the reaction 2X + Y → Z, doubling [X] increases rate 4 times and doubling [Y] keeps the rate unchanged. What is the rate law?",
        options: [
          "Rate = k [X][Y]",
          "Rate = k [X]²",
          "Rate = k [X]²[Y]",
          "Rate = k [X][Y]²",
        ],
        correct: "B",
        topic: "Rate Law Determination",
        explanation:
          "Rate ∝ [X]² (since 2² = 4) and independent of [Y] (order 0 in Y). Hence Rate = k [X]².",
      },
      {
        text: "If the concentration of a reactant A in a reaction with Rate = k [A]² is tripled, the rate of reaction increases by a factor of:",
        options: ["3", "6", "9", "27"],
        correct: "C",
        topic: "Rate Law",
        explanation:
          "Since order with respect to A is 2, tripling [A] changes rate by 3² = 9 times.",
      },
      {
        text: "In the decomposition of NH₃ on a hot platinum surface at high pressure, the order of reaction is:",
        options: ["First order", "Second order", "Zero order", "Fractional order (1.5)"],
        correct: "C",
        topic: "Zero-Order Reactions",
        explanation:
          "At high pressure, the Pt surface gets saturated with NH₃ molecules, so further increase in pressure does not change surface coverage; rate becomes independent of [NH₃] (zero order).",
      },
      {
        text: "For the reaction CHCl₃ + Cl₂ → CCl₄ + HCl, the experimental rate law is Rate = k [CHCl₃][Cl₂]^(1/2). What is the overall order?",
        options: ["1", "1.5", "2", "0.5"],
        correct: "B",
        topic: "Order of Reaction",
        explanation:
          "Overall order = 1 + 1/2 = 1.5 (three-halves order).",
      },
      {
        text: "Which of the following does NOT affect the rate constant (k) of a chemical reaction?",
        options: [
          "Temperature",
          "Presence of a catalyst",
          "Initial concentration of reactants",
          "Activation energy",
        ],
        correct: "C",
        topic: "Rate Constant",
        explanation:
          "Rate constant k depends on temperature, activation energy, and catalyst, but is independent of reactant concentrations.",
      },
      {
        text: "In a plot of concentration [R] vs time t, the instantaneous rate of reaction at time t is given by:",
        options: [
          "Area under the curve up to time t",
          "Negative of the slope of the tangent to the curve at time t",
          "Intercept on the y-axis",
          "Ratio [R]_0 / t",
        ],
        correct: "B",
        topic: "Instantaneous Rate",
        explanation:
          "r_inst = −d[R]/dt, which equals the negative slope of the tangent drawn to the [R] vs t curve at time t.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u3-t2",
      slug: "class-12-chem-u3-t2-integrated-rate-half-life",
      title: "Class 12 Chemistry Unit 3 (Topic 2): Integrated Rate Equations & Half-Life",
      difficulty: "Intermediate",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 3", "Integrated Rate Law", "Half-Life", "Topic Test"],
      topics: [
        "Zero-Order Integrated Rate Equation & Graph",
        "First-Order Integrated Rate Equation & Gas-Phase Kinetics",
        "Half-Life (t_1/2) Dependence on Initial Concentration",
        "Pseudo First-Order Reactions",
      ],
      description:
        "Practice zero-order and first-order integrated rate equations, half-life calculations, gas-phase pressure equations, and pseudo first-order hydrolysis.",
    },
    [
      {
        text: "The integrated rate equation for a zero-order reaction R → P is:",
        options: [
          "k = ([R]₀ − [R]) / t",
          "k = (2.303 / t) log([R]₀ / [R])",
          "k = (1 / t)(1/[R] − 1/[R]₀)",
          "k = ([R] − [R]₀) / t",
        ],
        correct: "A",
        topic: "Zero-Order Kinetics",
        explanation:
          "For zero order, −d[R]/dt = k, integrating gives [R] = −kt + [R]₀, so k = ([R]₀ − [R]) / t.",
      },
      {
        text: "For a zero-order reaction, a plot of [R] vs t is a straight line with slope and intercept equal to:",
        options: [
          "Slope = +k, Intercept = [R]₀",
          "Slope = −k, Intercept = [R]₀",
          "Slope = −k/2.303, Intercept = log[R]₀",
          "Slope = k, Intercept = 0",
        ],
        correct: "B",
        topic: "Zero-Order Graphs",
        explanation:
          "[R] = −kt + [R]₀ has the form y = mx + c with slope = −k and y-intercept = [R]₀.",
      },
      {
        text: "How does the half-life (t_1/2) of a zero-order reaction depend on initial concentration [R]₀?",
        options: [
          "Independent of [R]₀",
          "Directly proportional to [R]₀",
          "Inversely proportional to [R]₀",
          "Proportional to [R]₀²",
        ],
        correct: "B",
        topic: "Half-Life",
        explanation:
          "For zero order, t_1/2 = [R]₀ / (2k), so t_1/2 ∝ [R]₀.",
      },
      {
        text: "For a first-order reaction, the half-life t_1/2 is:",
        options: [
          "0.693 × k",
          "0.693 / k",
          "[R]₀ / (2k)",
          "1 / (k [R]₀)",
        ],
        correct: "B",
        topic: "First-Order Half-Life",
        explanation:
          "For first order, t_1/2 = ln(2)/k = 0.693 / k, which is completely independent of initial concentration [R]₀.",
      },
      {
        text: "A first-order reaction has a rate constant k = 1.15 × 10⁻³ s⁻¹. How long will 5 g of this reactant take to reduce to 3 g? (log(5/3) = 0.2218)",
        options: ["222 s", "444 s", "888 s", "111 s"],
        correct: "B",
        topic: "First-Order Numerical",
        explanation:
          "t = (2.303 / 1.15 × 10⁻³) log(5/3) = 2002.6 × 0.2218 ≈ 444 s.",
      },
      {
        text: "In a first-order reaction, the time required for 99.9% completion is approximately how many times its half-life (t_1/2)?",
        options: ["5 times", "10 times", "2 times", "100 times"],
        correct: "B",
        topic: "First-Order Kinetics",
        explanation:
          "t_99.9% = (2.303/k) log(100/0.1) = (2.303/k) × 3 = 6.909/k. Since t_1/2 = 0.693/k, t_99.9% ≈ 10 × t_1/2.",
      },
      {
        text: "Which linear plot confirms that a reaction follows first-order kinetics?",
        options: [
          "[R] vs t with negative slope",
          "log([R]₀ / [R]) vs t passing through the origin",
          "1/[R] vs t with positive slope",
          "t_1/2 vs [R]₀ with positive slope",
        ],
        correct: "B",
        topic: "First-Order Graphs",
        explanation:
          "log([R]₀/[R]) = (k / 2.303) t is linear through the origin with slope k / 2.303.",
      },
      {
        text: "For a gaseous first-order reaction A(g) → B(g) + C(g) with initial pressure p_i and total pressure p_t at time t, the rate constant k is:",
        options: [
          "k = (2.303 / t) log [p_i / (p_t − p_i)]",
          "k = (2.303 / t) log [p_i / (2p_i − p_t)]",
          "k = (2.303 / t) log [p_t / p_i]",
          "k = (2.303 / t) log [2p_i / (p_i − p_t)]",
        ],
        correct: "B",
        topic: "Gas-Phase Kinetics",
        explanation:
          "p_t = (p_i − x) + x + x = p_i + x => x = p_t − p_i. Thus p_A = p_i − x = 2p_i − p_t, giving k = (2.303/t) log[p_i / (2p_i − p_t)].",
      },
      {
        text: "Hydrolysis of ethyl acetate in excess water (CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH) is an example of:",
        options: [
          "Zero-order reaction",
          "Second-order reaction",
          "Pseudo first-order reaction",
          "Third-order reaction",
        ],
        correct: "C",
        topic: "Pseudo First-Order Reaction",
        explanation:
          "Water is present in large excess so its concentration remains practically constant during reaction, making the kinetics effectively first-order.",
      },
      {
        text: "All natural and artificial radioactive decay of unstable nuclei follows:",
        options: [
          "Zero-order kinetics",
          "First-order kinetics",
          "Second-order kinetics",
          "Fractional-order kinetics",
        ],
        correct: "B",
        topic: "First-Order Examples",
        explanation:
          "Radioactive decay rate is proportional only to the number of undecayed nuclei, following first-order kinetics.",
      },
      {
        text: "If 75% of a first-order reaction is completed in 32 minutes, how long did 50% completion take?",
        options: ["8 min", "16 min", "24 min", "64 min"],
        correct: "B",
        topic: "First-Order Numerical",
        explanation:
          "75% completion = 2 half-lives (100% → 50% → 25%). Thus 2 t_1/2 = 32 min => t_1/2 = 16 min.",
      },
      {
        text: "Thermal decomposition of HI on a gold surface is an example of:",
        options: [
          "First-order reaction",
          "Zero-order reaction",
          "Second-order reaction",
          "Pseudo first-order reaction",
        ],
        correct: "B",
        topic: "Zero-Order Examples",
        explanation:
          "NCERT lists thermal decomposition of HI on gold surface and decomposition of gaseous NH₃ on hot Pt at high pressure as zero-order reactions.",
      },
      {
        text: "For a general nth-order reaction (n ≠ 1), how is half-life t_1/2 related to initial concentration [R]₀?",
        options: [
          "t_1/2 ∝ [R]₀^n",
          "t_1/2 ∝ [R]₀^(1−n)",
          "t_1/2 ∝ [R]₀^(n−1)",
          "t_1/2 is independent of [R]₀ for all n",
        ],
        correct: "B",
        topic: "Half-Life General Relation",
        explanation:
          "For nth order, t_1/2 ∝ 1 / [R]₀^(n−1) = [R]₀^(1−n). Check: n=0 gives [R]₀¹, n=1 gives [R]₀⁰.",
      },
      {
        text: "Inversion of cane sugar (C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆) in acidic aqueous solution has molecularity ___ and order ___.",
        options: [
          "Molecularity 1, Order 1",
          "Molecularity 2, Order 1 (pseudo first-order)",
          "Molecularity 2, Order 2",
          "Molecularity 1, Order 2",
        ],
        correct: "B",
        topic: "Pseudo First-Order Reaction",
        explanation:
          "Two molecules (sucrose + water) participate, so molecularity is 2, but excess water makes the experimental order 1.",
      },
      {
        text: "A first-order reaction takes 40 min for 30% decomposition. What is its rate constant k? (log(10/7) = 0.1549)",
        options: [
          "8.92 × 10⁻³ min⁻¹",
          "1.78 × 10⁻² min⁻¹",
          "4.46 × 10⁻³ min⁻¹",
          "3.87 × 10⁻³ min⁻¹",
        ],
        correct: "A",
        topic: "First-Order Numerical",
        explanation:
          "Remaining reactant = 70%. k = (2.303 / 40) log(100/70) = 0.057575 × 0.1549 = 8.92 × 10⁻³ min⁻¹.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u3-t3",
      slug: "class-12-chem-u3-t3-arrhenius-catalyst-collision",
      title: "Class 12 Chemistry Unit 3 (Topic 3): Arrhenius Equation, Catalysts & Collision Theory",
      difficulty: "Intermediate",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 3", "Arrhenius Equation", "Collision Theory", "Topic Test"],
      topics: [
        "Temperature Dependence & Rule of 10° Rise",
        "Arrhenius Equation & Activation Energy (E_a)",
        "Maxwell-Boltzmann Energy Distribution",
        "Effect of Catalyst on E_a and ΔH",
        "Collision Theory & Steric Factor (P)",
      ],
      description:
        "Master Arrhenius equation plots and two-temperature numericals, Maxwell-Boltzmann curves, catalyst thermodynamics, and collision theory.",
    },
    [
      {
        text: "For a chemical reaction, a rise in temperature by 10° nearly doubles the rate constant. This happens primarily because:",
        options: [
          "Activation energy drops by half",
          "The fraction of molecules having energy ≥ E_a nearly doubles",
          "Molecularity doubles",
          "ΔH of reaction becomes more negative",
        ],
        correct: "B",
        topic: "Temperature Dependence",
        explanation:
          "Raising temperature shifts the Maxwell-Boltzmann distribution curve rightward, nearly doubling the area (fraction of molecules) with energy ≥ E_a.",
      },
      {
        text: "In the Arrhenius equation k = A e^(−E_a / RT), what does the factor e^(−E_a / RT) physically represent?",
        options: [
          "Collision frequency",
          "Fraction of molecules with kinetic energy greater than or equal to E_a",
          "Steric orientation factor",
          "Enthalpy of reaction",
        ],
        correct: "B",
        topic: "Arrhenius Equation",
        explanation:
          "According to Ludwig Boltzmann and James Clerk Maxwell, e^(−E_a / RT) is the fraction of molecules having kinetic energy ≥ activation energy E_a.",
      },
      {
        text: "A plot of ln k versus 1/T gives a straight line whose slope is equal to:",
        options: ["−E_a / R", "+E_a / R", "−E_a / (2.303 R)", "ln A"],
        correct: "A",
        topic: "Arrhenius Plot",
        explanation:
          "ln k = (−E_a / R)(1/T) + ln A. Thus slope of ln k vs 1/T is −E_a / R (for log₁₀ k vs 1/T, slope is −E_a / 2.303 R).",
      },
      {
        text: "The activation energy of a reaction is zero. How does its rate constant k change with temperature?",
        options: [
          "Increases exponentially",
          "Decreases with temperature",
          "Remains independent of temperature (k = A)",
          "Becomes zero",
        ],
        correct: "C",
        topic: "Arrhenius Equation",
        explanation:
          "When E_a = 0, e^(−0/RT) = 1, so k = A at all temperatures.",
      },
      {
        text: "What happens at the peak (most probable kinetic energy) of a Maxwell-Boltzmann energy distribution curve when temperature is increased?",
        options: [
          "Peak shifts to lower energy and becomes higher",
          "Peak shifts to higher energy and becomes lower (curve broadens)",
          "Peak stays at the same position",
          "Area under the curve doubles",
        ],
        correct: "B",
        topic: "Maxwell-Boltzmann Curve",
        explanation:
          "At higher temperature, the peak shifts rightward (higher most probable energy) and flattens downward while total area remains 1.",
      },
      {
        text: "How does a catalyst increase the rate of a chemical reaction?",
        options: [
          "By increasing the enthalpy of reactants",
          "By providing an alternate pathway with lower activation energy E_a",
          "By shifting the equilibrium constant K_c toward products",
          "By making ΔG of reaction more negative",
        ],
        correct: "B",
        topic: "Effect of Catalyst",
        explanation:
          "A catalyst lowers the potential energy barrier (E_a) for both forward and backward reactions equally, without altering ΔH, ΔG, or K_c.",
      },
      {
        text: "Which thermodynamic/equilibrium quantity IS changed by adding a positive catalyst?",
        options: [
          "Enthalpy of reaction (ΔH)",
          "Gibbs free energy change (ΔG)",
          "Equilibrium constant (K)",
          "Time required to attain equilibrium",
        ],
        correct: "D",
        topic: "Effect of Catalyst",
        explanation:
          "A catalyst speeds up both forward and reverse rates equally, reducing the time to reach equilibrium without changing ΔH, ΔG, or K.",
      },
      {
        text: "In collision theory, the rate of a bimolecular reaction A + B → Products is given by Rate = P · Z_AB · e^(−E_a / RT). Here P is:",
        options: [
          "Pressure of the system",
          "Probability or steric factor accounting for proper orientation",
          "Planck's constant",
          "Partial pressure of A",
        ],
        correct: "B",
        topic: "Collision Theory",
        explanation:
          "P is the steric/probability factor representing the fraction of energetic collisions that have proper spatial orientation.",
      },
      {
        text: "Two-temperature Arrhenius equation relating k₁ at T₁ and k₂ at T₂ is:",
        options: [
          "log(k₂/k₁) = (E_a / 2.303 R) [(T₂ − T₁) / (T₁ T₂)]",
          "log(k₂/k₁) = (E_a / R) [(T₁ − T₂) / (T₁ T₂)]",
          "log(k₁/k₂) = (E_a / 2.303 R) [(T₂ − T₁) / (T₁ T₂)]",
          "ln(k₂/k₁) = (E_a / 2.303 R) (T₂ − T₁)",
        ],
        correct: "A",
        topic: "Arrhenius Equation",
        explanation:
          "Subtracting ln k₁ from ln k₂ gives log(k₂/k₁) = (E_a / 2.303 R) [1/T₁ − 1/T₂] = (E_a / 2.303 R) [(T₂ − T₁) / (T₁ T₂)].",
      },
      {
        text: "The rate constant of a reaction doubles when temperature rises from 298 K to 308 K. What is the activation energy E_a? (R = 8.314 J K⁻¹ mol⁻¹, log 2 = 0.3010)",
        options: ["52.9 kJ mol⁻¹", "26.4 kJ mol⁻¹", "105.8 kJ mol⁻¹", "12.6 kJ mol⁻¹"],
        correct: "A",
        topic: "Arrhenius Numerical",
        explanation:
          "E_a = (2.303 × 8.314 × 298 × 308 × 0.3010) / 10 ≈ 52,898 J mol⁻¹ ≈ 52.9 kJ mol⁻¹.",
      },
      {
        text: "For an endothermic reaction with enthalpy change ΔH = +25 kJ mol⁻¹ and forward activation energy E_a(f) = 65 kJ mol⁻¹, what is the activation energy of the backward reaction E_a(b)?",
        options: ["90 kJ mol⁻¹", "40 kJ mol⁻¹", "25 kJ mol⁻¹", "65 kJ mol⁻¹"],
        correct: "B",
        topic: "Activation Energy",
        explanation:
          "ΔH = E_a(f) − E_a(b) => +25 = 65 − E_a(b) => E_a(b) = 40 kJ mol⁻¹.",
      },
      {
        text: "What is Threshold Energy?",
        options: [
          "Average kinetic energy of reactants",
          "Minimum energy that colliding molecules must possess to result in an effective collision",
          "Energy released during product formation",
          "Difference between product and reactant energy",
        ],
        correct: "B",
        topic: "Collision Theory",
        explanation:
          "Threshold energy is the total minimum energy colliding molecules must have for effective collision; E_a = Threshold energy − Average energy of reactants.",
      },
      {
        text: "For the decomposition of hydrocarbon, k = (4.5 × 10¹¹ s⁻¹) e^(−28000 K / T). What is the activation energy E_a? (R = 8.314 J K⁻¹ mol⁻¹)",
        options: ["232.8 kJ mol⁻¹", "28.0 kJ mol⁻¹", "116.4 kJ mol⁻¹", "465.6 kJ mol⁻¹"],
        correct: "A",
        topic: "Arrhenius Numerical",
        explanation:
          "E_a / R = 28000 K => E_a = 28000 × 8.314 = 232,792 J mol⁻¹ ≈ 232.8 kJ mol⁻¹.",
      },
      {
        text: "In the hydrolysis of bromomethane with OH⁻ (CH₃Br + OH⁻ → CH₃OH + Br⁻), why do some collisions with energy ≥ E_a fail to form products?",
        options: [
          "Because OH⁻ is negatively charged",
          "Because OH⁻ must attack carbon from the side opposite to Br (proper orientation / steric factor)",
          "Because water freezes at 298 K",
          "Because E_a increases during collision",
        ],
        correct: "B",
        topic: "Collision Theory",
        explanation:
          "Improper orientation (e.g., OH⁻ approaching the Br side instead of backside carbon) results in molecules simply bouncing back.",
      },
      {
        text: "A catalyst lowers the activation energy of a reaction from 75 kJ mol⁻¹ to 50 kJ mol⁻¹ at 300 K. By what factor does the rate constant increase? (antilog of 4.35 ≈ 2.2 × 10⁴)",
        options: ["2.2 × 10⁴", "1.5", "25", "10²"],
        correct: "A",
        topic: "Catalyst & Arrhenius",
        explanation:
          "log(k_cat / k) = ΔE_a / (2.303 R T) = 25000 / (2.303 × 8.314 × 300) = 4.35 => k_cat / k ≈ 2.2 × 10⁴.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u3-full",
      slug: "class-12-chem-u3-chapter-full-chemical-kinetics",
      title: "Class 12 Chemistry Unit 3 Chapter Test: Chemical Kinetics (Complete NCERT)",
      difficulty: "Intermediate",
      durationMinutes: 40,
      tags: ["Class 12 Chemistry", "Unit 3", "Chemical Kinetics", "Chapter Test", "NCERT"],
      topics: [
        "Rate of Reaction & Stoichiometry",
        "Rate Law, Order & Molecularity",
        "Zero-Order & First-Order Integrated Equations",
        "Half-Life & Pseudo First-Order Kinetics",
        "Arrhenius Equation & Temperature Dependence",
        "Catalysts & Collision Theory",
      ],
      description:
        "Complete 25-question chapter test for NCERT Class 12 Chemistry Unit 3 (Chemical Kinetics) covering rate laws, integrated equations, half-life, and Arrhenius numericals.",
    },
    [
      {
        text: "For the reaction R → P, concentration of a reactant changes from 0.03 M to 0.02 M in 25 minutes. Calculate the average rate of reaction in mol L⁻¹ s⁻¹.",
        options: [
          "6.67 × 10⁻⁶ mol L⁻¹ s⁻¹",
          "4.0 × 10⁻⁴ mol L⁻¹ s⁻¹",
          "6.67 × 10⁻⁴ mol L⁻¹ s⁻¹",
          "1.33 × 10⁻⁵ mol L⁻¹ s⁻¹",
        ],
        correct: "A",
        topic: "Average Rate",
        explanation:
          "Rate = (0.03 − 0.02) / (25 × 60 s) = 0.01 / 1500 = 6.67 × 10⁻⁶ mol L⁻¹ s⁻¹.",
      },
      {
        text: "In a reaction 2A → Products, concentration of A decreases from 0.5 mol L⁻¹ to 0.4 mol L⁻¹ in 10 minutes. Calculate the rate during this interval.",
        options: [
          "0.005 mol L⁻¹ min⁻¹",
          "0.010 mol L⁻¹ min⁻¹",
          "0.020 mol L⁻¹ min⁻¹",
          "0.0025 mol L⁻¹ min⁻¹",
        ],
        correct: "A",
        topic: "Rate Stoichiometry",
        explanation:
          "Rate = −½ (Δ[A] / Δt) = −½ ((0.4 − 0.5) / 10) = 0.005 mol L⁻¹ min⁻¹.",
      },
      {
        text: "A reaction is second order with respect to a reactant. How is the rate of reaction affected if the concentration of the reactant is reduced to half?",
        options: [
          "Reduced to half",
          "Reduced to one-fourth",
          "Doubled",
          "Remains unchanged",
        ],
        correct: "B",
        topic: "Order of Reaction",
        explanation:
          "Rate ∝ [A]². Replacing [A] with [A]/2 changes rate by (1/2)² = 1/4.",
      },
      {
        text: "Which of the following rate constant values corresponds to a first-order reaction?",
        options: [
          "k = 3 × 10⁻⁴ mol L⁻¹ s⁻¹",
          "k = 5.5 × 10⁻⁴ s⁻¹",
          "k = 2.3 × 10⁻⁵ L mol⁻¹ s⁻¹",
          "k = 1.2 × 10⁻² L² mol⁻² s⁻¹",
        ],
        correct: "B",
        topic: "Units of Rate Constant",
        explanation:
          "First-order rate constant has units of time⁻¹ (s⁻¹, min⁻¹, etc.).",
      },
      {
        text: "For the decomposition of N₂O₅(g) in CCl₄ at 318 K (first order), if [N₂O₅] drops from 2.33 mol L⁻¹ to 2.08 mol L⁻¹ in 184 minutes, calculate the rate of production of NO₂ in 2N₂O₅ → 4NO₂ + O₂ if average rate of reaction is 6.79 × 10⁻⁴ mol L⁻¹ min⁻¹.",
        options: [
          "6.79 × 10⁻⁴ mol L⁻¹ min⁻¹",
          "2.72 × 10⁻³ mol L⁻¹ min⁻¹",
          "1.36 × 10⁻³ mol L⁻¹ min⁻¹",
          "3.40 × 10⁻⁴ mol L⁻¹ min⁻¹",
        ],
        correct: "B",
        topic: "Rate Stoichiometry",
        explanation:
          "Rate = ¼ d[NO₂]/dt => d[NO₂]/dt = 4 × 6.79 × 10⁻⁴ = 2.716 × 10⁻³ mol L⁻¹ min⁻¹.",
      },
      {
        text: "For a first-order reaction, how much time is required to reduce 20 g of reactant to 5 g if k = 0.0693 min⁻¹?",
        options: ["10 min", "20 min", "30 min", "40 min"],
        correct: "B",
        topic: "First-Order Numerical",
        explanation:
          "t_1/2 = 0.693 / 0.0693 = 10 min. Going from 20 g to 5 g is two half-lives (20 → 10 → 5), taking 20 min.",
      },
      {
        text: "A first-order reaction is 20% complete in 10 minutes. Calculate the time for 75% completion. (log(10/8) = 0.0969, log 4 = 0.6021)",
        options: ["31.1 min", "62.1 min", "45.0 min", "20.0 min"],
        correct: "B",
        topic: "First-Order Numerical",
        explanation:
          "k = (2.303/10) log(100/80) = 0.0223 min⁻¹. t_75% = (2.303 / 0.0223) log(100/25) = 103.2 × 0.6021 ≈ 62.1 min.",
      },
      {
        text: "Half-life of a radioactive substance (¹⁴C) is 5730 years. An archaeological wood sample has 80% of the ¹⁴C found in a living tree. Estimate the age of the sample. (log(10/8) = 0.0969)",
        options: ["922 years", "1845 years", "3690 years", "5730 years"],
        correct: "B",
        topic: "Radioactive Decay",
        explanation:
          "k = 0.693 / 5730 = 1.209 × 10⁻⁴ yr⁻¹. t = (2.303 / 1.209 × 10⁻⁴) × 0.0969 ≈ 1845 years.",
      },
      {
        text: "For the thermal decomposition of SO₂Cl₂(g) → SO₂(g) + Cl₂(g) at constant volume, initial pressure is 0.5 atm and total pressure after 100 s is 0.6 atm. What is the rate constant k? (log(5/4) = 0.0969)",
        options: [
          "2.23 × 10⁻³ s⁻¹",
          "4.46 × 10⁻³ s⁻¹",
          "1.12 × 10⁻³ s⁻¹",
          "9.69 × 10⁻⁴ s⁻¹",
        ],
        correct: "A",
        topic: "Gas-Phase Kinetics",
        explanation:
          "p(SO₂Cl₂) at 100 s = 2p_i − p_t = 1.0 − 0.6 = 0.4 atm. k = (2.303 / 100) log(0.5 / 0.4) = 0.02303 × 0.0969 = 2.23 × 10⁻³ s⁻¹.",
      },
      {
        text: "Which graph has a slope of −k / 2.303?",
        options: [
          "[R] vs t for zero order",
          "log[R] vs t for first order",
          "ln k vs 1/T",
          "1/[R] vs t for second order",
        ],
        correct: "B",
        topic: "First-Order Graphs",
        explanation:
          "log[R] = (−k / 2.303) t + log[R]₀, giving a straight line with slope −k / 2.303.",
      },
      {
        text: "For a zero-order reaction, initial concentration is 0.20 M and rate constant is 0.02 M min⁻¹. How long will it take for the reactant to be completely consumed?",
        options: ["5 min", "10 min", "20 min", "Infinite time"],
        correct: "B",
        topic: "Zero-Order Numerical",
        explanation:
          "At complete consumption [R] = 0, so t = [R]₀ / k = 0.20 / 0.02 = 10 min (unlike first-order, zero-order finishes in finite time).",
      },
      {
        text: "For a reaction with activation energy E_a = 60 kJ mol⁻¹ at 300 K, what is the slope of the plot of log₁₀ k vs 1/T? (R = 8.314 J K⁻¹ mol⁻¹)",
        options: ["−3133 K", "−7217 K", "+3133 K", "−60,000 K"],
        correct: "A",
        topic: "Arrhenius Plot",
        explanation:
          "Slope = −E_a / (2.303 R) = −60000 / (2.303 × 8.314) ≈ −3133 K.",
      },
      {
        text: "If a reaction has ΔH = −40 kJ mol⁻¹ (exothermic) and activation energy for the forward reaction is 30 kJ mol⁻¹, what is the activation energy for the reverse reaction?",
        options: ["10 kJ mol⁻¹", "40 kJ mol⁻¹", "70 kJ mol⁻¹", "−10 kJ mol⁻¹"],
        correct: "C",
        topic: "Activation Energy",
        explanation:
          "ΔH = E_a(f) − E_a(b) => −40 = 30 − E_a(b) => E_a(b) = 70 kJ mol⁻¹.",
      },
      {
        text: "Rate constant k₁ at 500 K is 0.02 s⁻¹ and k₂ at 700 K is 0.07 s⁻¹. Which formula gives E_a?",
        options: [
          "E_a = 2.303 R × (500 × 700 / 200) × log(0.07 / 0.02)",
          "E_a = R × (200 / (500 × 700)) × log(0.07 / 0.02)",
          "E_a = 2.303 R × (500 × 700 / 200) × log(0.02 / 0.07)",
          "E_a = 2.303 R × 200 × log(3.5)",
        ],
        correct: "A",
        topic: "Arrhenius Equation",
        explanation:
          "From log(k₂/k₁) = (E_a / 2.303 R) [(T₂ − T₁)/(T₁ T₂)], rearranging gives E_a = 2.303 R [T₁ T₂ / (T₂ − T₁)] log(k₂/k₁).",
      },
      {
        text: "Why is the rate of reaction between NO and O₂ faster than expected from collision frequency alone at room temperature, whereas complex organic reactions are slower?",
        options: [
          "Complex molecules have higher steric hindrance (smaller P value)",
          "NO has zero activation energy",
          "O₂ is a catalyst",
          "Collision theory does not apply to gases",
        ],
        correct: "A",
        topic: "Collision Theory",
        explanation:
          "Complex molecules have strict orientation requirements, leading to a small steric/probability factor P.",
      },
      {
        text: "For an elementary reaction 2A + B → C, the molecularity and order are:",
        options: [
          "Molecularity = 3, Order = 3",
          "Molecularity = 2, Order = 3",
          "Molecularity = 3, Order = 2",
          "Cannot be determined",
        ],
        correct: "A",
        topic: "Elementary Reactions",
        explanation:
          "In a single-step elementary reaction, both molecularity and order equal the sum of stoichiometric coefficients (2 + 1 = 3).",
      },
      {
        text: "The decomposition of H₂O₂ in alkaline medium catalysed by I⁻ proceeds via: (1) H₂O₂ + I⁻ → H₂O + IO⁻ (slow), (2) H₂O₂ + IO⁻ → H₂O + I⁻ + O₂ (fast). What is the rate law?",
        options: [
          "Rate = k [H₂O₂]²",
          "Rate = k [H₂O₂][I⁻]",
          "Rate = k [H₂O₂][IO⁻]",
          "Rate = k [I⁻]²",
        ],
        correct: "B",
        topic: "Reaction Mechanism",
        explanation:
          "Step 1 is the slow rate-determining step, so Rate = k [H₂O₂][I⁻] (first order in both H₂O₂ and I⁻).",
      },
      {
        text: "Which of the following is TRUE for a first-order reaction?",
        options: [
          "Time for 75% completion is 2 × t_1/2",
          "Time for 87.5% completion is 3 × t_1/2",
          "Time for 93.75% completion is 4 × t_1/2",
          "All of the above",
        ],
        correct: "D",
        topic: "First-Order Half-Life",
        explanation:
          "After 1, 2, 3, 4 half-lives, remaining fraction is 50%, 25% (75% done), 12.5% (87.5% done), 6.25% (93.75% done).",
      },
      {
        text: "A catalyst does NOT alter:",
        options: [
          "Activation energy of forward reaction",
          "Activation energy of backward reaction",
          "Gibbs energy change (ΔG) of the reaction",
          "Reaction mechanism pathway",
        ],
        correct: "C",
        topic: "Effect of Catalyst",
        explanation:
          "ΔG depends only on initial and final states (thermodynamics), so a catalyst cannot change ΔG.",
      },
      {
        text: "What is the unit of pre-exponential factor A in the Arrhenius equation for a first-order reaction?",
        options: ["mol L⁻¹ s⁻¹", "s⁻¹", "L mol⁻¹ s⁻¹", "Dimensionless"],
        correct: "B",
        topic: "Arrhenius Equation",
        explanation:
          "Since e^(−E_a/RT) is dimensionless, A has the exact same units as rate constant k (s⁻¹ for first order).",
      },
      {
        text: "In an experiment, [A] vs t is curved, but 1/[A] vs t is a straight line with positive slope. The reaction is:",
        options: ["Zero order", "First order", "Second order", "Third order"],
        correct: "C",
        topic: "Graphical Order Analysis",
        explanation:
          "For a second-order reaction, 1/[A] = kt + 1/[A]₀, so 1/[A] vs t is linear with slope +k.",
      },
      {
        text: "Which factor explains why coal dust burns explosively in mines while a large lump of coal burns slowly?",
        options: [
          "Lower activation energy of coal dust",
          "Larger surface area of coal dust increasing collision frequency",
          "Higher temperature of coal dust",
          "Catalytic effect of air",
        ],
        correct: "B",
        topic: "Factors Affecting Rate",
        explanation:
          "Smaller particle size dramatically increases surface area exposed to O₂, increasing the reaction rate.",
      },
      {
        text: "For a first-order reaction, if k = 60 s⁻¹, how much time will it take to reduce the initial concentration of reactant to its 1/16th value?",
        options: ["0.0462 s", "0.0231 s", "0.0115 s", "0.0924 s"],
        correct: "A",
        topic: "First-Order Numerical",
        explanation:
          "1/16 = (1/2)⁴ => 4 half-lives. t_1/2 = 0.693 / 60 = 0.01155 s. t = 4 × 0.01155 = 0.0462 s.",
      },
      {
        text: "According to collision theory, two criteria for an effective collision between reactant molecules are:",
        options: [
          "High molar mass and high pressure",
          "Threshold energy (sufficient kinetic energy) and proper orientation",
          "Presence of catalyst and solvent",
          "Low temperature and high volume",
        ],
        correct: "B",
        topic: "Collision Theory",
        explanation:
          "Collision theory requires colliding molecules to possess energy ≥ threshold energy and collide in proper orientation.",
      },
      {
        text: "Sucrose undergoes pseudo first-order inversion in dilute acid. If k' = 2.0 × 10⁻³ s⁻¹, what is its half-life?",
        options: ["346.5 s", "693 s", "173.25 s", "500 s"],
        correct: "A",
        topic: "Pseudo First-Order",
        explanation:
          "t_1/2 = 0.693 / (2.0 × 10⁻³) = 346.5 s.",
      },
    ]
  ),
];
