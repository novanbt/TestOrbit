import { buildSeedEntry, type SeedTestEntry } from "./types";

const sci10Bio5Topic1 = buildSeedEntry(
  {
    id: "sci10-b5-t1",
    slug: "class-10-science-c5-nutrition-autotrophic-heterotrophic-digestion",
    title: "Life Processes: Autotrophic, Heterotrophic & Human Nutrition",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering molecular movements, photosynthesis (Activities 5.1 & 5.2), stomata/guard cells, Amoeba/Paramoecium nutrition, and human alimentary canal.",
    topics: [
      "Life Processes & Diffusion",
      "Autotrophic Nutrition & Photosynthesis",
      "Stomata & Raw Materials",
      "Heterotrophic Nutrition (Amoeba, Paramoecium, Parasites)",
      "Human Digestive System & Enzymes",
    ],
    tags: ["Class 10", "Science", "Biology", "Chapter 5", "Life Processes", "Nutrition"],
  },
  [
    {
      text: "Why is simple diffusion insufficient to meet the oxygen requirements of multi-cellular organisms like humans?",
      options: [
        "Oxygen cannot diffuse through water",
        "In multi-cellular organisms, all cells are NOT in direct contact with the surrounding environment",
        "Humans have no lungs",
        "Diffusion only works for CO2",
      ],
      correct: "B",
      topic: "Life Processes & Diffusion",
      explanation:
        "Unlike single-celled organisms whose entire surface contacts the environment, most cells in large multi-cellular bodies are deep inside.",
    },
    {
      text: "In plants, carbohydrates not used immediately after photosynthesis are stored as _____, while in humans some energy is stored as _____.",
      options: [
        "Glycogen; Starch",
        "Starch; Glycogen",
        "Cellulose; Glucose",
        "Sucrose; Protein",
      ],
      correct: "B",
      topic: "Autotrophic Nutrition & Photosynthesis",
      explanation:
        "Plants store carbohydrates as starch; animals/humans store energy as glycogen.",
    },
    {
      text: "In Activity 5.1 (testing a variegated leaf for starch), why is the leaf boiled in ALCOHOL inside a water-bath?",
      options: [
        "To add starch to the leaf",
        "To remove chlorophyll (decolourise the leaf) so the blue-black iodine-starch colour can be clearly observed",
        "To kill bacteria only",
        "To open stomata",
      ],
      correct: "B",
      topic: "Autotrophic Nutrition & Photosynthesis",
      explanation:
        "Boiling alcohol dissolves chlorophyll out of the leaf, turning the solution green and leaving the leaf pale so iodine staining is visible.",
    },
    {
      text: "In Activity 5.2 (two potted plants under bell-jars, one with a watch-glass of potassium hydroxide), what is the role of KOH?",
      options: [
        "To release oxygen",
        "To absorb carbon dioxide (proving CO2 is essential for photosynthesis)",
        "To provide nitrogen",
        "To absorb water vapour",
      ],
      correct: "B",
      topic: "Stomata & Raw Materials",
      explanation:
        "KOH absorbs CO2 inside the bell jar, so the leaf in that jar tests negative for starch.",
    },
    {
      text: "How do desert plants carry out photosynthesis while minimising water loss during the hot day?",
      options: [
        "They do not need CO2",
        "They take up CO2 at night and prepare an intermediate which is acted upon by energy absorbed by chlorophyll during the day",
        "They photosynthesise using roots",
        "They never open stomata",
      ],
      correct: "B",
      topic: "Autotrophic Nutrition & Photosynthesis",
      explanation:
        "Desert plants absorb CO2 at night when stomata can open safely, and complete photosynthesis using sunlight during the day.",
    },
    {
      text: "Opening and closing of stomatal pores is controlled by:",
      options: [
        "Chloroplasts directly",
        "Guard cells (swell when water flows in to open pore; shrink to close pore)",
        "Xylem vessels",
        "Root hairs",
      ],
      correct: "B",
      topic: "Stomata & Raw Materials",
      explanation:
        "Guard cells swell on water intake (pore opens) and shrink on water loss (pore closes).",
    },
    {
      text: "How is nitrogen (essential for protein synthesis) taken up by terrestrial plants from the soil?",
      options: [
        "Directly as N2 gas through leaves",
        "As inorganic nitrates or nitrites, or organic compounds prepared by bacteria from atmospheric nitrogen",
        "Through stomata only",
        "From sunlight",
      ],
      correct: "B",
      topic: "Stomata & Raw Materials",
      explanation:
        "Plants absorb nitrogen from soil as nitrates/nitrites or bacterial nitrogenous compounds.",
    },
    {
      text: "Which organisms break down food material OUTSIDE their body and then absorb it?",
      options: [
        "Cuscuta, ticks and leeches",
        "Fungi like bread moulds, yeast and mushrooms",
        "Cow and lion",
        "Amoeba and Paramoecium",
      ],
      correct: "B",
      topic: "Heterotrophic Nutrition (Amoeba, Paramoecium, Parasites)",
      explanation:
        "Fungi (saprotrophs) digest food externally and absorb nutrients; cuscuta (amar-bel), ticks, lice, leeches, and tapeworms are parasites.",
    },
    {
      text: "How do Amoeba and Paramoecium differ in taking in food?",
      options: [
        "Amoeba uses temporary finger-like pseudopodia anywhere on its surface; Paramoecium has a definite shape and takes food at a specific spot moved by cilia",
        "Paramoecium uses pseudopodia; Amoeba uses cilia",
        "Both use tentacles",
        "Both absorb through roots",
      ],
      correct: "A",
      topic: "Heterotrophic Nutrition (Amoeba, Paramoecium, Parasites)",
      explanation:
        "Amoeba engulfs food via pseudopodia forming a food vacuole; Paramoecium sweeps food to a specific oral spot via cilia.",
    },
    {
      text: "In Activity 5.3, when saliva is added to starch solution (test tube A) and left for 20–30 minutes before adding iodine, what happens?",
      options: [
        "Tube A turns dark blue-black",
        "Tube A does NOT turn blue-black because salivary amylase breaks down starch into simple sugar",
        "Tube B turns colourless",
        "Both turn red",
      ],
      correct: "B",
      topic: "Human Digestive System & Enzymes",
      explanation:
        "Salivary amylase digests starch into simple sugar, so iodine gives no blue-black colour in tube A.",
    },
    {
      text: "In the stomach, gastric glands secrete HCl, pepsin, and mucus. What are the roles of HCl and mucus respectively?",
      options: [
        "HCl digests fat; mucus digests starch",
        "HCl creates an acidic medium for pepsin to act (and kills germs); mucus protects the inner lining of the stomach from the acid",
        "HCl makes food alkaline; mucus absorbs water",
        "Both digest proteins",
      ],
      correct: "B",
      topic: "Human Digestive System & Enzymes",
      explanation:
        "Pepsin requires an acidic medium (provided by HCl), while mucus shields the stomach wall from HCl.",
    },
    {
      text: "Why do herbivores (like cows) have a LONGER small intestine than carnivores (like tigers)?",
      options: [
        "Meat is harder to digest than grass",
        "Cellulose in grass takes longer to digest, whereas meat is easier to digest",
        "Herbivores eat less frequently",
        "Carnivores absorb water in the small intestine",
      ],
      correct: "B",
      topic: "Human Digestive System & Enzymes",
      explanation:
        "Herbivores need a longer small intestine to allow cellulose digestion.",
    },
    {
      text: "What are the two functions of BILE juice (secreted by the liver) in the small intestine?",
      options: [
        "Digests starch and proteins",
        "Makes acidic food from stomach alkaline (for pancreatic enzymes) and emulsifies large fat globules into smaller globules",
        "Absorbs glucose",
        "Produces HCl",
      ],
      correct: "B",
      topic: "Human Digestive System & Enzymes",
      explanation:
        "Bile salts emulsify large fat globules (increasing lipase efficiency) and alkalinise chyme.",
    },
    {
      text: "In the small intestine, intestinal juice finally converts proteins, complex carbohydrates, and fats into:",
      options: [
        "Amino acids, glucose, and fatty acids + glycerol",
        "Peptones, starch, and bile salts",
        "Urea, glycogen, and amino acids",
        "Pyruvate, ethanol, and CO2",
      ],
      correct: "A",
      topic: "Human Digestive System & Enzymes",
      explanation:
        "Complete digestion yields amino acids (from proteins), glucose (from carbohydrates), and fatty acids + glycerol (from fats).",
    },
    {
      text: "The inner lining of the small intestine has numerous finger-like projections called _____, which _____.",
      options: [
        "Alveoli; exchange gases",
        "Villi; increase the surface area for absorption of digested food into blood vessels",
        "Nephrons; filter urine",
        "Cilia; push food",
      ],
      correct: "B",
      topic: "Human Digestive System & Enzymes",
      explanation:
        "Villi are richly supplied with blood vessels and maximise absorptive surface area.",
    },
  ]
);

