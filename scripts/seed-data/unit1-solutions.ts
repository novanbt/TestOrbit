import { buildSeedEntry, type SeedTestEntry } from "./types";

export const UNIT1_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "test-chem12-u1-t1",
      slug: "class-12-chem-u1-t1-concentration-solubility",
      title: "Class 12 Chemistry Unit 1 (Topic 1): Concentration Terms & Henry's Law",
      difficulty: "Beginner",
      durationMinutes: 20,
      tags: ["Class 12 Chemistry", "Unit 1", "Solutions", "Topic Test", "NCERT"],
      topics: [
        "Types of Solutions",
        "Mass %, ppm, Mole Fraction, Molarity & Molality",
        "Solubility of Solids & Gases in Liquids",
        "Henry's Law & Applications",
      ],
      description:
        "Focused NCERT Unit 1 (Solutions) topic test covering types of binary solutions, concentration expressions (molarity, molality, mole fraction, ppm), temperature dependence, and Henry's law.",
    },
    [
      {
        text: "Which of the following concentration terms is temperature-dependent?",
        options: ["Molality (m)", "Mole fraction (x)", "Mass percentage (% w/w)", "Molarity (M)"],
        correct: "D",
        topic: "Concentration Terms",
        explanation:
          "Molarity is defined as moles of solute per litre of solution. Since volume changes with temperature, molarity is temperature-dependent.",
      },
      {
        text: "Camphor in nitrogen gas is an example of which type of solution?",
        options: [
          "Gas in solid",
          "Solid in gas",
          "Liquid in gas",
          "Solid in liquid",
        ],
        correct: "B",
        topic: "Types of Solutions",
        explanation:
          "In camphor in N₂ gas, camphor (solid solute) is dispersed in nitrogen gas (gaseous solvent), making it a solid-in-gas solution.",
      },
      {
        text: "Amalgam of mercury with sodium is an example of:",
        options: [
          "Solid in liquid solution",
          "Liquid in solid solution",
          "Liquid in liquid solution",
          "Solid in solid solution",
        ],
        correct: "B",
        topic: "Types of Solutions",
        explanation:
          "Mercury (liquid solute) dissolved in sodium (solid solvent) forms a liquid-in-solid solution.",
      },
      {
        text: "In a binary solution, if the mole fraction of solute is 0.25, what is the mole fraction of the solvent?",
        options: ["0.25", "0.50", "0.75", "1.25"],
        correct: "C",
        topic: "Mole Fraction",
        explanation:
          "For any binary solution, x₁ + x₂ = 1. Thus, mole fraction of solvent = 1 − 0.25 = 0.75.",
      },
      {
        text: "Which concentration unit is most appropriate for expressing the concentration of dissolved oxygen in sea water or pollutants in air?",
        options: ["Molarity", "Normality", "Parts per million (ppm)", "Mole fraction"],
        correct: "C",
        topic: "Concentration Terms",
        explanation:
          "When a solute is present in trace quantities, concentration is conveniently expressed in parts per million (ppm).",
      },
      {
        text: "Calculate the molarity of a solution containing 5 g of NaOH (molar mass = 40 g mol⁻¹) in 500 mL of aqueous solution.",
        options: ["0.125 M", "0.25 M", "0.50 M", "1.00 M"],
        correct: "B",
        topic: "Molarity",
        explanation:
          "Moles of NaOH = 5 / 40 = 0.125 mol. Volume = 0.5 L. Molarity = 0.125 / 0.5 = 0.25 mol L⁻¹.",
      },
      {
        text: "What is the molality of a solution prepared by dissolving 18 g of glucose (C₆H₁₂O₆, M = 180 g mol⁻¹) in 500 g of water?",
        options: ["0.1 m", "0.2 m", "0.4 m", "0.5 m"],
        correct: "B",
        topic: "Molality",
        explanation:
          "Moles of glucose = 18 / 180 = 0.1 mol. Mass of solvent = 0.5 kg. Molality = 0.1 / 0.5 = 0.2 mol kg⁻¹.",
      },
      {
        text: "What is the mole fraction of ethylene glycol (C₂H₆O₂, M = 62 g mol⁻¹) in an aqueous solution containing 20% C₂H₆O₂ by mass?",
        options: ["0.068", "0.124", "0.200", "0.932"],
        correct: "A",
        topic: "Mole Fraction",
        explanation:
          "In 100 g solution: 20 g C₂H₆O₂ (20/62 = 0.322 mol) and 80 g H₂O (80/18 = 4.444 mol). x = 0.322 / (0.322 + 4.444) ≈ 0.068.",
      },
      {
        text: "According to Henry's law, the partial pressure of a gas in vapour phase (p) is proportional to:",
        options: [
          "Molarity of the gas in solution",
          "Mole fraction of the gas in the solution",
          "Volume of the solvent",
          "Square root of pressure",
        ],
        correct: "B",
        topic: "Henry's Law",
        explanation:
          "Henry's law states p = K_H · x, where p is the partial pressure of the gas and x is its mole fraction in the solution.",
      },
      {
        text: "At a given temperature, a gas with a higher value of Henry's law constant (K_H) has:",
        options: [
          "Higher solubility in the liquid",
          "Lower solubility in the liquid",
          "Same solubility as other gases",
          "Infinite solubility",
        ],
        correct: "B",
        topic: "Henry's Law",
        explanation:
          "Since p = K_H · x, at constant pressure x = p / K_H. Higher K_H implies lower mole fraction (solubility) of the gas.",
      },
      {
        text: "Why are aquatic species more comfortable in cold water rather than in warm water?",
        options: [
          "K_H for O₂ decreases with increase in temperature",
          "Solubility of O₂ in water increases at lower temperatures",
          "Vapour pressure of water is higher in cold water",
          "Cold water has higher density than warm water",
        ],
        correct: "B",
        topic: "Solubility of Gases",
        explanation:
          "Dissolution of gases in liquids is exothermic; K_H increases with temperature, so solubility of O₂ is greater in cold water.",
      },
      {
        text: "Scuba divers use air diluted with helium (11.7% He, 56.2% N₂, 32.1% O₂) to prevent which painful medical condition?",
        options: ["Anoxia", "Bends", "Acidosis", "Hypothermia"],
        correct: "B",
        topic: "Henry's Law Applications",
        explanation:
          "High underwater pressure increases N₂ solubility in blood; rapid ascent releases N₂ bubbles blocking capillaries, known as bends.",
      },
      {
        text: "Low blood oxygen concentration in climbers at high altitudes causes weakness and inability to think clearly. This condition is called:",
        options: ["Bends", "Anoxia", "Cyanosis", "Hyperoxia"],
        correct: "B",
        topic: "Henry's Law Applications",
        explanation:
          "At high altitudes, partial pressure of O₂ is low, leading to low oxygen in blood and tissues, causing anoxia.",
      },
      {
        text: "If dissolution of a solid in a liquid is endothermic (Δ_sol H > 0), how does solubility change with rise in temperature?",
        options: [
          "Decreases",
          "Increases",
          "Remains constant",
          "First decreases then increases",
        ],
        correct: "B",
        topic: "Solubility of Solids",
        explanation:
          "By Le Chatelier's principle, when Δ_sol H > 0 (endothermic), increasing temperature shifts equilibrium forward, increasing solubility.",
      },
      {
        text: "35% (v/v) ethylene glycol in water is used in car radiators as antifreeze because it:",
        options: [
          "Increases the freezing point of water",
          "Lowers the freezing point of water to −17.6 °C",
          "Acts as a catalyst for engine cooling",
          "Eliminates dissolved gases from water",
        ],
        correct: "B",
        topic: "Concentration Applications",
        explanation:
          "A 35% (v/v) aqueous ethylene glycol solution lowers the freezing point of water to 255.4 K (−17.6 °C), preventing radiator freezing.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u1-t2",
      slug: "class-12-chem-u1-t2-raoults-law-ideal-nonideal",
      title: "Class 12 Chemistry Unit 1 (Topic 2): Raoult's Law, Ideal Solutions & Azeotropes",
      difficulty: "Intermediate",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 1", "Raoult's Law", "Azeotropes", "Topic Test"],
      topics: [
        "Vapour Pressure of Liquid-Liquid Solutions",
        "Raoult's Law as a Special Case of Henry's Law",
        "Ideal & Non-Ideal Solutions",
        "Minimum & Maximum Boiling Azeotropes",
      ],
      description:
        "Master Raoult's law for volatile and non-volatile solutes, Dalton's law vapour-phase composition, ideal vs non-ideal deviations, and azeotropic mixtures.",
    },
    [
      {
        text: "For a solution of two volatile liquids 1 and 2, Raoult's law states that the partial vapour pressure of component 1 is:",
        options: ["p₁ = p₁° / x₁", "p₁ = p₁° · x₁", "p₁ = p₂° · x₁", "p₁ = (p₁° + p₂°) x₁"],
        correct: "B",
        topic: "Raoult's Law",
        explanation:
          "Raoult's law states that for a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction: p₁ = p₁° x₁.",
      },
      {
        text: "Total vapour pressure over a binary ideal solution of components 1 and 2 can be expressed in terms of x₂ as:",
        options: [
          "p_total = p₁° + (p₂° − p₁°) x₂",
          "p_total = p₁° − (p₂° + p₁°) x₂",
          "p_total = p₂° + (p₁° − p₂°) x₂",
          "p_total = p₁° x₂ + p₂° x₁",
        ],
        correct: "A",
        topic: "Raoult's Law",
        explanation:
          "Since x₁ = 1 − x₂, p_total = p₁°(1 − x₂) + p₂°x₂ = p₁° + (p₂° − p₁°) x₂.",
      },
      {
        text: "In the vapour phase above an ideal binary solution, the mole fraction y₁ of component 1 is given by:",
        options: ["y₁ = p₁° / p_total", "y₁ = p₁ / p_total", "y₁ = x₁ · p_total", "y₁ = p₁ / p₂"],
        correct: "B",
        topic: "Vapour Phase Composition",
        explanation:
          "By Dalton's law of partial pressures, p₁ = y₁ · p_total, so y₁ = p₁ / p_total.",
      },
      {
        text: "Raoult's law becomes a special case of Henry's law when:",
        options: [
          "K_H = 0",
          "K_H = p₁°",
          "K_H = 1 / p₁°",
          "x₁ = 0",
        ],
        correct: "B",
        topic: "Raoult's & Henry's Law",
        explanation:
          "Comparing p = K_H x (Henry's law) and p = p₁° x (Raoult's law), Raoult's law is a special case of Henry's law in which K_H becomes equal to p₁°.",
      },
      {
        text: "Which set of conditions strictly holds true for an ideal solution?",
        options: [
          "Δ_mix H = 0 and Δ_mix V > 0",
          "Δ_mix H = 0 and Δ_mix V = 0",
          "Δ_mix H < 0 and Δ_mix V = 0",
          "Δ_mix H > 0 and Δ_mix V < 0",
        ],
        correct: "B",
        topic: "Ideal Solutions",
        explanation:
          "For an ideal solution, A–B interactions equal A–A and B–B interactions, so Δ_mix H = 0 and Δ_mix V = 0.",
      },
      {
        text: "Which of the following mixtures forms a nearly ideal solution?",
        options: [
          "Ethanol and acetone",
          "Chloroform and acetone",
          "n-Hexane and n-heptane",
          "Nitric acid and water",
        ],
        correct: "C",
        topic: "Ideal Solutions",
        explanation:
          "n-Hexane and n-heptane (and bromoethane + chloroethane, benzene + toluene) have nearly identical intermolecular forces and form ideal solutions.",
      },
      {
        text: "A mixture of ethanol and acetone shows positive deviation from Raoult's law because:",
        options: [
          "Acetone forms stronger H-bonds with ethanol",
          "Acetone molecules get between ethanol molecules and break some H-bonds",
          "Ethanol reacts chemically with acetone",
          "Both have identical boiling points",
        ],
        correct: "B",
        topic: "Non-Ideal Solutions",
        explanation:
          "Adding acetone breaks some hydrogen bonds in pure ethanol, weakening A–B interactions compared to A–A, raising vapour pressure (positive deviation).",
      },
      {
        text: "A mixture of chloroform (CHCl₃) and acetone shows negative deviation from Raoult's law due to:",
        options: [
          "Dipole-induced dipole repulsion",
          "Formation of a hydrogen bond between chloroform and acetone",
          "Increase in total volume upon mixing",
          "Endothermic mixing",
        ],
        correct: "B",
        topic: "Non-Ideal Solutions",
        explanation:
          "CHCl₃ forms a hydrogen bond with the carbonyl oxygen of acetone, making A–B interactions stronger than A–A and B–B, reducing escaping tendency.",
      },
      {
        text: "For a non-ideal solution showing negative deviation from Raoult's law:",
        options: [
          "Δ_mix H > 0 and Δ_mix V > 0",
          "Δ_mix H < 0 and Δ_mix V < 0",
          "Δ_mix H = 0 and Δ_mix V < 0",
          "Δ_mix H < 0 and Δ_mix V > 0",
        ],
        correct: "B",
        topic: "Non-Ideal Solutions",
        explanation:
          "Stronger A–B interactions release heat (Δ_mix H < 0) and pull molecules closer together (Δ_mix V < 0).",
      },
      {
        text: "What is an azeotrope?",
        options: [
          "A solution that freezes at 0 °C",
          "A binary mixture having the same composition in liquid and vapour phase, boiling at a constant temperature",
          "A mixture that always obeys Raoult's law",
          "A mixture separable by simple fractional distillation",
        ],
        correct: "B",
        topic: "Azeotropes",
        explanation:
          "Azeotropes are constant-boiling mixtures with identical composition in liquid and vapour phases, so fractional distillation cannot separate them.",
      },
      {
        text: "Solutions showing large positive deviation from Raoult's law (such as ~95% ethanol + 5% water by volume) form:",
        options: [
          "Maximum boiling azeotropes",
          "Minimum boiling azeotropes",
          "Ideal mixtures",
          "Eutectic solids",
        ],
        correct: "B",
        topic: "Azeotropes",
        explanation:
          "Large positive deviation produces a maximum in total vapour pressure and therefore a minimum boiling azeotrope (95% ethanol by volume).",
      },
      {
        text: "68% nitric acid and 32% water by mass forms a:",
        options: [
          "Minimum boiling azeotrope at 351 K",
          "Maximum boiling azeotrope at 393.5 K",
          "Ideal solution",
          "Solution with positive deviation",
        ],
        correct: "B",
        topic: "Azeotropes",
        explanation:
          "HNO₃ + H₂O shows large negative deviation from Raoult's law and forms a maximum boiling azeotrope (68% HNO₃ by mass, b.p. 393.5 K).",
      },
      {
        text: "Vapour pressure of pure liquids A and B at 300 K are 400 mm Hg and 600 mm Hg respectively. What is the total vapour pressure of an equimolar ideal mixture of A and B?",
        options: ["450 mm Hg", "500 mm Hg", "550 mm Hg", "1000 mm Hg"],
        correct: "B",
        topic: "Raoult's Law Numerical",
        explanation:
          "For equimolar mixture, x_A = x_B = 0.5. p_total = 400(0.5) + 600(0.5) = 200 + 300 = 500 mm Hg.",
      },
      {
        text: "Adding a non-volatile solute to a pure solvent causes the vapour pressure of the solvent to:",
        options: [
          "Increase linearly with temperature only",
          "Decrease, because fewer solvent molecules occupy the surface",
          "Remain unchanged",
          "Double at constant temperature",
        ],
        correct: "B",
        topic: "Vapour Pressure Lowering",
        explanation:
          "Non-volatile solute particles occupy part of the surface, reducing the fraction of surface covered by solvent molecules and lowering vapour pressure.",
      },
      {
        text: "Which pair of liquids shows positive deviation from Raoult's law?",
        options: [
          "Phenol and aniline",
          "Carbon disulphide and acetone",
          "Hydrochloric acid and water",
          "Chloroform and diethyl ether",
        ],
        correct: "B",
        topic: "Non-Ideal Solutions",
        explanation:
          "CS₂ and acetone have weaker A–B interactions than acetone–acetone dipole interactions, showing positive deviation.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u1-t3",
      slug: "class-12-chem-u1-t3-colligative-vant-hoff",
      title: "Class 12 Chemistry Unit 1 (Topic 3): Colligative Properties & van't Hoff Factor",
      difficulty: "Intermediate",
      durationMinutes: 25,
      tags: ["Class 12 Chemistry", "Unit 1", "Colligative Properties", "van't Hoff Factor"],
      topics: [
        "Relative Lowering of Vapour Pressure",
        "Elevation of Boiling Point & Depression of Freezing Point",
        "Osmotic Pressure & Reverse Osmosis",
        "Abnormal Molar Mass & van't Hoff Factor (i)",
      ],
      description:
        "Comprehensive practice on all four colligative properties, molar mass determination, reverse osmosis, and abnormal molar masses with van't Hoff factor (i).",
    },
    [
      {
        text: "Colligative properties of dilute solutions depend strictly on:",
        options: [
          "Nature of the solute particles",
          "Number of solute particles irrespective of their nature",
          "Molar mass of the solvent only",
          "Colour and density of the solute",
        ],
        correct: "B",
        topic: "Colligative Properties",
        explanation:
          "Colligative properties depend only on the number of solute particles relative to the total number of particles, not on their chemical identity.",
      },
      {
        text: "Relative lowering of vapour pressure (p₁° − p₁) / p₁° for a dilute solution of a non-volatile non-electrolyte is equal to:",
        options: [
          "Molality of the solution",
          "Mole fraction of the solute (x₂)",
          "Mole fraction of the solvent (x₁)",
          "Molarity of the solution",
        ],
        correct: "B",
        topic: "Relative Lowering of Vapour Pressure",
        explanation:
          "According to Raoult's law, (p₁° − p₁) / p₁° = x₂, the mole fraction of the non-volatile solute.",
      },
      {
        text: "The SI unit of ebullioscopic constant (K_b) or cryoscopic constant (K_f) is:",
        options: ["K kg mol⁻¹", "K mol kg⁻¹", "K L mol⁻¹", "mol kg⁻¹"],
        correct: "A",
        topic: "Boiling & Freezing Point",
        explanation:
          "Since ΔT_b = K_b · m, K_b = ΔT_b / m has units K / (mol kg⁻¹) = K kg mol⁻¹.",
      },
      {
        text: "18 g of glucose (M = 180 g mol⁻¹) is dissolved in 1 kg of water. At what temperature will water boil at 1.013 bar? (K_b for water = 0.52 K kg mol⁻¹)",
        options: ["373.052 K", "373.52 K", "372.948 K", "374.04 K"],
        correct: "A",
        topic: "Elevation of Boiling Point",
        explanation:
          "m = (18/180)/1 = 0.1 mol kg⁻¹. ΔT_b = 0.52 × 0.1 = 0.052 K. T_b = 373.0 + 0.052 = 373.052 K.",
      },
      {
        text: "Which method is preferred for determining molar masses of macromolecules like proteins and polymers?",
        options: [
          "Elevation of boiling point",
          "Depression of freezing point",
          "Osmotic pressure (Π)",
          "Relative lowering of vapour pressure",
        ],
        correct: "C",
        topic: "Osmotic Pressure",
        explanation:
          "Osmotic pressure is measured at room temperature (avoiding biomolecule denaturation) and gives large, easily measurable magnitudes even for very dilute solutions.",
      },
      {
        text: "Two solutions having the same osmotic pressure at a given temperature are called:",
        options: ["Hypertonic", "Hypotonic", "Isotonic", "Azeotropic"],
        correct: "C",
        topic: "Osmotic Pressure",
        explanation:
          "Solutions with equal osmotic pressure at a given temperature are isotonic; no net osmosis occurs across a semipermeable membrane separating them.",
      },
      {
        text: "A 0.9% (mass/volume) sodium chloride solution is isotonic with fluid inside human red blood cells. What happens if RBCs are placed in a 1.5% (w/v) NaCl solution?",
        options: [
          "They swell and burst",
          "They shrink due to water flowing out (hypertonic solution)",
          "No change occurs",
          "They divide rapidly",
        ],
        correct: "B",
        topic: "Osmosis in Biology",
        explanation:
          "1.5% NaCl is hypertonic relative to RBCs, so water flows out of the cells by osmosis and they shrink.",
      },
      {
        text: "Desalination of sea water is carried out by reverse osmosis, which occurs when:",
        options: [
          "Pressure less than osmotic pressure is applied on the solution side",
          "Pressure larger than osmotic pressure is applied on the solution side",
          "Temperature is lowered below 0 °C",
          "A catalyst is added to sea water",
        ],
        correct: "B",
        topic: "Reverse Osmosis",
        explanation:
          "Applying external pressure greater than osmotic pressure on the sea-water side forces pure solvent through the semipermeable membrane.",
      },
      {
        text: "Acetic acid dissolved in benzene dimerises due to hydrogen bonding. Its van't Hoff factor (i) approaches:",
        options: ["2.0", "1.0", "0.5", "3.0"],
        correct: "C",
        topic: "van't Hoff Factor",
        explanation:
          "Two CH₃COOH molecules associate to form one dimer, halving the number of particles; thus i → 1/2 = 0.5.",
      },
      {
        text: "For complete dissociation of K₂SO₄ in very dilute aqueous solution, the ideal value of van't Hoff factor (i) is:",
        options: ["1", "2", "3", "4"],
        correct: "C",
        topic: "van't Hoff Factor",
        explanation:
          "K₂SO₄ → 2 K⁺ + SO₄²⁻ produces 3 ions per formula unit, so i = 3.",
      },
      {
        text: "Which 0.1 M aqueous solution will have the highest boiling point?",
        options: ["0.1 M Glucose", "0.1 M NaCl", "0.1 M CaCl₂", "0.1 M Al₂(SO₄)₃"],
        correct: "D",
        topic: "van't Hoff Factor",
        explanation:
          "ΔT_b = i · K_b · m. Al₂(SO₄)₃ gives 5 ions (i ≈ 5), the highest among glucose (1), NaCl (2), and CaCl₂ (3).",
      },
      {
        text: "For a solute undergoing dissociation into n ions with degree of dissociation α, the van't Hoff factor i is:",
        options: ["1 − α + nα", "1 + (n − 1)α", "Both A and B are identical", "1 − (n − 1)α"],
        correct: "C",
        topic: "van't Hoff Factor",
        explanation:
          "1 − α + nα = 1 + (n − 1)α; both expressions are algebraically identical.",
      },
      {
        text: "If observed molar mass of a solute is greater than its normal molar mass, the solute has undergone:",
        options: [
          "Complete dissociation",
          "Association in solution (i < 1)",
          "No change in particle count",
          "Ionisation",
        ],
        correct: "B",
        topic: "Abnormal Molar Mass",
        explanation:
          "i = Normal molar mass / Abnormal molar mass. When M_abnormal > M_normal, i < 1, indicating association.",
      },
      {
        text: "People taking a lot of salt or salty food experience water retention in tissue cells and puffiness, known as:",
        options: ["Anoxia", "Edema", "Bends", "Plasmolysis"],
        correct: "B",
        topic: "Osmosis Applications",
        explanation:
          "High salt intake increases osmotic pressure of tissue fluids, causing water retention in intercellular spaces and tissue cells (edema).",
      },
      {
        text: "Which of the following pairs of 0.1 M aqueous solutions will be isotonic at the same temperature?",
        options: [
          "0.1 M NaCl and 0.1 M Glucose",
          "0.1 M NaCl and 0.1 M KCl",
          "0.1 M CaCl₂ and 0.1 M NaCl",
          "0.1 M Urea and 0.1 M MgCl₂",
        ],
        correct: "B",
        topic: "Isotonic Solutions",
        explanation:
          "Both NaCl and KCl are 1:1 electrolytes with i ≈ 2, giving the same effective particle concentration (0.2 M) and osmotic pressure.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "test-chem12-u1-full",
      slug: "class-12-chem-u1-chapter-full-solutions",
      title: "Class 12 Chemistry Unit 1 Chapter Test: Solutions (Complete NCERT)",
      difficulty: "Intermediate",
      durationMinutes: 40,
      tags: ["Class 12 Chemistry", "Unit 1", "Solutions", "Chapter Test", "NCERT"],
      topics: [
        "Concentration Expressions",
        "Solubility & Henry's Law",
        "Vapour Pressure & Raoult's Law",
        "Ideal & Non-Ideal Solutions, Azeotropes",
        "Colligative Properties & Osmosis",
        "Abnormal Molar Mass & van't Hoff Factor",
      ],
      description:
        "Complete 25-question chapter-wise assessment on NCERT Class 12 Chemistry Unit 1 (Solutions) blending conceptual, graphical, and numerical problems.",
    },
    [
      {
        text: "Brass is a solid solution of:",
        options: ["Copper in zinc", "Zinc in copper", "Tin in copper", "Nickel in copper"],
        correct: "B",
        topic: "Types of Solutions",
        explanation:
          "NCERT Table 1.1 lists brass as a solid-in-solid solution of zinc and copper (~30% Zn in Cu).",
      },
      {
        text: "A 1.00 molal aqueous solution of a solute has a mole fraction of solute equal to:",
        options: ["0.0177", "0.100", "0.050", "0.0018"],
        correct: "A",
        topic: "Concentration Conversion",
        explanation:
          "1 mol solute in 1000 g water (55.55 mol H₂O): x₂ = 1 / (1 + 55.55) = 1 / 56.55 ≈ 0.0177.",
      },
      {
        text: "Which gas has the highest Henry's law constant (K_H) in water at 293 K among He, N₂, O₂, and CO₂?",
        options: ["CO₂", "O₂", "N₂", "He"],
        correct: "D",
        topic: "Henry's Law",
        explanation:
          "Helium has the lowest solubility in water among these gases and therefore the highest K_H (144.97 kbar at 293 K).",
      },
      {
        text: "If N₂ gas is bubbled through water at 293 K, how many millimoles of N₂ would dissolve in 1 L of water? (Partial pressure of N₂ = 0.987 bar, K_H = 76.48 kbar)",
        options: ["0.716 mmol", "1.43 mmol", "0.358 mmol", "7.16 mmol"],
        correct: "A",
        topic: "Henry's Law Numerical",
        explanation:
          "x(N₂) = 0.987 / 76480 = 1.29 × 10⁻⁵. In 55.5 mol H₂O, n(N₂) = 1.29 × 10⁻⁵ × 55.5 = 7.16 × 10⁻⁴ mol = 0.716 mmol.",
      },
      {
        text: "In a binary solution of chloroform and dichloromethane at 298 K, p°(CHCl₃) = 200 mm Hg and p°(CH₂Cl₂) = 415 mm Hg. Which component has a higher mole fraction in the vapour phase for an equimolar liquid mixture?",
        options: [
          "CHCl₃",
          "CH₂Cl₂",
          "Both have equal mole fractions in vapour",
          "Cannot be determined",
        ],
        correct: "B",
        topic: "Vapour Phase Composition",
        explanation:
          "The more volatile component (CH₂Cl₂, higher p°) is always richer in the vapour phase than in the liquid phase.",
      },
      {
        text: "For a solution showing positive deviation from Raoult's law, the total vapour pressure curve lies:",
        options: [
          "Below the straight line joining p₁° and p₂°",
          "Above the straight line joining p₁° and p₂°",
          "Coincident with the straight line",
          "Parallel to the mole fraction axis",
        ],
        correct: "B",
        topic: "Non-Ideal Solutions",
        explanation:
          "In positive deviation, partial pressures and total vapour pressure are higher than predicted by Raoult's law.",
      },
      {
        text: "Which mixture forms a maximum boiling azeotrope?",
        options: [
          "Ethanol + Water",
          "Acetone + Carbon disulphide",
          "Hydrochloric acid + Water",
          "Benzene + Toluene",
        ],
        correct: "C",
        topic: "Azeotropes",
        explanation:
          "HCl + H₂O exhibits strong negative deviation and forms a maximum boiling azeotrope (~20.2% HCl).",
      },
      {
        text: "The vapour pressure of pure benzene at a certain temperature is 0.850 bar. When 0.5 g of a non-volatile solute is added to 39.0 g of benzene (M = 78 g mol⁻¹), vapour pressure becomes 0.845 bar. What is the molar mass of the solute?",
        options: ["85 g mol⁻¹", "170 g mol⁻¹", "340 g mol⁻¹", "120 g mol⁻¹"],
        correct: "B",
        topic: "Relative Lowering of Vapour Pressure",
        explanation:
          "(0.850 − 0.845)/0.850 = (0.5 / M₂) / (39 / 78) => 0.005 / 0.850 = 1 / M₂ => M₂ = 170 g mol⁻¹.",
      },
      {
        text: "The boiling point of benzene is 353.23 K. When 1.80 g of a non-volatile solute was dissolved in 90 g of benzene, the boiling point rose to 354.11 K. Calculate the molar mass of the solute (K_b = 2.53 K kg mol⁻¹).",
        options: ["58 g mol⁻¹", "68 g mol⁻¹", "116 g mol⁻¹", "46 g mol⁻¹"],
        correct: "A",
        topic: "Elevation of Boiling Point",
        explanation:
          "ΔT_b = 0.88 K. M₂ = (2.53 × 1.80 × 1000) / (0.88 × 90) = 57.5 ≈ 58 g mol⁻¹.",
      },
      {
        text: "What mass of ethylene glycol (M = 62 g mol⁻¹) must be added to 5.5 kg of water to lower the freezing point from 0 °C to −10 °C? (K_f = 1.86 K kg mol⁻¹)",
        options: ["1.83 kg", "3.66 kg", "0.915 kg", "2.48 kg"],
        correct: "A",
        topic: "Depression of Freezing Point",
        explanation:
          "ΔT_f = 10 K. m = 10 / 1.86 = 5.376 mol kg⁻¹. Mass = 5.376 × 5.5 × 62 = 1833 g ≈ 1.83 kg.",
      },
      {
        text: "200 cm³ of an aqueous solution of a protein contains 1.26 g of the protein. The osmotic pressure at 300 K is 2.57 × 10⁻³ bar. What is the molar mass of the protein? (R = 0.083 L bar mol⁻¹ K⁻¹)",
        options: ["30,510 g mol⁻¹", "61,022 g mol⁻¹", "15,255 g mol⁻¹", "45,000 g mol⁻¹"],
        correct: "B",
        topic: "Osmotic Pressure",
        explanation:
          "M₂ = (w₂ R T) / (Π V) = (1.26 × 0.083 × 300) / (2.57 × 10⁻³ × 0.200) ≈ 61,022 g mol⁻¹.",
      },
      {
        text: "Which membrane material is commonly used in reverse osmosis desalination plants?",
        options: [
          "Vulcanised rubber",
          "Cellulose acetate",
          "Polystyrene",
          "Teflon",
        ],
        correct: "B",
        topic: "Reverse Osmosis",
        explanation:
          "A film of cellulose acetate placed over a suitable support is permeable to water but impermeable to dissolved ions/impurities.",
      },
      {
        text: "Preservation of meat by salting and of fruits by adding sugar protects against bacterial action because:",
        options: [
          "Salt and sugar oxidise bacteria",
          "Bacteria lose water by osmosis, shrivel, and die",
          "pH becomes strongly acidic",
          "Oxygen solubility increases",
        ],
        correct: "B",
        topic: "Osmosis Applications",
        explanation:
          "High external solute concentration draws water out of bacterial cells via osmosis, causing them to shrivel and die.",
      },
      {
        text: "2 g of benzoic acid (C₆H₅COOH, M = 122 g mol⁻¹) dissolved in 25 g of benzene shows a depression in freezing point equal to 1.62 K (K_f = 4.9 K kg mol⁻¹). What is the percentage association of benzoic acid if it forms a dimer?",
        options: ["50.4%", "75.2%", "99.2%", "24.6%"],
        correct: "C",
        topic: "van't Hoff Factor Numerical",
        explanation:
          "M_obs = (4.9 × 2 × 1000) / (25 × 1.62) = 241.98 g mol⁻¹. i = 122 / 241.98 = 0.504. For dimerisation, α = 2(1 − i) = 2(0.496) = 0.992 = 99.2%.",
      },
      {
        text: "0.6 mL of acetic acid (density 1.06 g mL⁻¹) is dissolved in 1 L of water. If ΔT_f = 0.0205 °C and K_f = 1.86 K kg mol⁻¹, what is the van't Hoff factor (i)?",
        options: ["0.52", "1.041", "1.98", "1.50"],
        correct: "B",
        topic: "van't Hoff Factor Numerical",
        explanation:
          "Mass = 0.6 × 1.06 = 0.636 g; moles = 0.636/60 = 0.0106 mol ≈ 0.0106 m. ΔT_f(calc) = 1.86 × 0.0106 = 0.0197 K. i = 0.0205 / 0.0197 ≈ 1.041.",
      },
      {
        text: "What is the normality of a 0.5 M H₂SO₄ solution?",
        options: ["0.25 N", "0.5 N", "1.0 N", "2.0 N"],
        correct: "C",
        topic: "Concentration Terms",
        explanation:
          "H₂SO₄ is dibasic (n-factor = 2). Normality = Molarity × n-factor = 0.5 × 2 = 1.0 N.",
      },
      {
        text: "Which of the following aqueous solutions has the lowest freezing point?",
        options: ["0.01 M Urea", "0.01 M KCl", "0.01 M Na₂SO₄", "0.01 M K₄[Fe(CN)₆]"],
        correct: "D",
        topic: "Colligative Properties",
        explanation:
          "K₄[Fe(CN)₆] dissociates into 5 ions (4 K⁺ + [Fe(CN)₆]⁴⁻), giving the largest ΔT_f and hence the lowest freezing point.",
      },
      {
        text: "A 5% (w/v) solution of cane sugar (M = 342) is isotonic with a 1% (w/v) solution of substance X. What is the molar mass of X?",
        options: ["34.2 g mol⁻¹", "68.4 g mol⁻¹", "171 g mol⁻¹", "136.8 g mol⁻¹"],
        correct: "B",
        topic: "Isotonic Solutions",
        explanation:
          "For isotonic non-electrolytes, w₁/M₁ = w₂/M₂ => 5/342 = 1/M_X => M_X = 342/5 = 68.4 g mol⁻¹.",
      },
      {
        text: "Why is K_b or K_f dependent on the nature of the solvent rather than the solute?",
        options: [
          "Because K_b = R M₁ T_b² / (1000 Δ_vap H)",
          "Because solute molecules do not enter the vapour phase",
          "Because molality is independent of temperature",
          "Because Raoult's law fails for concentrated solutes",
        ],
        correct: "A",
        topic: "Boiling & Freezing Constants",
        explanation:
          "Thermodynamically, K_b = (R M₁ T_b²) / (1000 Δ_vap H) and K_f = (R M₁ T_f²) / (1000 Δ_fus H), which depend solely on solvent properties.",
      },
      {
        text: "If an aqueous solution of NaCl is diluted with more water, its osmotic pressure at constant temperature:",
        options: ["Increases", "Decreases", "Remains constant", "Becomes zero immediately"],
        correct: "B",
        topic: "Osmotic Pressure",
        explanation:
          "Π = i C R T. Dilution lowers molar concentration C, so osmotic pressure decreases.",
      },
      {
        text: "Which statement is correct regarding an ideal binary liquid solution at constant temperature?",
        options: [
          "Plot of p_total vs mole fraction is curved",
          "Total vapour pressure always lies between p₁° and p₂°",
          "Heat is absorbed on mixing",
          "Volume expands on mixing",
        ],
        correct: "B",
        topic: "Ideal Solutions",
        explanation:
          "Since p_total = p₁° + (p₂° − p₁°)x₂ is linear in x₂ (0 ≤ x₂ ≤ 1), p_total always lies between p₁° and p₂°.",
      },
      {
        text: "For a 10% (w/w) aqueous solution of glucose (M = 180 g mol⁻¹), what is the molality?",
        options: ["0.556 m", "0.617 m", "0.495 m", "1.11 m"],
        correct: "B",
        topic: "Molality Numerical",
        explanation:
          "10 g glucose in 90 g water: m = (10/180) / 0.090 = 0.05556 / 0.090 = 0.617 mol kg⁻¹.",
      },
      {
        text: "What happens when wilted flowers are placed in fresh water?",
        options: [
          "They wilt further due to exosmosis",
          "They revive due to endosmosis of water into the cells",
          "Water moves from flowers into fresh water",
          "No osmotic flow occurs",
        ],
        correct: "B",
        topic: "Osmosis Applications",
        explanation:
          "Fresh water is hypotonic relative to cell sap, so water enters the cells via endosmosis, restoring turgidity.",
      },
      {
        text: "The van't Hoff factor (i) for 0.1 M Ba(NO₃)₂ solution is 2.74. What is its degree of dissociation (α)?",
        options: ["74%", "87%", "91.3%", "65%"],
        correct: "B",
        topic: "van't Hoff Factor Numerical",
        explanation:
          "Ba(NO₃)₂ gives n = 3 ions. α = (i − 1)/(n − 1) = (2.74 − 1)/(3 − 1) = 1.74 / 2 = 0.87 = 87%.",
      },
      {
        text: "Which of the following does NOT affect the solubility of a gas in a liquid?",
        options: [
          "Nature of gas and solvent",
          "Temperature",
          "Partial pressure of the gas",
          "Surface area of the liquid container",
        ],
        correct: "D",
        topic: "Solubility of Gases",
        explanation:
          "Equilibrium solubility depends on nature of gas/solvent, temperature, and pressure (Henry's law), not on container surface area.",
      },
    ]
  ),
];
