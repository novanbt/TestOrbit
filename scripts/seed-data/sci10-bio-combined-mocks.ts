import { buildSeedEntry, type SeedTestEntry } from "./types";

export const SCI10_BIO_COMBINED_MOCKS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "sci10-bio-ch5-6-mega",
      slug: "class-10-science-biology-mega-mock-ch5-ch6",
      title: "Class 10 Biology Mega Mock: Life Processes & Control/Coordination",
      difficulty: "Advanced",
      durationMinutes: 40,
      description:
        "30-question multi-chapter mock test integrating Chapter 5 (Life Processes: Nutrition, Respiration, Transportation, Excretion) and Chapter 6 (Control & Coordination: Nervous System, Brain, Plant & Animal Hormones).",
      topics: [
        "Nutrition & Digestion",
        "Respiration & ATP",
        "Circulation & Excretion",
        "Nervous System & Reflex Arc",
        "Plant Tropisms & Animal Hormones",
      ],
      tags: ["Class 10", "Science", "Biology", "Mega Mock", "Chapter 5", "Chapter 6"],
    },
    [
      {
        text: "Why do desert plants take up carbon dioxide at night instead of during the day?",
        options: [
          "Chlorophyll works only in the dark",
          "To prevent excessive water loss through open stomata during hot daytime hours; they form an intermediate at night and process it using sunlight by day",
          "Night air has 50% oxygen",
          "Roots release CO2 only at night",
        ],
        correct: "B",
        topic: "Nutrition & Digestion",
        explanation:
          "Desert plants open stomata at night to absorb CO2 and store it as an intermediate, then keep stomata closed by day to conserve water while completing photosynthesis.",
      },
      {
        text: "Which enzyme in pancreatic juice digests emulsified fats into fatty acids and glycerol?",
        options: [
          "Trypsin",
          "Salivary amylase",
          "Lipase",
          "Pepsin",
        ],
        correct: "C",
        topic: "Nutrition & Digestion",
        explanation:
          "Bile salts emulsify large fat globules into smaller globules, and pancreatic lipase breaks down emulsified fats.",
      },
      {
        text: "What is the role of hydrochloric acid (HCl) secreted by gastric glands in the stomach?",
        options: [
          "It turns the medium alkaline for trypsin",
          "It creates an acidic medium that facilitates the action of pepsin and kills harmful bacteria entering with food",
          "It emulsifies fats directly",
          "It absorbs vitamin B12",
        ],
        correct: "B",
        topic: "Nutrition & Digestion",
        explanation:
          "Gastric HCl creates an acidic pH required for pepsin to digest proteins and also kills ingested microbes.",
      },
      {
        text: "In human beings, where does complete digestion of carbohydrates, proteins, and fats occur?",
        options: [
          "Stomach",
          "Small intestine",
          "Large intestine",
          "Oesophagus",
        ],
        correct: "B",
        topic: "Nutrition & Digestion",
        explanation:
          "The small intestine receives secretions from the liver and pancreas along with intestinal juice to complete digestion of all macronutrients.",
      },
      {
        text: "Why is the small intestine in herbivores (like cows) much longer than in carnivores (like tigers)?",
        options: [
          "Herbivores eat meat which is hard to digest",
          "Plant cellulose takes longer to digest, requiring a longer small intestine, whereas meat is easier to digest",
          "Carnivores do not have a stomach",
          "Herbivores lack villi",
        ],
        correct: "B",
        topic: "Nutrition & Digestion",
        explanation:
          "Cellulose in plant food requires a longer time and tract for enzymatic/microbial digestion than meat.",
      },
      {
        text: "During vigorous exercise, muscle cramps occur due to accumulation of which 3-carbon molecule in muscle cells?",
        options: [
          "Ethanol",
          "Lactic acid",
          "Pyruvate",
          "Citric acid",
        ],
        correct: "B",
        topic: "Respiration & ATP",
        explanation:
          "When oxygen supply is insufficient in muscle cells, pyruvate is converted into lactic acid (3-carbon molecule), causing cramps.",
      },
      {
        text: "Where does the breakdown of pyruvate into carbon dioxide, water, and energy take place inside a eukaryotic cell?",
        options: [
          "Cytoplasm",
          "Mitochondria",
          "Ribosome",
          "Golgi body",
        ],
        correct: "B",
        topic: "Respiration & ATP",
        explanation:
          "Glycolysis (glucose -> pyruvate) occurs in cytoplasm, while aerobic breakdown of pyruvate occurs in mitochondria.",
      },
      {
        text: "Why is the rate of breathing in aquatic organisms much faster than in terrestrial organisms?",
        options: [
          "Aquatic animals have larger lungs",
          "The amount of dissolved oxygen in water is fairly low compared to the amount of oxygen in air",
          "Water contains more CO2 than oxygen",
          "Gills do not have blood capillaries",
        ],
        correct: "B",
        topic: "Respiration & ATP",
        explanation:
          "Because dissolved oxygen concentration in water is much lower than atmospheric oxygen, aquatic animals must breathe faster to obtain sufficient O2.",
      },
      {
        text: "What prevents the trachea (wind-pipe) from collapsing when there is less air in it?",
        options: [
          "Muscular valves",
          "Rings of cartilage",
          "Alveolar surfactant",
          "Pleural ribs",
        ],
        correct: "B",
        topic: "Respiration & ATP",
        explanation:
          "C-shaped rings of cartilage support the trachea in the throat so the air passage does not collapse.",
      },
      {
        text: "Why do amphibians and many reptiles have a three-chambered heart, unlike birds and mammals which have a four-chambered heart?",
        options: [
          "Birds and mammals have lower energy needs",
          "Birds and mammals use energy constantly to maintain body temperature and need complete separation of oxygenated and deoxygenated blood for high oxygen efficiency",
          "Amphibians do not respire",
          "Reptiles lack blood vessels",
        ],
        correct: "B",
        topic: "Circulation & Excretion",
        explanation:
          "Four-chambered hearts prevent mixing of oxygenated and deoxygenated blood, ensuring high O2 delivery for warm-blooded birds and mammals; amphibians/reptiles tolerate some mixing as their body temperature tracks the environment.",
      },
      {
        text: "Which chamber of the human heart receives oxygenated blood from the lungs via the pulmonary veins?",
        options: [
          "Right atrium",
          "Left atrium",
          "Right ventricle",
          "Left ventricle",
        ],
        correct: "B",
        topic: "Circulation & Excretion",
        explanation:
          "Oxygen-rich blood from the lungs enters the thin-walled left atrium, then passes to the left ventricle to be pumped to the body.",
      },
      {
        text: "Why do ventricles have thicker muscular walls than atria?",
        options: [
          "Because atria pump blood to the whole body",
          "Because ventricles have to pump blood into various organs under high pressure (especially the left ventricle to the whole body)",
          "Because ventricles store platelets",
          "Because atria contain cartilage",
        ],
        correct: "B",
        topic: "Circulation & Excretion",
        explanation:
          "Atria only push blood into adjacent ventricles, whereas ventricles pump blood out of the heart to lungs and body organs under higher pressure.",
      },
      {
        text: "How does water move upwards to the tops of tall trees in xylem during the day?",
        options: [
          "Solely by root pressure",
          "Mainly by transpiration pull — evaporation of water from leaf stomata creates suction that pulls water up from xylem",
          "By active pumping of phloem sieve tubes",
          "By contraction of guard cells",
        ],
        correct: "B",
        topic: "Circulation & Excretion",
        explanation:
          "Transpiration pull during the day is the major driving force for water movement in xylem; root pressure helps mainly at night.",
      },
      {
        text: "Which substances are selectively reabsorbed from the initial filtrate as it flows along the tubular part of a nephron?",
        options: [
          "Urea and uric acid",
          "Glucose, amino acids, salts, and a major amount of water",
          "Red blood cells and platelets",
          "Bile pigments",
        ],
        correct: "B",
        topic: "Circulation & Excretion",
        explanation:
          "Useful substances in the initial filtrate — glucose, amino acids, salts, and excess water — are selectively reabsorbed along the nephron tubule.",
      },
      {
        text: "What is the role of blood platelets in the circulatory system?",
        options: [
          "Transport oxygen to tissues",
          "Clot blood at the site of injury to prevent blood loss and maintain blood pressure",
          "Produce insulin",
          "Filter urine in Bowman's capsule",
        ],
        correct: "B",
        topic: "Circulation & Excretion",
        explanation:
          "Platelets circulate around the body and plug leaks by helping to clot blood at points of injury.",
      },
      {
        text: "Which receptors in the nose and tongue detect smell and taste respectively?",
        options: [
          "Gustatory and olfactory",
          "Olfactory and gustatory",
          "Photoreceptors and mechanoreceptors",
          "Thermoreceptors and photoreceptors",
        ],
        correct: "B",
        topic: "Nervous System & Reflex Arc",
        explanation:
          "Olfactory receptors detect smell; gustatory receptors detect taste.",
      },
      {
        text: "At a synapse, how is a nerve signal transmitted from the axon of one neuron to the dendrite of the next neuron?",
        options: [
          "By direct electrical spark",
          "The electrical impulse triggers release of chemicals that cross the synaptic gap and start a similar electrical impulse in the next dendrite",
          "By movement of red blood cells",
          "By contraction of myelin",
        ],
        correct: "B",
        topic: "Nervous System & Reflex Arc",
        explanation:
          "Neurotransmitter chemicals released at the axon terminal cross the synapse and initiate an electrical impulse in the dendrite of the next neuron.",
      },
      {
        text: "Where are reflex arcs formed in humans for rapid response to sudden harmful stimuli?",
        options: [
          "Cerebrum",
          "Spinal cord",
          "Cerebellum",
          "Thyroid gland",
        ],
        correct: "B",
        topic: "Nervous System & Reflex Arc",
        explanation:
          "Reflex arcs are formed in the spinal cord itself, enabling quick responses without waiting for complex processing in the brain.",
      },
      {
        text: "Which part of the human brain maintains posture and balance and coordinates precision of voluntary actions?",
        options: [
          "Medulla",
          "Cerebellum",
          "Fore-brain",
          "Mid-brain",
        ],
        correct: "B",
        topic: "Nervous System & Reflex Arc",
        explanation:
          "The cerebellum (in the hind-brain) coordinates posture, balance, and precision of voluntary movements.",
      },
      {
        text: "Which involuntary actions are controlled by the medulla in the hind-brain?",
        options: [
          "Solving puzzles and speaking",
          "Blood pressure, salivation, and vomiting",
          "Riding a bicycle",
          "Writing with a pen",
        ],
        correct: "B",
        topic: "Nervous System & Reflex Arc",
        explanation:
          "The medulla controls involuntary functions such as blood pressure, salivation, and vomiting.",
      },
      {
        text: "How does a muscle cell shorten in response to a nervous electrical impulse?",
        options: [
          "By losing water into the blood",
          "Special proteins in the muscle cell change their shape and arrangement",
          "By secreting auxin",
          "By dividing rapidly",
        ],
        correct: "B",
        topic: "Nervous System & Reflex Arc",
        explanation:
          "Muscle cells have special contractile proteins that change shape and arrangement upon receiving an electrical impulse, shortening the cell.",
      },
      {
        text: "How do the leaves of Mimosa pudica fold immediately upon touch without any muscles?",
        options: [
          "By rapid cell division",
          "By electrical-chemical signals causing cells to change shape by altering the amount of water in them",
          "By phototropism",
          "By secreting adrenaline",
        ],
        correct: "B",
        topic: "Plant Tropisms & Animal Hormones",
        explanation:
          "Plant cells change shape by changing their water content (swelling or shrinking) in response to electrical-chemical signals.",
      },
      {
        text: "Why does a plant shoot bend towards light when illuminated from one side?",
        options: [
          "Auxin moves to the shady side and stimulates cells there to grow longer",
          "Auxin moves to the lighted side and shrinks cells",
          "Abscisic acid elongates cells on the shady side",
          "Cytokinin destroys the shoot tip",
        ],
        correct: "A",
        topic: "Plant Tropisms & Animal Hormones",
        explanation:
          "Auxin diffuses towards the shady side of the shoot, stimulating cell elongation on that side and bending the stem towards light.",
      },
      {
        text: "Which plant hormone inhibits growth and causes wilting of leaves?",
        options: [
          "Auxin",
          "Gibberellin",
          "Cytokinin",
          "Abscisic acid",
        ],
        correct: "D",
        topic: "Plant Tropisms & Animal Hormones",
        explanation:
          "Abscisic acid is a growth-inhibiting hormone whose effects include wilting of leaves.",
      },
      {
        text: "Which plant hormone promotes rapid cell division, especially in fruits and seeds?",
        options: [
          "Cytokinin",
          "Abscisic acid",
          "Adrenaline",
          "Thyroxin",
        ],
        correct: "A",
        topic: "Plant Tropisms & Animal Hormones",
        explanation:
          "Cytokinins promote cell division and are abundant in fruits and seeds.",
      },
      {
        text: "Which physiological response is triggered by adrenaline during stress or emergency?",
        options: [
          "Heart rate decreases and digestion speeds up",
          "Heart rate and breathing rate increase, and blood is diverted from digestive system/skin to skeletal muscles",
          "Blood sugar drops to zero",
          "Thyroid stops using iodine",
        ],
        correct: "B",
        topic: "Plant Tropisms & Animal Hormones",
        explanation:
          "Adrenaline increases oxygen supply to skeletal muscles by raising heart and breathing rates and constricting arteries to skin and gut.",
      },
      {
        text: "Why is iodine deficiency associated with goitre?",
        options: [
          "Iodine is needed by the pancreas to make insulin",
          "Iodine is required by the thyroid gland to make thyroxin hormone",
          "Iodine is needed by the pituitary to make growth hormone",
          "Iodine forms myelin sheaths",
        ],
        correct: "B",
        topic: "Plant Tropisms & Animal Hormones",
        explanation:
          "Thyroxin synthesis requires iodine; deficiency causes enlargement of the thyroid gland (goitre).",
      },
      {
        text: "Deficiency of growth hormone in childhood causes _____, whereas deficiency of insulin causes _____.",
        options: [
          "Goitre; Dwarfism",
          "Dwarfism; Diabetes",
          "Diabetes; Goitre",
          "Gigantism; Dwarfism",
        ],
        correct: "B",
        topic: "Plant Tropisms & Animal Hormones",
        explanation:
          "Pituitary growth hormone deficiency causes dwarfism; pancreatic insulin deficiency causes diabetes.",
      },
      {
        text: "Which structure protects the spinal cord and which protects the brain?",
        options: [
          "Cranium protects spinal cord; vertebral column protects brain",
          "Vertebral column protects spinal cord; cranium (bony box) + fluid protects brain",
          "Rib cage protects both",
          "Pelvic girdle protects both",
        ],
        correct: "B",
        topic: "Nervous System & Reflex Arc",
        explanation:
          "The brain is protected by the cranium and shock-absorbing fluid, while the spinal cord is protected by the vertebral column.",
      },
      {
        text: "How does a feedback mechanism regulate insulin secretion?",
        options: [
          "High blood sugar stimulates pancreatic cells to secrete more insulin; as blood sugar falls, insulin secretion decreases",
          "Insulin is released at a constant rate 24 hours a day",
          "Low blood sugar triggers maximum insulin release",
          "The medulla secretes insulin directly",
        ],
        correct: "A",
        topic: "Plant Tropisms & Animal Hormones",
        explanation:
          "Feedback regulation ensures hormones are secreted in precise amounts: rising glucose increases insulin, and falling glucose reduces it.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-bio-ch7-8-mega",
      slug: "class-10-science-biology-mega-mock-ch7-ch8",
      title: "Class 10 Biology Mega Mock: Reproduction & Heredity",
      difficulty: "Advanced",
      durationMinutes: 40,
      description:
        "30-question multi-chapter mock test integrating Chapter 7 (How do Organisms Reproduce?) and Chapter 8 (Heredity: Mendel's Laws, Gene Expression, Sex Determination).",
      topics: [
        "DNA Copying & Asexual Reproduction",
        "Sexual Reproduction in Plants",
        "Human Reproduction & Contraception",
        "Mendel's Crosses & Inheritance",
        "Sex Determination & Gene Expression",
      ],
      tags: ["Class 10", "Science", "Biology", "Mega Mock", "Chapter 7", "Chapter 8"],
    },
    [
      {
        text: "Why is DNA copying accompanied by the creation of an additional cellular apparatus during cell division?",
        options: [
          "So the parent cell dies immediately",
          "Because each daughter cell needs both a DNA copy and functional organelles/cytoplasmic machinery to survive independently",
          "Because DNA alone performs photosynthesis",
          "To prevent meiosis from occurring",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Reproduction",
        explanation:
          "DNA copy alone cannot maintain life processes; the cell must duplicate its cellular apparatus before separating into two daughter cells.",
      },
      {
        text: "Which organism undergoes binary fission in a definite orientation due to a whip-like structure at one end?",
        options: [
          "Amoeba",
          "Leishmania",
          "Spirogyra",
          "Yeast",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Reproduction",
        explanation:
          "Leishmania has a whip-like flagellum and divides in a definite orientation, unlike Amoeba which can split in any plane.",
      },
      {
        text: "Which mode of asexual reproduction is shown by Plasmodium and Spirogyra respectively?",
        options: [
          "Budding and Spore formation",
          "Multiple fission and Fragmentation",
          "Fragmentation and Multiple fission",
          "Regeneration and Binary fission",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Reproduction",
        explanation:
          "Plasmodium divides into many daughter cells simultaneously by multiple fission; Spirogyra breaks into fragments upon maturation (fragmentation).",
      },
      {
        text: "In Bryophyllum, vegetative propagation occurs through:",
        options: [
          "Underground tubers",
          "Adventitious buds in the notches along leaf margins",
          "Sporangia on hyphae",
          "Root nodules",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Reproduction",
        explanation:
          "Bryophyllum forms buds in leaf margin notches that fall on moist soil and grow into new plants.",
      },
      {
        text: "In Rhizopus (bread mould), which structures are reproductive and contain spores protected by thick walls?",
        options: [
          "Hyphae",
          "Sporangia",
          "Cotyledons",
          "Callus",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Reproduction",
        explanation:
          "Hyphae are non-reproductive thread-like structures, while tiny blob-on-a-stick sporangia contain protective spores.",
      },
      {
        text: "In tissue culture, cells from a plant growing tip first form an undifferentiated mass called _____ before hormone treatment.",
        options: [
          "Zygote",
          "Callus",
          "Embryo",
          "Plumule",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Reproduction",
        explanation:
          "Tissue placed in an artificial nutrient medium divides rapidly to form a callus, which is then transferred to hormone-containing medium.",
      },
      {
        text: "Which of the following is a unisexual flower?",
        options: [
          "Mustard",
          "Hibiscus",
          "Papaya",
          "Pea",
        ],
        correct: "C",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "Papaya and watermelon have unisexual flowers (either stamens or pistil); Hibiscus and mustard are bisexual.",
      },
      {
        text: "How does the male germ-cell inside a pollen grain reach the female germ-cell inside the ovule?",
        options: [
          "By swimming through xylem sap",
          "Through a pollen tube that grows out of the pollen grain and travels down the style to the ovary",
          "By wind blowing inside the ovary",
          "By fragmentation of the stigma",
        ],
        correct: "B",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "After pollination, a pollen tube grows through the style to reach the ovule in the ovary.",
      },
      {
        text: "After fertilisation in a flowering plant, the ovule develops into a _____ and the ovary ripens into a _____.",
        options: [
          "Fruit; Seed",
          "Seed; Fruit",
          "Plumule; Radicle",
          "Stigma; Style",
        ],
        correct: "B",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "The fertilised ovule develops a tough coat and becomes a seed, while the ovary grows and ripens into a fruit.",
      },
      {
        text: "In a germinating seed, the future shoot develops from the _____ and the future root develops from the _____.",
        options: [
          "Radicle; Plumule",
          "Plumule; Radicle",
          "Cotyledon; Testa",
          "Ovary; Style",
        ],
        correct: "B",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "Plumule gives rise to the future shoot and radicle gives rise to the future root.",
      },
      {
        text: "Why are human testes located in the scrotum outside the abdominal cavity?",
        options: [
          "To stay closer to the urinary bladder",
          "Because sperm formation requires a lower temperature than normal body temperature",
          "To receive more sunlight",
          "Because testosterone is destroyed at 37 degrees C",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Sperm formation requires a temperature slightly lower than internal body temperature.",
      },
      {
        text: "Which glands add secretions to the vas deferens to nourish sperms and ease their transport?",
        options: [
          "Thyroid and pituitary",
          "Prostate gland and seminal vesicles",
          "Adrenal and pancreas",
          "Ovaries and placenta",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Prostate gland and seminal vesicles add fluid for transport and nutrition of sperms.",
      },
      {
        text: "Where does fertilisation normally occur in the human female reproductive system?",
        options: [
          "Uterus",
          "Oviduct (fallopian tube)",
          "Vagina",
          "Cervix",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Fertilisation of the egg by sperm occurs in the oviduct (fallopian tube).",
      },
      {
        text: "Which structure facilitates exchange of glucose, oxygen, and metabolic wastes between the mother's blood and the developing embryo?",
        options: [
          "Oviduct",
          "Placenta",
          "Cervix",
          "Vas deferens",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "The placenta (with villi on the embryo's side and blood spaces on the mother's side) provides a large surface area for nutrient, oxygen, and waste exchange.",
      },
      {
        text: "Which contraceptive method prevents both pregnancy and transmission of STDs like HIV-AIDS?",
        options: [
          "Oral pills",
          "Copper-T",
          "Condom (mechanical barrier)",
          "Tubectomy",
        ],
        correct: "C",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Condoms act as a mechanical barrier preventing sperm entry as well as reducing STD transmission.",
      },
      {
        text: "Which pair of STDs is bacterial in origin?",
        options: [
          "Warts and HIV-AIDS",
          "Gonorrhoea and Syphilis",
          "HIV-AIDS and Gonorrhoea",
          "Syphilis and Warts",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Gonorrhoea and syphilis are bacterial STDs; warts and HIV-AIDS are viral.",
      },
      {
        text: "In an asexually reproducing population, trait P is present in 10% of individuals and trait Q in 60%. Which trait arose earlier?",
        options: [
          "Trait P",
          "Trait Q",
          "Both at the same time",
          "Neither is inherited",
        ],
        correct: "B",
        topic: "Mendel's Crosses & Inheritance",
        explanation:
          "A trait present in a higher percentage (60%) of an asexually reproducing population has been replicating for more generations and thus arose earlier.",
      },
      {
        text: "Why did Mendel obtain all tall plants (Tt) in the F1 generation when crossing pure tall (TT) and pure short (tt) pea plants?",
        options: [
          "Shortness gene was destroyed",
          "Tallness (T) is a dominant trait, so a single copy of 'T' is enough to make the plant tall",
          "Pea plants have no recessive traits",
          "Cross-pollination always produces tall plants",
        ],
        correct: "B",
        topic: "Mendel's Crosses & Inheritance",
        explanation:
          "A single copy of the dominant allele 'T' is sufficient to express tallness, masking the recessive 't' allele in F1.",
      },
      {
        text: "What are the phenotypic and genotypic ratios in the F2 generation of Mendel's monohybrid cross (Tt × Tt)?",
        options: [
          "Phenotypic 1:2:1; Genotypic 3:1",
          "Phenotypic 3:1; Genotypic 1:2:1",
          "Phenotypic 9:3:3:1; Genotypic 3:1",
          "Both 1:1",
        ],
        correct: "B",
        topic: "Mendel's Crosses & Inheritance",
        explanation:
          "F2 monohybrid cross gives 3 Tall : 1 Short phenotypically and 1 TT : 2 Tt : 1 tt genotypically.",
      },
      {
        text: "In Mendel's dihybrid cross (RRYY × rryy), what phenotypic ratio is obtained in the F2 generation?",
        options: [
          "3 : 1",
          "1 : 2 : 1",
          "9 : 3 : 3 : 1",
          "9 : 7",
        ],
        correct: "C",
        topic: "Mendel's Crosses & Inheritance",
        explanation:
          "Self-pollination of F1 (RrYy) produces F2 phenotypes in the ratio 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green.",
      },
      {
        text: "What did the appearance of round green and wrinkled yellow seeds in the F2 generation of Mendel's dihybrid cross prove?",
        options: [
          "Seed shape and seed colour are inherited together permanently",
          "Traits are inherited independently of one another",
          "Recessive traits never appear in F2",
          "Only tall plants produce yellow seeds",
        ],
        correct: "B",
        topic: "Mendel's Crosses & Inheritance",
        explanation:
          "New recombinant phenotypes in F2 prove that different trait pairs are inherited independently.",
      },
      {
        text: "If 1600 F2 seeds are produced in Mendel's dihybrid cross (RRYY × rryy), how many are expected to be round and green?",
        options: [
          "900",
          "300",
          "100",
          "400",
        ],
        correct: "B",
        topic: "Mendel's Crosses & Inheritance",
        explanation:
          "Round green represents 3/16 of F2: 3/16 × 1600 = 300 seeds.",
      },
      {
        text: "How does a gene (section of DNA) influence a trait like plant tallness?",
        options: [
          "By directly stretching the cell wall",
          "By coding for a protein/enzyme that controls production of a growth hormone",
          "By absorbing nitrogen directly from air",
          "By replacing chlorophyll",
        ],
        correct: "B",
        topic: "Sex Determination & Gene Expression",
        explanation:
          "A gene encodes a protein/enzyme; an efficient enzyme produces sufficient growth hormone for tallness, while an altered less-efficient enzyme results in shortness.",
      },
      {
        text: "Why does meiosis reduce chromosome number to half in germ-cells (gametes)?",
        options: [
          "To double the DNA in every generation",
          "So that when male and female gametes fuse, the normal paired chromosome count and DNA stability of the species are restored",
          "To prevent variation",
          "To eliminate maternal chromosomes",
        ],
        correct: "B",
        topic: "Sex Determination & Gene Expression",
        explanation:
          "Halving chromosome number in gametes ensures that fertilisation restores the species' characteristic diploid chromosome number.",
      },
      {
        text: "In humans, how many pairs of chromosomes are autosomes and what is the 23rd pair?",
        options: [
          "23 pairs autosomes; 0 sex chromosomes",
          "22 pairs autosomes; 1 pair sex chromosomes (XX in females, XY in males)",
          "21 pairs autosomes; 2 pairs sex chromosomes",
          "11 pairs autosomes; 12 pairs sex chromosomes",
        ],
        correct: "B",
        topic: "Sex Determination & Gene Expression",
        explanation:
          "Humans have 22 pairs of matched autosomes and 1 pair of sex chromosomes (XX in women, XY in men).",
      },
      {
        text: "In which animal does the incubation temperature of fertilised eggs determine the sex of the offspring?",
        options: [
          "Humans",
          "Certain reptiles (e.g., turtles)",
          "Garden pea",
          "Hydra",
        ],
        correct: "B",
        topic: "Sex Determination & Gene Expression",
        explanation:
          "In some reptiles, environmental incubation temperature of fertilised eggs determines whether offspring become male or female.",
      },
      {
        text: "Why is the father responsible for the genetic sex of a human child?",
        options: [
          "Because mothers produce X and Y eggs",
          "Because all human eggs carry X, whereas sperms carry either X (50%) or Y (50%)",
          "Because Y chromosome comes from the placenta",
          "Because mothers have no sex chromosomes",
        ],
        correct: "B",
        topic: "Sex Determination & Gene Expression",
        explanation:
          "Every egg has X; if fertilised by an X sperm the child is XX (girl), and if by a Y sperm the child is XY (boy).",
      },
      {
        text: "Which statement explains why acquired traits (like a scar or muscle building) are NOT inherited?",
        options: [
          "They occur in non-reproductive somatic tissues and do not alter the DNA of germ-cells",
          "They are always dominant",
          "Germ-cells have no DNA",
          "They are destroyed by menstruation",
        ],
        correct: "A",
        topic: "Mendel's Crosses & Inheritance",
        explanation:
          "Only variations affecting the DNA of germ-cells can be transmitted to offspring.",
      },
      {
        text: "Which of the following is an example of two contrasting inherited traits studied in NCERT Class 10?",
        options: [
          "Free and attached earlobes",
          "Reading speed and handwriting",
          "Swimming ability and cycling",
          "Scars on hands and knees",
        ],
        correct: "A",
        topic: "Mendel's Crosses & Inheritance",
        explanation:
          "Free and attached earlobes are classic inherited variants in human populations.",
      },
      {
        text: "In surgical contraception, blocking the _____ in males (vasectomy) or _____ in females (tubectomy) prevents gamete transport.",
        options: [
          "Urethra; Vagina",
          "Vas deferens; Fallopian tube (oviduct)",
          "Ureter; Uterus",
          "Testis; Ovary",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Vasectomy blocks the vas deferens; tubectomy blocks the fallopian tube (oviduct).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-bio-grand",
      slug: "class-10-science-complete-biology-grand-mock",
      title: "Complete Class 10 Science (Biology) Grand Mock (All 4 Chapters)",
      difficulty: "Advanced",
      durationMinutes: 60,
      isFeatured: true,
      negativeMarkingNote: "+4 for correct answer, -1 for incorrect answer",
      description:
        "Full-length 40-question Biology Grand Mock covering all 4 NCERT Class 10 Science Biology chapters (Ch 5 Life Processes, Ch 6 Control & Coordination, Ch 7 Reproduction, Ch 8 Heredity — 10 questions per chapter) with +4/-1 board/competitive marking.",
      topics: [
        "Ch 5: Life Processes",
        "Ch 6: Control & Coordination",
        "Ch 7: How do Organisms Reproduce?",
        "Ch 8: Heredity",
      ],
      tags: ["Class 10", "Science", "Biology", "Grand Mock", "Full Syllabus", "Board Exam"],
    },
    [
      // --- 10 Questions from Ch 5: Life Processes ---
      {
        text: "Which equation correctly summarises photosynthesis in green plants?",
        options: [
          "6CO2 + 6H2O -> C6H12O6 + 6O2 (in presence of chlorophyll and sunlight)",
          "6CO2 + 12H2O -> C6H12O6 + 6O2 + 6H2O (in presence of chlorophyll and sunlight)",
          "C6H12O6 + 6O2 -> 6CO2 + 6H2O + Energy",
          "6CO2 + 6O2 -> C6H12O6 + 6H2O",
        ],
        correct: "B",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "NCERT equation: 6CO2 + 12H2O --(Chlorophyll, Sunlight)--> C6H12O6 + 6O2 + 6H2O.",
      },
      {
        text: "What causes the stomatal pore to open in plant leaves?",
        options: [
          "Water flows out of guard cells, making them shrink",
          "Water flows into guard cells, causing them to swell and curve outward",
          "Auxin evaporates from the epidermis",
          "Phloem pumps starch into the pore",
        ],
        correct: "B",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "Guard cells swell when water flows into them, causing the stomatal pore to open; they shrink and close the pore when water leaves.",
      },
      {
        text: "Which digestive secretion emulsifies fats and makes the acidic stomach food alkaline for pancreatic enzymes?",
        options: [
          "Gastric juice",
          "Saliva",
          "Bile juice from the liver",
          "Intestinal mucus",
        ],
        correct: "C",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "Bile juice from the liver makes food alkaline for pancreatic enzymes and bile salts break large fat globules into smaller globules (emulsification).",
      },
      {
        text: "What is the role of villi in the inner lining of the small intestine?",
        options: [
          "To secrete hydrochloric acid",
          "To increase the surface area for absorption of digested food into blood vessels",
          "To churn food mechanically",
          "To store undigested faeces",
        ],
        correct: "B",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "Numerous finger-like projections called villi richly supplied with blood vessels increase the surface area for absorption.",
      },
      {
        text: "In yeast during anaerobic respiration (fermentation), pyruvate is converted into:",
        options: [
          "Lactic acid and water",
          "Ethanol, carbon dioxide, and energy",
          "Glucose and oxygen",
          "Urea and ammonia",
        ],
        correct: "B",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "In yeast, anaerobic breakdown converts 3-carbon pyruvate into ethanol (2-carbon), CO2, and energy.",
      },
      {
        text: "Which blood vessel carries oxygenated blood from the lungs to the left atrium of the human heart?",
        options: [
          "Pulmonary artery",
          "Pulmonary vein",
          "Aorta",
          "Vena cava",
        ],
        correct: "B",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "Pulmonary veins bring oxygen-rich blood from the lungs to the left atrium.",
      },
      {
        text: "Why do veins have valves while arteries generally do not?",
        options: [
          "Because blood in veins flows under lower pressure and valves ensure blood flows in one direction only",
          "Because veins carry oxygenated blood at extreme pressure",
          "Because arteries have no lumen",
          "Because veins pump blood directly from the ventricles",
        ],
        correct: "A",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "Blood in veins is no longer under high pressure, so veins have valves to prevent backflow.",
      },
      {
        text: "What is the direction of transport in xylem versus phloem?",
        options: [
          "Xylem: bidirectional; Phloem: upward only",
          "Xylem: mainly upward (water/minerals); Phloem: both upward and downward (food/sucrose using ATP)",
          "Both are downward only",
          "Both transport only oxygen",
        ],
        correct: "B",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "Xylem moves water and minerals upwards from roots, while phloem translocates photosynthetic products both upwards and downwards using ATP.",
      },
      {
        text: "What is the basic filtration unit in the human kidneys?",
        options: [
          "Neuron",
          "Nephron",
          "Alveolus",
          "Villus",
        ],
        correct: "B",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "Each kidney contains large numbers of filtration units called nephrons packed close together.",
      },
      {
        text: "How do plants get rid of excess water and some solid waste products?",
        options: [
          "Excess water by transpiration; solid wastes stored in cellular vacuoles, old xylem (resins/gums), or falling leaves",
          "By nephrons in roots",
          "By urea excretion through stomata",
          "By pumping blood through phloem",
        ],
        correct: "A",
        topic: "Ch 5: Life Processes",
        negativeMarks: 1,
        explanation:
          "Plants remove excess water via transpiration and store wastes in vacuoles, dead cells/falling leaves, or as resins and gums in old xylem.",
      },

      // --- 10 Questions from Ch 6: Control & Coordination ---
      {
        text: "What is the correct pathway of an electrical impulse in a neuron?",
        options: [
          "Axon -> Cell body -> Dendrite",
          "Dendrite -> Cell body -> Axon -> Nerve ending",
          "Cell body -> Axon -> Dendrite",
          "Synapse -> Axon -> Dendrite",
        ],
        correct: "B",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "Information is acquired at the dendritic tip, travels to the cell body, and then along the axon to its end.",
      },
      {
        text: "What happens at the synapse between two neurons?",
        options: [
          "Electrical impulse jumps directly across air",
          "Chemicals are released from the axon end, cross the gap, and start a similar electrical impulse in the next dendrite",
          "Hormones are filtered by kidneys",
          "Muscle proteins contract",
        ],
        correct: "B",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "Chemical neurotransmitters convert the electrical signal across the synaptic cleft into a new electrical impulse in the next neuron.",
      },
      {
        text: "Which part of the brain is the main thinking centre and has separate sensory and association areas?",
        options: [
          "Fore-brain",
          "Mid-brain",
          "Cerebellum",
          "Medulla",
        ],
        correct: "A",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "The fore-brain is the main thinking part of the brain with specialised regions for hearing, smell, sight, association, and hunger.",
      },
      {
        text: "Which part of the hind-brain regulates blood pressure, salivation, and vomiting?",
        options: [
          "Cerebellum",
          "Medulla",
          "Fore-brain",
          "Spinal cord",
        ],
        correct: "B",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "Involuntary actions including blood pressure, salivation, and vomiting are controlled by the medulla in the hind-brain.",
      },
      {
        text: "Which brain region coordinates precision of voluntary movements, posture, and balance?",
        options: [
          "Medulla",
          "Cerebellum",
          "Hypothalamus",
          "Olfactory lobe",
        ],
        correct: "B",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "The cerebellum controls posture, balance, and precision of voluntary actions.",
      },
      {
        text: "How does a tendril wrap around a support when it touches it?",
        options: [
          "The side touching the support grows faster",
          "The part of the tendril away from the object grows more rapidly than the part in contact",
          "Water drains out of the entire tendril",
          "Abscisic acid kills the tip",
        ],
        correct: "B",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "Auxin promotes faster growth on the side away from the support, causing the tendril to circle around it.",
      },
      {
        text: "Growth of a pollen tube towards ovules is an example of:",
        options: [
          "Phototropism",
          "Geotropism",
          "Chemotropism",
          "Hydrotropism",
        ],
        correct: "C",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "Pollen tube growth towards ovules in response to chemical cues is chemotropism.",
      },
      {
        text: "Which plant hormone inhibits growth and causes wilting of leaves?",
        options: [
          "Auxin",
          "Gibberellin",
          "Cytokinin",
          "Abscisic acid",
        ],
        correct: "D",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "Abscisic acid inhibits plant growth and promotes leaf wilting.",
      },
      {
        text: "Which gland secretes adrenaline, and what is its effect on blood flow during emergencies?",
        options: [
          "Thyroid; increases blood to skin",
          "Adrenal gland; reduces blood to digestive system/skin and diverts more blood to skeletal muscles",
          "Pancreas; lowers blood sugar",
          "Pituitary; slows heartbeat",
        ],
        correct: "B",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "Adrenaline from adrenal glands diverts blood from the digestive system and skin to skeletal muscles while increasing heart and breathing rates.",
      },
      {
        text: "Iodine is essential for the synthesis of _____ by the _____ gland.",
        options: [
          "Insulin; Pancreas",
          "Thyroxin; Thyroid",
          "Growth hormone; Pituitary",
          "Testosterone; Testes",
        ],
        correct: "B",
        topic: "Ch 6: Control & Coordination",
        negativeMarks: 1,
        explanation:
          "The thyroid gland requires iodine to make thyroxin; iodine deficiency leads to goitre.",
      },

      // --- 10 Questions from Ch 7: How do Organisms Reproduce? ---
      {
        text: "Why is variation important for the survival of a species?",
        options: [
          "It prevents DNA copying",
          "It enables some individuals to survive drastic environmental/niche changes (e.g., heat-resistant bacteria)",
          "It makes all organisms identical clones",
          "It stops sexual reproduction",
        ],
        correct: "B",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "Variations allow some members of a species to survive unexpected changes in their ecological niche.",
      },
      {
        text: "Which organism reproduces by multiple fission?",
        options: [
          "Amoeba",
          "Plasmodium",
          "Spirogyra",
          "Hydra",
        ],
        correct: "B",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "Plasmodium (malarial parasite) divides into many daughter cells simultaneously by multiple fission.",
      },
      {
        text: "Buds formed along the leaf margins of Bryophyllum represent which mode of reproduction?",
        options: [
          "Spore formation",
          "Vegetative propagation",
          "Fragmentation",
          "Sexual reproduction",
        ],
        correct: "B",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "Bryophyllum propagates vegetatively via buds produced in notches along the leaf margin.",
      },
      {
        text: "Which pair of plants bears unisexual flowers?",
        options: [
          "Hibiscus and Mustard",
          "Papaya and Watermelon",
          "Mustard and Pea",
          "Hibiscus and Rose",
        ],
        correct: "B",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "Papaya and watermelon have unisexual flowers (either stamens or pistil, not both).",
      },
      {
        text: "In a seed, which parts give rise to the future shoot and future root respectively?",
        options: [
          "Radicle and Plumule",
          "Plumule and Radicle",
          "Cotyledon and Ovary",
          "Stigma and Style",
        ],
        correct: "B",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "Plumule develops into the future shoot, and radicle develops into the future root.",
      },
      {
        text: "Why are testes located in the scrotum outside the abdominal cavity?",
        options: [
          "To stay near the heart",
          "Sperm formation requires a lower temperature than normal body temperature",
          "To avoid blood circulation",
          "To produce insulin",
        ],
        correct: "B",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "Spermatogenesis requires a temperature slightly lower than internal body temperature.",
      },
      {
        text: "In human females, where does fertilisation take place and where does the embryo implant?",
        options: [
          "Fertilisation in ovary; implantation in vagina",
          "Fertilisation in oviduct (fallopian tube); implantation in uterus lining",
          "Fertilisation in uterus; implantation in oviduct",
          "Fertilisation in cervix; implantation in ovary",
        ],
        correct: "B",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "Fertilisation occurs in the oviduct, and the resulting embryo implants in the thickened uterine lining.",
      },
      {
        text: "What is the function of the placenta during pregnancy?",
        options: [
          "It produces sperms",
          "It exchanges glucose, oxygen, and waste between mother's blood and embryo across villi and maternal blood spaces",
          "It triggers menstruation every month",
          "It secretes thyroxin",
        ],
        correct: "B",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "The placenta nourishes the embryo with glucose and oxygen from the mother's blood and removes metabolic wastes.",
      },
      {
        text: "Which STD is caused by a virus?",
        options: [
          "Gonorrhoea",
          "Syphilis",
          "HIV-AIDS",
          "Cholera",
        ],
        correct: "C",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "HIV-AIDS and warts are viral STDs, whereas gonorrhoea and syphilis are bacterial.",
      },
      {
        text: "Which contraceptive method acts as a mechanical barrier that also helps prevent STDs?",
        options: [
          "Oral pills",
          "Copper-T",
          "Condom",
          "Tubectomy",
        ],
        correct: "C",
        topic: "Ch 7: How do Organisms Reproduce?",
        negativeMarks: 1,
        explanation:
          "Condoms physically block sperm entry and help prevent transmission of sexually transmitted infections.",
      },

      // --- 10 Questions from Ch 8: Heredity ---
      {
        text: "In an asexually reproducing population, trait A is present in 10% and trait B in 60% of individuals. Which trait likely arose earlier?",
        options: [
          "Trait A",
          "Trait B",
          "Both arose together",
          "Neither",
        ],
        correct: "B",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "Trait B has spread to 60% of the population over more generations, indicating it arose earlier.",
      },
      {
        text: "In Mendel's monohybrid cross (TT × tt), what is the F1 phenotype and F2 phenotypic ratio?",
        options: [
          "F1: all medium; F2: 1:2:1",
          "F1: all tall; F2: 3 tall : 1 short",
          "F1: half tall, half short; F2: 3:1",
          "F1: all short; F2: 9:3:3:1",
        ],
        correct: "B",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "All F1 plants are tall (Tt), and F2 plants show a 3 tall : 1 short phenotypic ratio.",
      },
      {
        text: "What is the F2 genotypic ratio of Mendel's monohybrid cross (Tt × Tt)?",
        options: [
          "3 : 1",
          "1 TT : 2 Tt : 1 tt",
          "9 : 3 : 3 : 1",
          "1 : 1",
        ],
        correct: "B",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "The F2 genotypes appear in the ratio 1 TT : 2 Tt : 1 tt.",
      },
      {
        text: "In Mendel's dihybrid cross (RRYY × rryy), what phenotypic ratio is obtained in F2?",
        options: [
          "3 : 1",
          "1 : 2 : 1",
          "9 : 3 : 3 : 1",
          "2 : 1",
        ],
        correct: "C",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "Dihybrid F2 phenotypic ratio is 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green.",
      },
      {
        text: "What does the appearance of round green and wrinkled yellow seeds in F2 of a dihybrid cross demonstrate?",
        options: [
          "Independent inheritance of two different traits",
          "Blending of traits",
          "Environmental sex determination",
          "Asexual reproduction",
        ],
        correct: "A",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "Recombinant phenotypes in F2 prove that different trait pairs are inherited independently.",
      },
      {
        text: "How does a gene control a physical trait such as tallness in pea plants?",
        options: [
          "By directly stretching roots",
          "By coding for a protein/enzyme that controls production of a plant growth hormone",
          "By changing soil pH",
          "By eliminating chromosomes",
        ],
        correct: "B",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "Genes encode enzymes/proteins; an efficient enzyme produces more growth hormone, making the plant tall.",
      },
      {
        text: "Why does each human gamete contain 23 chromosomes instead of 46?",
        options: [
          "Because meiosis halves the chromosome pairs so fertilisation restores 46 chromosomes (23 pairs)",
          "Because half the DNA is digested",
          "Because gametes lack nuclei",
          "Because only autosomes are inherited",
        ],
        correct: "A",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "Germ-cells take one chromosome from each pair during meiosis, restoring the 23 pairs upon fertilisation.",
      },
      {
        text: "In humans, what are the sex chromosomes in females and males respectively?",
        options: [
          "XY in females; XX in males",
          "XX in females; XY in males",
          "YY in females; XX in males",
          "XO in females; XY in males",
        ],
        correct: "B",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "Human females have a matched pair XX, while males have a mismatched pair XY.",
      },
      {
        text: "Who determines the genetic sex of a human child and with what probability for a boy vs girl?",
        options: [
          "Mother; 75% boy, 25% girl",
          "Father (via X or Y sperm); 50% boy, 50% girl",
          "Mother; 50% boy, 50% girl",
          "Incubation temperature; 50% boy, 50% girl",
        ],
        correct: "B",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "All eggs carry X, while half of the father's sperms carry X and half carry Y, giving a 50:50 chance.",
      },
      {
        text: "In which organism does environmental temperature of fertilised eggs determine sex?",
        options: [
          "Humans",
          "Certain reptiles (like turtles)",
          "Garden pea",
          "Yeast",
        ],
        correct: "B",
        topic: "Ch 8: Heredity",
        negativeMarks: 1,
        explanation:
          "In some reptiles, the temperature at which fertilised eggs are kept determines whether offspring develop as male or female.",
      },
    ]
  ),
];