const sci10Bio5Topic2 = buildSeedEntry(
  {
    id: "sci10-b5-t2",
    slug: "class-10-science-c5-respiration-transportation",
    title: "Life Processes: Respiration & Transportation (Humans & Plants)",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering glucose breakdown pathways, ATP, alveoli & haemoglobin, heart double circulation, BP, arteries/veins/lymph, xylem transpiration & phloem translocation.",
    topics: [
      "Glucose Breakdown & ATP",
      "Human Respiratory System & Gas Transport",
      "Human Heart & Double Circulation",
      "Blood Vessels, BP, Platelets & Lymph",
      "Transportation in Plants (Xylem & Phloem)",
    ],
    tags: ["Class 10", "Science", "Biology", "Chapter 5", "Respiration", "Transportation"],
  },
  [
    {
      text: "The first step in all cellular respiration pathways is the breakdown of 6-carbon glucose into 3-carbon _____ in the _____.",
      options: [
        "Ethanol; Mitochondria",
        "Pyruvate; Cytoplasm",
        "Lactic acid; Nucleus",
        "CO2; Chloroplast",
      ],
      correct: "B",
      topic: "Glucose Breakdown & ATP",
      explanation:
        "Glucose (6C) breaks down into pyruvate (3C) in the cytoplasm in both aerobic and anaerobic respiration.",
    },
    {
      text: "What are the products of pyruvate breakdown in (i) Yeast (absence of O2), (ii) Muscle cells (lack of O2), and (iii) Mitochondria (presence of O2)?",
      options: [
        "(i) Ethanol + CO2; (ii) Lactic acid (causes cramps); (iii) CO2 + H2O",
        "(i) Lactic acid; (ii) Ethanol + CO2; (iii) Glucose",
        "(i) CO2 + H2O; (ii) Ethanol; (iii) Lactic acid",
        "(i) Methanol; (ii) Pyruvate; (iii) O2",
      ],
      correct: "A",
      topic: "Glucose Breakdown & ATP",
      explanation:
        "NCERT Fig. 5.8: Yeast -> ethanol + CO2; Muscle cells (lack of O2) -> lactic acid; Mitochondria (aerobic) -> CO2 + H2O.",
    },
    {
      text: "When the terminal phosphate linkage in ATP is broken using water, how much energy is released?",
      options: ["10.5 kJ/mol", "30.5 kJ/mol", "50.5 kJ/mol", "100 kJ/mol"],
      correct: "B",
      topic: "Glucose Breakdown & ATP",
      explanation:
        "NCERT More to Know: Breaking the terminal phosphate linkage in ATP releases 30.5 kJ/mol.",
    },
    {
      text: "Why is the rate of breathing in aquatic organisms (like fishes) much faster than in terrestrial organisms?",
      options: [
        "Fishes have larger lungs",
        "The amount of dissolved oxygen in water is fairly low compared to oxygen in air",
        "Water has more CO2",
        "Fishes are cold-blooded",
      ],
      correct: "B",
      topic: "Human Respiratory System & Gas Transport",
      explanation:
        "Because dissolved O2 concentration in water is low, fishes must pass water rapidly over gills.",
    },
    {
      text: "What is the role of rings of cartilage present in the human throat (trachea)?",
      options: [
        "To produce sound",
        "To ensure that the air-passage does not collapse",
        "To filter dust",
        "To absorb oxygen",
      ],
      correct: "B",
      topic: "Human Respiratory System & Gas Transport",
      explanation:
        "C-shaped rings of cartilage keep the trachea open so the air passage does not collapse.",
    },
    {
      text: "How are oxygen and carbon dioxide predominantly transported in human blood?",
      options: [
        "O2 by plasma; CO2 by RBCs",
        "O2 by haemoglobin in RBCs; CO2 mostly in dissolved form in blood plasma (since CO2 is more soluble in water)",
        "Both by platelets",
        "Both by lymph",
      ],
      correct: "B",
      topic: "Human Respiratory System & Gas Transport",
      explanation:
        "Haemoglobin in RBCs carries O2; CO2 is much more soluble in water so it is mostly transported dissolved in plasma.",
    },
    {
      text: "Why do lungs always contain a 'residual volume' of air during the breathing cycle?",
      options: [
        "To keep the chest heavy",
        "So that there is sufficient time for oxygen to be absorbed and carbon dioxide to be released",
        "To prevent ribs from moving",
        "To store CO2",
      ],
      correct: "B",
      topic: "Human Respiratory System & Gas Transport",
      explanation:
        "Residual volume ensures continuous gas exchange even between breaths.",
    },
    {
      text: "Why do ventricles of the human heart have thicker muscular walls than the atria?",
      options: [
        "Atria store more blood",
        "Ventricles have to pump blood into various organs of the body (and lungs) under high pressure",
        "Atria have valves",
        "Ventricles receive blood from veins",
      ],
      correct: "B",
      topic: "Human Heart & Double Circulation",
      explanation:
        "Ventricles pump blood out to the body/lungs, requiring thicker muscular walls than atria.",
    },
    {
      text: "Match the heart chambers: Birds & Mammals, Amphibians & Reptiles, Fishes.",
      options: [
        "4-chambered (double circulation); 3-chambered (tolerate some mixing); 2-chambered (single circulation)",
        "2-chambered; 4-chambered; 3-chambered",
        "3-chambered; 4-chambered; 2-chambered",
        "All have 4 chambers",
      ],
      correct: "A",
      topic: "Human Heart & Double Circulation",
      explanation:
        "Birds/mammals need high energy for constant body temperature (4 chambers); amphibians/reptiles have 3 chambers; fishes have 2 chambers (blood passes heart once per cycle).",
    },
    {
      text: "Normal systolic and diastolic blood pressure in humans (measured by a sphygmomanometer) are respectively:",
      options: [
        "80 mmHg and 120 mmHg",
        "120 mmHg and 80 mmHg",
        "140 mmHg and 90 mmHg",
        "100 mmHg and 60 mmHg",
      ],
      correct: "B",
      topic: "Blood Vessels, BP, Platelets & Lymph",
      explanation:
        "Systolic (ventricular contraction) ~120 mmHg; diastolic (ventricular relaxation) ~80 mmHg.",
    },
    {
      text: "Why do veins have valves while arteries have thick elastic walls?",
      options: [
        "Arteries carry blood under high pressure away from heart; veins carry blood back under low pressure and valves ensure one-way flow",
        "Veins carry oxygenated blood",
        "Arteries have valves too",
        "Capillaries have thick walls",
      ],
      correct: "A",
      topic: "Blood Vessels, BP, Platelets & Lymph",
      explanation:
        "Arteries withstand high pumping pressure; veins use valves to prevent backflow.",
    },
    {
      text: "Which blood cells help plug leaks at points of injury by clotting the blood?",
      options: ["RBCs", "WBCs", "Platelets", "Plasma proteins only"],
      correct: "C",
      topic: "Blood Vessels, BP, Platelets & Lymph",
      explanation:
        "Platelet cells circulate in blood and help clot blood at injury sites.",
    },
    {
      text: "What is Lymph (tissue fluid), and what is its key role in digestion?",
      options: [
        "Red fluid carrying O2",
        "Colourless fluid (less protein than plasma) that drains excess extracellular fluid back into blood and carries digested & absorbed fat from the intestine",
        "Urine precursor",
        "Digestive enzyme",
      ],
      correct: "B",
      topic: "Blood Vessels, BP, Platelets & Lymph",
      explanation:
        "Lymph carries digested and absorbed fat from the intestine and drains excess tissue fluid into veins.",
    },
    {
      text: "In plants, which force is more important for water transport in xylem at NIGHT, and which is the major driving force during the DAY?",
      options: [
        "Transpiration pull at night; Root pressure during day",
        "Root pressure (active ion uptake) at night; Transpiration pull (evaporation from stomata) during the day",
        "Phloem translocation at night",
        "Diffusion only",
      ],
      correct: "B",
      topic: "Transportation in Plants (Xylem & Phloem)",
      explanation:
        "Root pressure pushes water up at night; when stomata are open during the day, transpiration pull is the major driving force.",
    },
    {
      text: "How does translocation of sucrose and amino acids in PHLOEM differ from water transport in xylem?",
      options: [
        "Phloem transport is only downward",
        "Translocation in phloem (sieve tubes + companion cells) occurs in BOTH upward and downward directions and requires energy from ATP",
        "Xylem requires ATP; phloem is purely passive",
        "Phloem transports only water",
      ],
      correct: "B",
      topic: "Transportation in Plants (Xylem & Phloem)",
      explanation:
        "Sucrose is actively loaded into phloem using ATP, increasing osmotic pressure to move food both up and down to areas of lower pressure.",
    },
  ]
);

const sci10Bio5Topic3 = buildSeedEntry(
  {
    id: "sci10-b5-t3",
    slug: "class-10-science-c5-excretion-nephron-dialysis-plants",
    title: "Life Processes: Excretion in Humans & Plants",
    difficulty: "Intermediate",
    durationMinutes: 20,
    description:
      "Topic-wise test covering human excretory organs, nephron structure (glomerulus, Bowman's capsule), selective reabsorption, hemodialysis, organ donation, and plant excretion.",
    topics: [
      "Human Excretory System",
      "Nephron Structure & Urine Formation",
      "Regulation & Artificial Kidney (Hemodialysis)",
      "Organ Donation",
      "Excretion in Plants",
    ],
    tags: ["Class 10", "Science", "Biology", "Chapter 5", "Excretion", "Nephron"],
  },
  [
    {
      text: "What is the basic filtration unit in the human kidney?",
      options: ["Alveolus", "Neuron", "Nephron", "Villus"],
      correct: "C",
      topic: "Nephron Structure & Urine Formation",
      explanation:
        "Each kidney contains large numbers of filtration units called nephrons packed close together.",
    },
    {
      text: "What is the correct pathway of urine from formation to release from the human body?",
      options: [
        "Kidney -> Urethra -> Urinary bladder -> Ureter",
        "Kidney -> Ureter -> Urinary bladder -> Urethra",
        "Urinary bladder -> Kidney -> Ureter -> Urethra",
        "Bowman's capsule -> Urethra -> Kidney",
      ],
      correct: "B",
      topic: "Human Excretory System",
      explanation:
        "Urine formed in kidneys passes through ureters into the urinary bladder for storage, then exits through the urethra.",
    },
    {
      text: "In a nephron, the cluster of thin-walled blood capillaries is called _____, and the cup-shaped end of the coiled tube collecting filtrate is called _____.",
      options: [
        "Bowman's capsule; Glomerulus",
        "Glomerulus; Bowman's capsule",
        "Collecting duct; Renal artery",
        "Villus; Alveolus",
      ],
      correct: "B",
      topic: "Nephron Structure & Urine Formation",
      explanation:
        "Glomerulus is the capillary cluster; Bowman's capsule collects the initial filtrate.",
    },
    {
      text: "Which substances from the initial filtrate are selectively RE-ABSORBED as urine flows along the nephron tubule?",
      options: [
        "Urea and uric acid",
        "Glucose, amino acids, salts, and a major amount of water",
        "Only red blood cells",
        "Nothing is reabsorbed",
      ],
      correct: "B",
      topic: "Nephron Structure & Urine Formation",
      explanation:
        "Useful substances (glucose, amino acids, salts, and needed water) are selectively reabsorbed along the tubular part of the nephron.",
    },
    {
      text: "In a healthy adult, the initial filtrate in the kidneys is about _____ daily, while the volume of urine actually excreted is only _____.",
      options: [
        "18 L; 5 L",
        "180 L; 1 to 2 L",
        "50 L; 10 L",
        "5 L; 1 L",
      ],
      correct: "B",
      topic: "Nephron Structure & Urine Formation",
      explanation:
        "Out of ~180 L of initial filtrate daily, ~99% is reabsorbed in the kidney tubules, leaving only 1–2 L excreted.",
    },
    {
      text: "What two factors regulate the amount of water reabsorbed in the kidney tubules (and hence urine volume)?",
      options: [
        "Heart rate and breathing rate",
        "How much excess water is in the body, and how much dissolved waste needs to be excreted",
        "Blood group and age",
        "Stomach acidity",
      ],
      correct: "B",
      topic: "Regulation & Artificial Kidney (Hemodialysis)",
      explanation:
        "Water reabsorption depends on body hydration (excess water) and the amount of dissolved nitrogenous waste to excrete.",
    },
    {
      text: "How does an artificial kidney (hemodialysis) differ from a natural human kidney?",
      options: [
        "Dialysis uses active transport",
        "In hemodialysis, wastes diffuse from blood into dialysing fluid across semi-permeable tubes, but there is NO re-absorption involved",
        "Dialysis produces urea",
        "Dialysing fluid has higher osmotic pressure than blood",
      ],
      correct: "B",
      topic: "Regulation & Artificial Kidney (Hemodialysis)",
      explanation:
        "Dialysing fluid has the same osmotic pressure as blood (minus nitrogenous wastes), and unlike real kidneys, no reabsorption occurs.",
    },
    {
      text: "Why can we usually control the urge to urinate?",
      options: [
        "The ureters have valves",
        "The urinary bladder is muscular and under nervous control",
        "The kidneys stop filtering",
        "The urethra is blocked",
      ],
      correct: "B",
      topic: "Human Excretory System",
      explanation:
        "Because the muscular urinary bladder is under nervous control, urination can be voluntarily controlled.",
    },
    {
      text: "Which nitrogenous waste products are removed by the kidneys from the blood?",
      options: [
        "CO2 and O2",
        "Urea or uric acid",
        "Glucose and starch",
        "Bile salts",
      ],
      correct: "B",
      topic: "Human Excretory System",
      explanation:
        "Kidneys filter out nitrogenous wastes such as urea or uric acid.",
    },
    {
      text: "Which organs/tissues can be donated even while the donor is ALIVE?",
      options: [
        "Heart and brain",
        "One kidney, part of a liver, lung, and certain tissues",
        "Only corneas",
        "None while alive",
      ],
      correct: "B",
      topic: "Organ Donation",
      explanation:
        "NCERT Think it over: Most donations happen after death/brain death, but a kidney, part of a liver, lung, etc., can be donated while alive.",
    },
    {
      text: "What gaseous waste product is generated by plants during photosynthesis?",
      options: ["Nitrogen", "Oxygen", "Hydrogen", "Methane"],
      correct: "B",
      topic: "Excretion in Plants",
      explanation:
        "Oxygen generated during photosynthesis is a waste product for the plant (along with CO2 from respiration).",
    },
    {
      text: "How do plants get rid of excess water?",
      options: [
        "Through kidneys",
        "By transpiration through stomata",
        "By phloem translocation",
        "By root pressure",
      ],
      correct: "B",
      topic: "Excretion in Plants",
      explanation:
        "Plants lose excess water as vapour via transpiration.",
    },
    {
      text: "Where do plants store solid/liquid waste products like resins and gums?",
      options: [
        "In phloem sieve tubes",
        "In cellular vacuoles, leaves that fall off, and especially in old xylem (as resins and gums)",
        "In guard cells only",
        "In flowers only",
      ],
      correct: "B",
      topic: "Excretion in Plants",
      explanation:
        "Plants store wastes in vacuoles, shedding leaves, and as resins/gums in old xylem, and also excrete some into surrounding soil.",
    },
    {
      text: "Many unicellular organisms remove metabolic wastes primarily by:",
      options: [
        "Nephrons",
        "Simple diffusion from the body surface into surrounding water",
        "Hemodialysis",
        "Transpiration",
      ],
      correct: "B",
      topic: "Human Excretory System",
      explanation:
        "Unicellular organisms use simple diffusion across their cell surface.",
    },
    {
      text: "Why is there a controversy about whether viruses are truly alive or not?",
      options: [
        "They are too big",
        "Viruses do not show any molecular movement in them until they infect a host cell",
        "They only live in water",
        "They perform photosynthesis",
      ],
      correct: "B",
      topic: "Human Excretory System",
      explanation:
        "NCERT Ch 5 intro: Viruses lack molecular movement outside a host cell.",
    },
  ]
);

const sci10Bio5Chapter = buildSeedEntry(
  {
    id: "sci10-b5-ch",
    slug: "class-10-science-c5-complete-chapter-test",
    title: "Chapter 5 Complete Test: Life Processes",
    difficulty: "Intermediate",
    durationMinutes: 35,
    description:
      "Comprehensive 25-question NCERT Class 10 Chapter 5 test covering Nutrition, Respiration, Transportation, and Excretion in humans and plants.",
    topics: [
      "Nutrition",
      "Respiration",
      "Human Transportation",
      "Plant Transportation",
      "Excretion",
    ],
    tags: ["Class 10", "Science", "Biology", "Chapter 5", "Chapter Test", "Life Processes"],
  },
  [
    {
      text: "The kidneys in human beings are a part of the system for:",
      options: ["Nutrition", "Respiration", "Excretion", "Transportation"],
      correct: "C",
      topic: "Excretion",
      explanation: "Kidneys filter nitrogenous wastes from blood (excretion).",
    },
    {
      text: "The xylem in plants are responsible for:",
      options: [
        "Transport of water",
        "Transport of food",
        "Transport of amino acids",
        "Transport of oxygen",
      ],
      correct: "A",
      topic: "Plant Transportation",
      explanation: "Xylem transports water and dissolved minerals from roots to aerial parts.",
    },
    {
      text: "The autotrophic mode of nutrition requires:",
      options: [
        "Carbon dioxide and water",
        "Chlorophyll",
        "Sunlight",
        "All of the above",
      ],
      correct: "D",
      topic: "Nutrition",
      explanation: "Photosynthesis requires CO2, water, chlorophyll, and sunlight.",
    },
    {
      text: "The breakdown of pyruvate to give carbon dioxide, water and energy takes place in:",
      options: ["Cytoplasm", "Mitochondria", "Chloroplast", "Nucleus"],
      correct: "B",
      topic: "Respiration",
      explanation: "Aerobic breakdown of pyruvate occurs in mitochondria.",
    },
    {
      text: "Which enzyme in saliva breaks down starch into simple sugar?",
      options: ["Pepsin", "Trypsin", "Salivary amylase", "Lipase"],
      correct: "C",
      topic: "Nutrition",
      explanation: "Salivary amylase begins carbohydrate digestion in the mouth.",
    },
    {
      text: "Which muscle regulates the exit of food from the stomach into the small intestine in small amounts?",
      options: [
        "Diaphragm",
        "Sphincter muscle",
        "Cardiac muscle",
        "Biceps",
      ],
      correct: "B",
      topic: "Nutrition",
      explanation: "The sphincter muscle regulates food release from stomach to small intestine.",
    },
    {
      text: "Pancreatic juice contains _____ for digesting proteins and _____ for breaking down emulsified fats.",
      options: [
        "Pepsin; Bile",
        "Trypsin; Lipase",
        "Amylase; Pepsin",
        "Mucus; HCl",
      ],
      correct: "B",
      topic: "Nutrition",
      explanation: "Pancreatic trypsin digests proteins; pancreatic lipase digests emulsified fats.",
    },
    {
      text: "What happens to undigested food in the large intestine?",
      options: [
        "Proteins are digested",
        "Its walls absorb more water from the material before waste exits via the anus",
        "Fats are emulsified",
        "Glucose is synthesised",
      ],
      correct: "B",
      topic: "Nutrition",
      explanation: "The large intestine absorbs water from unabsorbed food.",
    },
    {
      text: "Which parasitic plant derives nutrition from host plants without killing them?",
      options: ["Mushroom", "Yeast", "Cuscuta (amar-bel)", "Bread mould"],
      correct: "C",
      topic: "Nutrition",
      explanation: "Cuscuta (amar-bel) is a parasitic plant.",
    },
    {
      text: "In Activity 5.4, lime water turns milky much FASTER when we blow exhaled air through it compared to passing atmospheric air with a pichkari. Why?",
      options: [
        "Exhaled air has a much higher percentage of CO2 than atmospheric air",
        "Exhaled air is colder",
        "Pichkari adds oxygen",
        "Atmospheric air has no gases",
      ],
      correct: "A",
      topic: "Respiration",
      explanation: "Cellular respiration produces CO2, so exhaled air is rich in CO2.",
    },
    {
      text: "If the alveolar surface of human lungs were spread out, it would cover about:",
      options: ["8 m2", "80 m2", "800 m2", "2 m2"],
      correct: "B",
      topic: "Respiration",
      explanation: "NCERT Do You Know: Alveolar surface area is about 80 m2.",
    },
    {
      text: "If diffusion alone moved oxygen in our body (without haemoglobin), how long would it take for an O2 molecule to travel from lungs to toes?",
      options: ["3 seconds", "3 minutes", "3 days", "3 years"],
      correct: "D",
      topic: "Respiration",
      explanation: "NCERT Do You Know: Diffusion alone would take ~3 years!",
    },
    {
      text: "Which substance in cigarette smoke destroys the hair-like cilia in the upper respiratory tract, leading to infections, cough, and lung cancer?",
      options: ["Oxygen", "Smoking/tobacco chemicals", "Water vapour", "Nitrogen"],
      correct: "B",
      topic: "Respiration",
      explanation: "Smoking destroys cilia that normally remove germs, dust, and harmful particles.",
    },
    {
      text: "Which chamber of the human heart receives oxygen-rich blood from the lungs via pulmonary veins?",
      options: [
        "Right atrium",
        "Left atrium",
        "Right ventricle",
        "Left ventricle",
      ],
      correct: "B",
      topic: "Human Transportation",
      explanation:
        "Oxygenated blood from lungs enters the left atrium, passes to left ventricle, and is pumped to the body via aorta.",
    },
    {
      text: "In fishes, blood passes through the heart how many times during one complete cycle through the body?",
      options: ["Once (single circulation)", "Twice (double circulation)", "Three times", "Zero times"],
      correct: "A",
      topic: "Human Transportation",
      explanation:
        "Fishes have 2-chambered hearts: heart -> gills (oxygenation) -> body -> heart.",
    },
    {
      text: "High blood pressure (hypertension) is caused by:",
      options: [
        "Relaxation of veins",
        "Constriction of arterioles, increasing resistance to blood flow",
        "Too many platelets",
        "Low haemoglobin",
      ],
      correct: "B",
      topic: "Human Transportation",
      explanation:
        "Constriction of arterioles increases resistance to blood flow, which can rupture arteries.",
    },
    {
      text: "What are the smallest blood vessels with one-cell-thick walls where exchange of materials occurs?",
      options: ["Arteries", "Veins", "Capillaries", "Vena cava"],
      correct: "C",
      topic: "Human Transportation",
      explanation: "Capillaries have one-cell-thick walls for diffusion/exchange with cells.",
    },
    {
      text: "Why do plants have low energy needs and relatively slow transport systems compared to animals?",
      options: [
        "Plants do not move and have a large proportion of dead cells in many tissues",
        "Plants have no cells",
        "Plants have 4-chambered hearts",
        "Plants do not respire",
      ],
      correct: "A",
      topic: "Plant Transportation",
      explanation:
        "Plants are stationary and contain many dead tissues, resulting in low energy requirements.",
    },
    {
      text: "What is the loss of water in the form of vapour from aerial parts of a plant called?",
      options: ["Translocation", "Transpiration", "Respiration", "Excretion"],
      correct: "B",
      topic: "Plant Transportation",
      explanation:
        "Transpiration creates suction pull for xylem water ascent and cools the plant.",
    },
    {
      text: "In spring, sugar stored in root or stem tissue is transported by phloem to buds (which need energy to grow) via:",
      options: [
        "Passive diffusion only",
        "ATP-driven loading of sucrose into sieve tubes, increasing osmotic pressure",
        "Transpiration pull",
        "Root pressure",
      ],
      correct: "B",
      topic: "Plant Transportation",
      explanation:
        "Phloem translocation uses ATP to load sucrose and move it from high-pressure to low-pressure tissues.",
    },
    {
      text: "Which process converts glucose to ethanol and CO2 in yeast during Activity 5.5?",
      options: [
        "Aerobic respiration",
        "Anaerobic respiration (fermentation)",
        "Photosynthesis",
        "Transpiration",
      ],
      correct: "B",
      topic: "Respiration",
      explanation:
        "Yeast ferments sugar anaerobically into ethanol and CO2 (turning lime water milky).",
    },
    {
      text: "What is the main cause of muscle cramps during sudden vigorous exercise?",
      options: [
        "Excess oxygen",
        "Accumulation of lactic acid from anaerobic breakdown of pyruvate in muscle cells",
        "Ethanol buildup",
        "Lack of water only",
      ],
      correct: "B",
      topic: "Respiration",
      explanation:
        "Lack of O2 in muscle cells converts pyruvate (3C) into lactic acid (3C), causing cramps.",
    },
    {
      text: "Which part of the nephron collects the filtrate from the glomerulus?",
      options: [
        "Ureter",
        "Bowman's capsule",
        "Urinary bladder",
        "Villus",
      ],
      correct: "B",
      topic: "Excretion",
      explanation: "Cup-shaped Bowman's capsule surrounds the glomerulus and collects filtrate.",
    },
    {
      text: "Which of the following is a plant excretory strategy?",
      options: [
        "Storing wastes in cellular vacuoles and falling leaves",
        "Storing resins and gums in old xylem",
        "Excreting some wastes into surrounding soil",
        "All of the above",
      ],
      correct: "D",
      topic: "Excretion",
      explanation:
        "Plants use vacuoles, shedding leaves, resins/gums in old xylem, transpiration, and soil excretion.",
    },
    {
      text: "Dental plaque is formed when:",
      options: [
        "Enamel melts from hot food",
        "Masses of bacterial cells together with food particles stick to teeth, preventing saliva from neutralising bacterial acids",
        "Saliva hardens on teeth",
        "Calcium increases",
      ],
      correct: "B",
      topic: "Nutrition",
      explanation:
        "Plaque traps bacteria and food particles on teeth; brushing removes plaque before acids demineralise enamel.",
    },
  ]
);

export const SCI10_CH5_TESTS: SeedTestEntry[] = [
  sci10Bio5Topic1,
  sci10Bio5Topic2,
  sci10Bio5Topic3,
  sci10Bio5Chapter,
];
