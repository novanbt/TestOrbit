import { buildSeedEntry, type SeedTestEntry } from "./types";

export const SCI10_CH6_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "sci10-b6-t1",
      slug: "class-10-science-ch6-neurons-receptors-reflex-action",
      title: "Control & Coordination: Neurons, Receptors & Reflex Action",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering sensory receptors (gustatory, olfactory), neuron structure, synapse transmission, and reflex arc pathways in NCERT Class 10 Science Chapter 6.",
      topics: [
        "Sensory Receptors",
        "Neuron Structure & Impulse",
        "Synapse & Neuromuscular Junction",
        "Reflex Action & Reflex Arc",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 6", "Control and Coordination", "Reflex Arc"],
    },
    [
      {
        text: "Which specialised receptors detect taste and smell respectively in the human body?",
        options: [
          "Olfactory receptors and gustatory receptors",
          "Gustatory receptors and olfactory receptors",
          "Photoreceptors and phonoreceptors",
          "Thermoreceptors and gustatory receptors",
        ],
        correct: "B",
        topic: "Sensory Receptors",
        explanation:
          "Gustatory receptors (on the tongue) detect taste, whereas olfactory receptors (in the nose) detect smell.",
      },
      {
        text: "In a neuron, where is the information from the environment first acquired?",
        options: [
          "At the axon terminal",
          "At the myelin sheath",
          "At the dendritic tip",
          "Inside the nucleus of the cell body",
        ],
        correct: "C",
        topic: "Neuron Structure & Impulse",
        explanation:
          "Information from receptors is acquired at the end of the dendritic tip of a nerve cell, setting off a chemical reaction that creates an electrical impulse.",
      },
      {
        text: "What is the correct sequence of travel of an electrical impulse within a single neuron?",
        options: [
          "Axon -> Cell body -> Dendrite -> Nerve ending",
          "Dendrite -> Cell body -> Axon -> Nerve ending",
          "Cell body -> Dendrite -> Axon -> Nerve ending",
          "Nerve ending -> Axon -> Cell body -> Dendrite",
        ],
        correct: "B",
        topic: "Neuron Structure & Impulse",
        explanation:
          "The impulse travels from the dendrite to the cell body, and then along the axon to its end (nerve ending).",
      },
      {
        text: "How does a nerve impulse cross the microscopic gap (synapse) between two adjacent neurons?",
        options: [
          "Direct flow of electrons across the air gap",
          "Release of chemical signals (neurotransmitters) at the axon end that start a similar electrical impulse in the next dendrite",
          "Mechanical vibration of the cell membranes",
          "Diffusion of oxygen molecules across the synapse",
        ],
        correct: "B",
        topic: "Synapse & Neuromuscular Junction",
        explanation:
          "At the end of the axon, the electrical impulse triggers the release of chemicals that cross the synapse and initiate a similar electrical impulse in the dendrite of the next neuron.",
      },
      {
        text: "What is a neuromuscular junction?",
        options: [
          "The point where two sensory neurons meet inside the brain",
          "The junction where a motor neuron connects to a muscle fibre to deliver an impulse",
          "The protective bony socket around the spinal cord",
          "The connection between a tendon and a bone",
        ],
        correct: "B",
        topic: "Synapse & Neuromuscular Junction",
        explanation:
          "A neuromuscular junction is a specialised synapse allowing delivery of nerve impulses from neurons to other cells, such as muscle cells or glands.",
      },
      {
        text: "Why does food taste different or bland when we have a blocked nose?",
        options: [
          "Gustatory receptors are destroyed by mucus",
          "Olfactory receptors are blocked, reducing the smell component of flavour",
          "Salivary amylase stops working during a cold",
          "The spinal cord blocks taste signals",
        ],
        correct: "B",
        topic: "Sensory Receptors",
        explanation:
          "Our perception of flavour combines taste (gustatory receptors) and smell (olfactory receptors); a blocked nose prevents volatile aromas from reaching olfactory receptors.",
      },
      {
        text: "Why are reflex arcs primarily formed in the spinal cord rather than waiting for the thinking part of the brain?",
        options: [
          "The brain has no sensory neurons connected to it",
          "Thinking involves complex neural networks and takes more time, whereas spinal cord reflex arcs enable rapid, protective responses",
          "The spinal cord produces hormones faster than the brain",
          "Only voluntary actions are controlled by the spinal cord",
        ],
        correct: "B",
        topic: "Reflex Action & Reflex Arc",
        explanation:
          "Thinking is a complex activity involving many neurons and takes time; reflex arcs evolved in the spinal cord for quick responses to urgent stimuli (like touching a hot object), though the information also reaches the brain.",
      },
      {
        text: "Which type of neuron carries signals from sensory receptors (such as skin heat receptors) to the spinal cord?",
        options: [
          "Motor neuron",
          "Sensory neuron",
          "Relay (inter) neuron",
          "Efferent fibre",
        ],
        correct: "B",
        topic: "Reflex Action & Reflex Arc",
        explanation:
          "Sensory neurons detect stimuli via receptors and transmit the impulse towards the central nervous system (spinal cord/brain).",
      },
      {
        text: "In a reflex arc, which component connects the sensory neuron to the motor neuron inside the spinal cord?",
        options: [
          "Effector muscle",
          "Relay neuron",
          "Dendritic receptor",
          "Myelin sheath",
        ],
        correct: "B",
        topic: "Reflex Action & Reflex Arc",
        explanation:
          "Inside the spinal cord, a relay neuron (interneuron) receives the impulse from the sensory neuron and passes it to the motor neuron.",
      },
      {
        text: "What is the correct order of components in a typical reflex arc?",
        options: [
          "Effector -> Motor neuron -> Relay neuron -> Sensory neuron -> Receptor",
          "Receptor -> Sensory neuron -> Relay neuron -> Motor neuron -> Effector",
          "Receptor -> Motor neuron -> Brain -> Sensory neuron -> Effector",
          "Sensory neuron -> Receptor -> Effector -> Motor neuron",
        ],
        correct: "B",
        topic: "Reflex Action & Reflex Arc",
        explanation:
          "A reflex arc flows from Receptor -> Sensory neuron -> Relay neuron (spinal cord) -> Motor neuron -> Effector (muscle/gland).",
      },
      {
        text: "Which of the following is an example of a reflex action?",
        options: [
          "Writing notes during a lecture",
          "Pulling your hand away immediately upon touching a hot pan",
          "Riding a bicycle along a curved road",
          "Clapping at the end of a concert",
        ],
        correct: "B",
        topic: "Reflex Action & Reflex Arc",
        explanation:
          "Immediately withdrawing the hand from a hot object is an automatic, rapid, involuntary reflex action.",
      },
      {
        text: "Why do electrical impulses in animals have a limitation as a sole means of communication?",
        options: [
          "They can only travel during daylight",
          "They reach only those cells connected by nervous tissue, and a cell cannot continually create and transmit impulses without recovery time",
          "They cannot cross any synapses at all",
          "They destroy muscle fibres after one contraction",
        ],
        correct: "B",
        topic: "Neuron Structure & Impulse",
        explanation:
          "Electrical impulses only reach cells innervated by nervous tissue, and once an impulse is generated, the cell takes time to reset its mechanism before generating another.",
      },
      {
        text: "How is the unidirectional flow of nerve impulses across a synapse ensured?",
        options: [
          "Neurotransmitters are released only from the axon terminal and receptors for them exist on the dendrite of the next neuron",
          "Dendrites pump blood backward to block impulses",
          "The myelin sheath acts as a one-way valve",
          "Motor neurons repel sensory impulses",
        ],
        correct: "A",
        topic: "Synapse & Neuromuscular Junction",
        explanation:
          "Because chemicals are released from the axon end of one neuron and detected by the dendritic tip of the next, impulses travel only in one direction across a synapse.",
      },
      {
        text: "During a reflex action like withdrawing a hand from a flame, does the brain receive information about the event?",
        options: [
          "No, the brain is completely unaware of reflex actions",
          "Yes, the input signal also goes on to reach the brain, even though the immediate response is routed through the spinal cord",
          "Only after 24 hours via blood hormones",
          "Only if the person consciously decides to feel pain first",
        ],
        correct: "B",
        topic: "Reflex Action & Reflex Arc",
        explanation:
          "Reflex arcs are formed in the spinal cord itself, although the information input also goes on to reach the brain so we become aware of the pain.",
      },
      {
        text: "Which part of a neuron is primarily responsible for insulating and speeding up electrical impulse transmission (in myelinated neurons)?",
        options: [
          "Synaptic cleft",
          "Dendritic spine",
          "Myelin sheath around the axon",
          "Golgi apparatus",
        ],
        correct: "C",
        topic: "Neuron Structure & Impulse",
        explanation:
          "The axon is the long fibre carrying impulses away from the cell body, and in many neurons it is insulated by a myelin sheath for rapid conduction.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b6-t2",
      slug: "class-10-science-ch6-human-brain-nervous-system",
      title: "Control & Coordination: Human Brain & Nervous System Protection",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering CNS & PNS, fore-brain, mid-brain, hind-brain (medulla, cerebellum, pons), cranial/vertebral protection, and muscle movement.",
      topics: [
        "CNS & PNS",
        "Fore-brain Functions",
        "Mid-brain & Hind-brain",
        "Protection & Muscle Movement",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 6", "Control and Coordination", "Human Brain"],
    },
    [
      {
        text: "Which two organs constitute the Central Nervous System (CNS) in humans?",
        options: [
          "Brain and cranial nerves",
          "Brain and spinal cord",
          "Spinal cord and spinal nerves",
          "Cerebellum and adrenal glands",
        ],
        correct: "B",
        topic: "CNS & PNS",
        explanation:
          "The brain and spinal cord together make up the Central Nervous System (CNS), which receives information from all parts of the body and integrates it.",
      },
      {
        text: "What constitutes the Peripheral Nervous System (PNS)?",
        options: [
          "Fore-brain and mid-brain",
          "Cranial nerves arising from the brain and spinal nerves arising from the spinal cord",
          "Only the autonomic ganglia",
          "The skull and vertebral column",
        ],
        correct: "B",
        topic: "CNS & PNS",
        explanation:
          "Communication between the CNS and the other parts of the body is facilitated by the Peripheral Nervous System consisting of cranial nerves and spinal nerves.",
      },
      {
        text: "Which part of the human brain is the main thinking part and has specialised regions for hearing, smell, sight, and memory?",
        options: [
          "Hind-brain",
          "Mid-brain",
          "Fore-brain",
          "Medulla oblongata",
        ],
        correct: "C",
        topic: "Fore-brain Functions",
        explanation:
          "The fore-brain is the main thinking part of the brain; it has separate areas specialised for receiving sensory impulses (hearing, smell, sight) and association areas.",
      },
      {
        text: "The sensation of feeling full after eating a meal is associated with a specific centre located in which part of the brain?",
        options: [
          "Cerebellum",
          "Medulla",
          "Fore-brain",
          "Spinal cord",
        ],
        correct: "C",
        topic: "Fore-brain Functions",
        explanation:
          "A separate centre associated with hunger (and feeling full) is located in a part of the fore-brain.",
      },
      {
        text: "Which part of the hind-brain is responsible for precision of voluntary actions and maintaining posture and balance of the body?",
        options: [
          "Medulla",
          "Cerebellum",
          "Pons",
          "Hypothalamus",
        ],
        correct: "B",
        topic: "Mid-brain & Hind-brain",
        explanation:
          "The cerebellum (part of the hind-brain) coordinates precision of voluntary actions like walking in a straight line, riding a bicycle, or picking up a pencil, and maintains posture and balance.",
      },
      {
        text: "Involuntary actions such as blood pressure, salivation, and vomiting are controlled by which part of the hind-brain?",
        options: [
          "Cerebrum",
          "Cerebellum",
          "Medulla",
          "Olfactory lobe",
        ],
        correct: "C",
        topic: "Mid-brain & Hind-brain",
        explanation:
          "Many involuntary actions including blood pressure, salivation, and vomiting are controlled by the medulla in the hind-brain.",
      },
      {
        text: "How is the delicate human brain protected from mechanical shocks and injury?",
        options: [
          "By the rib cage alone",
          "By a bony box (cranium/skull) and a fluid-filled balloon (cerebrospinal fluid) that absorbs shocks",
          "By thick skeletal muscles covering the cortex",
          "By the vertebral column only",
        ],
        correct: "B",
        topic: "Protection & Muscle Movement",
        explanation:
          "The brain sits inside a bony box (cranium) and inside a fluid-filled balloon that provides further shock absorption.",
      },
      {
        text: "Which bony structure protects the spinal cord?",
        options: [
          "Cranium",
          "Sternum",
          "Vertebral column (backbone)",
          "Pelvic girdle",
        ],
        correct: "C",
        topic: "Protection & Muscle Movement",
        explanation:
          "The spinal cord is protected by the hard, bumpy structure down the middle of the back called the vertebral column or backbone.",
      },
      {
        text: "When a nerve impulse reaches a muscle cell, how does the muscle cell actually move or shorten?",
        options: [
          "By absorbing water until it bursts",
          "Special proteins inside the muscle cell change both their shape and their arrangement in response to nervous electrical impulses",
          "By secreting auxin hormone",
          "By dividing rapidly by mitosis",
        ],
        correct: "B",
        topic: "Protection & Muscle Movement",
        explanation:
          "Muscle cells have special proteins that change both their shape and their arrangement in the cell in response to nervous electrical impulses, giving the muscle cells a shorter form.",
      },
      {
        text: "A person consumes excess alcohol, resulting in slurred speech, staggering walk, and loss of body balance. Which brain region is most directly affected?",
        options: [
          "Olfactory lobes",
          "Cerebellum",
          "Spinal sensory ganglion",
          "Pituitary gland",
        ],
        correct: "B",
        topic: "Mid-brain & Hind-brain",
        explanation:
          "The cerebellum controls posture, balance, and precision of voluntary movements; alcohol impairs cerebellar function, causing staggering and loss of balance.",
      },
      {
        text: "Which brain regions control involuntary actions in humans?",
        options: [
          "Only the fore-brain",
          "Mid-brain and hind-brain (especially medulla)",
          "Only the cerebellum",
          "Only cranial nerves",
        ],
        correct: "B",
        topic: "Mid-brain & Hind-brain",
        explanation:
          "Involuntary actions (including heartbeat, breathing, blood pressure, salivation, vomiting, pupil reflex) are controlled by the mid-brain and hind-brain.",
      },
      {
        text: "In the fore-brain, where is sensory information interpreted by putting it together with information from other receptors and stored memories?",
        options: [
          "Motor cortex",
          "Association areas",
          "Medulla",
          "Neuromuscular junction",
        ],
        correct: "B",
        topic: "Fore-brain Functions",
        explanation:
          "Association areas in the fore-brain interpret sensory information by integrating it with inputs from other receptors and previously stored information.",
      },
      {
        text: "Which of the following is a voluntary action controlled by the fore-brain with cerebellar precision?",
        options: [
          "Secretion of saliva on smelling food",
          "Picking up a pencil from a desk",
          "Regulation of blood pressure",
          "Peristalsis in the oesophagus",
        ],
        correct: "B",
        topic: "Fore-brain Functions",
        explanation:
          "Picking up a pencil is a voluntary action initiated by thinking/motor areas in the fore-brain and executed with precision by the cerebellum.",
      },
      {
        text: "What is the role of cerebrospinal fluid surrounding the brain?",
        options: [
          "It digests glucose for neurons",
          "It provides shock absorption and cushions the brain inside the bony cranium",
          "It transmits electrical impulses directly to muscles",
          "It produces red blood cells",
        ],
        correct: "B",
        topic: "Protection & Muscle Movement",
        explanation:
          "The brain is contained in a fluid-filled balloon inside the skull which provides cushioning and shock absorption.",
      },
      {
        text: "Which statement accurately distinguishes voluntary actions from reflex actions?",
        options: [
          "Voluntary actions involve conscious thought in the fore-brain; reflex actions are automatic rapid responses usually routed via the spinal cord",
          "Voluntary actions use hormones; reflex actions use xylem",
          "Reflex actions require more time than voluntary actions",
          "Voluntary actions never involve motor neurons",
        ],
        correct: "A",
        topic: "CNS & PNS",
        explanation:
          "Voluntary actions are based on deciding what to do next in the fore-brain, whereas reflex actions are rapid, automatic responses to stimuli.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b6-t3",
      slug: "class-10-science-ch6-plant-coordination-animal-hormones",
      title: "Control & Coordination: Plant Tropisms & Animal Hormones",
      difficulty: "Intermediate",
      durationMinutes: 25,
      description:
        "Topic-wise test covering immediate and growth-dependent plant movements (tropisms), plant hormones, and human endocrine glands & feedback mechanisms.",
      topics: [
        "Plant Movements & Tropisms",
        "Plant Hormones (Phytohormones)",
        "Human Endocrine Glands",
        "Feedback Mechanism",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 6", "Control and Coordination", "Hormones"],
    },
    [
      {
        text: "How do the leaves of the touch-me-not plant (Mimosa pudica / chhui-mui) fold up immediately when touched, despite having no nervous or muscle tissue?",
        options: [
          "By rapid growth of cells on the upper side",
          "By electrical-chemical signals causing plant cells to change shape by altering the amount of water in them (swelling or shrinking)",
          "By contraction of actin and myosin proteins",
          "By releasing adrenaline into the phloem",
        ],
        correct: "B",
        topic: "Plant Movements & Tropisms",
        explanation:
          "Plants use electrical-chemical means to convey touch information, and plant cells change shape by changing the amount of water in them, resulting in swelling or shrinking.",
      },
      {
        text: "When a tendril comes in contact with a support, why does it circle around the object?",
        options: [
          "The part in contact grows faster than the part away from the object",
          "The part away from the object grows more rapidly than the part in contact with the object, due to differential auxin distribution",
          "Water evaporates only from the shaded side",
          "Roots pull the tendril downward",
        ],
        correct: "B",
        topic: "Plant Movements & Tropisms",
        explanation:
          "The part of the tendril away from the support grows more rapidly than the part in contact, causing the tendril to circle around and cling to the support.",
      },
      {
        text: "In phototropism, how does a plant shoot bend towards unilateral light?",
        options: [
          "Auxin diffuses towards the illuminated side and stops cell growth there",
          "Auxin diffuses towards the shady side of the shoot and stimulates cells there to grow longer",
          "Abscisic acid accumulates on the shady side to elongate cells",
          "Cytokinin destroys cells on the lighted side",
        ],
        correct: "B",
        topic: "Plant Hormones (Phytohormones)",
        explanation:
          "When growing plants detect light, auxin (synthesised at the shoot tip) diffuses towards the shady side, stimulating those cells to grow longer and bending the shoot towards light.",
      },
      {
        text: "Which pair correctly describes the geotropic response of plant shoots and roots?",
        options: [
          "Shoots: positively geotropic; Roots: negatively geotropic",
          "Shoots: negatively geotropic; Roots: positively geotropic",
          "Both shoots and roots are positively geotropic",
          "Both shoots and roots are negatively geotropic",
        ],
        correct: "B",
        topic: "Plant Movements & Tropisms",
        explanation:
          "Roots always grow downwards towards gravity (positively geotropic), while shoots grow upwards away from gravity (negatively geotropic).",
      },
      {
        text: "The growth of a pollen tube towards ovules during plant fertilisation is an example of:",
        options: [
          "Phototropism",
          "Hydrotropism",
          "Chemotropism",
          "Thigmotropism",
        ],
        correct: "C",
        topic: "Plant Movements & Tropisms",
        explanation:
          "Growth of pollen tubes towards ovules in response to chemical substances is an example of chemotropism.",
      },
      {
        text: "Which plant hormone is primarily responsible for inhibiting growth and causing wilting of leaves?",
        options: [
          "Auxin",
          "Gibberellin",
          "Cytokinin",
          "Abscisic acid",
        ],
        correct: "D",
        topic: "Plant Hormones (Phytohormones)",
        explanation:
          "Abscisic acid is a plant hormone that inhibits growth; its effects include wilting of leaves.",
      },
      {
        text: "Which plant hormone promotes rapid cell division and is present in greater concentrations in areas such as fruits and seeds?",
        options: [
          "Cytokinin",
          "Abscisic acid",
          "Auxin",
          "Ethylene",
        ],
        correct: "A",
        topic: "Plant Hormones (Phytohormones)",
        explanation:
          "Cytokinins promote cell division and are naturally found in higher concentrations in regions of rapid cell division such as fruits and seeds.",
      },
      {
        text: "Which plant hormones, along with auxins, help in the growth of the stem?",
        options: [
          "Abscisic acid",
          "Gibberellins",
          "Insulin",
          "Thyroxin",
        ],
        correct: "B",
        topic: "Plant Hormones (Phytohormones)",
        explanation:
          "Gibberellins, like auxins, help in the growth of the stem.",
      },
      {
        text: "When adrenaline is secreted into the blood during a fight-or-flight situation, which physiological change occurs?",
        options: [
          "Heart beats slower to conserve energy",
          "Blood supply to the digestive system and skin is reduced, diverting more blood to skeletal muscles, and breathing rate increases",
          "Blood sugar levels drop sharply due to insulin",
          "Digestion speeds up immediately",
        ],
        correct: "B",
        topic: "Human Endocrine Glands",
        explanation:
          "Adrenaline increases heart rate (more oxygen to muscles), contracts small arteries around digestive system/skin to divert blood to skeletal muscles, and increases breathing rate.",
      },
      {
        text: "Why is it important to have iodised salt in our diet?",
        options: [
          "Iodine is needed by the pancreas to secrete insulin",
          "Iodine is necessary for the thyroid gland to make thyroxin hormone; its deficiency causes goitre",
          "Iodine is needed by the pituitary gland to produce growth hormone",
          "Iodine strengthens the myelin sheath directly",
        ],
        correct: "B",
        topic: "Human Endocrine Glands",
        explanation:
          "Iodine is essential for the thyroid gland to synthesise thyroxin (which regulates carbohydrate, protein, and fat metabolism). Iodine deficiency leads to goitre (swollen neck).",
      },
      {
        text: "Deficiency of Growth Hormone (secreted by the pituitary gland) in childhood leads to:",
        options: [
          "Goitre",
          "Diabetes",
          "Dwarfism",
          "Gigantism",
        ],
        correct: "C",
        topic: "Human Endocrine Glands",
        explanation:
          "Growth hormone secreted by the pituitary regulates growth and development; its deficiency in childhood causes dwarfism, whereas excess causes gigantism.",
      },
      {
        text: "Which gland secretes insulin, and what happens if it is not secreted in proper amounts?",
        options: [
          "Adrenal gland; blood pressure drops",
          "Pancreas; blood sugar level rises, causing diabetes",
          "Thyroid gland; goitre develops",
          "Pituitary gland; dwarfism occurs",
        ],
        correct: "B",
        topic: "Human Endocrine Glands",
        explanation:
          "Insulin is produced by the pancreas and helps regulate blood sugar levels. Insufficient insulin causes high blood sugar (diabetes).",
      },
      {
        text: "Which hormones are responsible for the physical changes seen at puberty in males and females respectively?",
        options: [
          "Insulin and Thyroxin",
          "Testosterone (from testes) and Oestrogen (from ovaries)",
          "Adrenaline and Growth hormone",
          "Oestrogen (from testes) and Testosterone (from ovaries)",
        ],
        correct: "B",
        topic: "Human Endocrine Glands",
        explanation:
          "Testosterone (secreted by testes in males) and oestrogen (secreted by ovaries in females) bring about secondary sexual changes associated with puberty.",
      },
      {
        text: "What is the role of the hypothalamus in the human endocrine system?",
        options: [
          "It directly digests fats in the small intestine",
          "It produces releasing hormones that stimulate the pituitary gland to release its hormones",
          "It filters urea from the blood",
          "It stores bile juice",
        ],
        correct: "B",
        topic: "Human Endocrine Glands",
        explanation:
          "When growth hormone is low, the hypothalamus secretes growth hormone releasing factor, which stimulates the pituitary gland to release growth hormone.",
      },
      {
        text: "How does a feedback mechanism regulate hormone secretion in humans (for example, insulin)?",
        options: [
          "Hormones are secreted at a constant rate regardless of body conditions",
          "If blood sugar rises, pancreatic cells detect it and secrete more insulin; as blood sugar falls, insulin secretion is reduced",
          "The cerebellum counts the number of hormone molecules in urine",
          "Hormones destroy their own target organs after one use",
        ],
        correct: "B",
        topic: "Feedback Mechanism",
        explanation:
          "The timing and amount of hormone released are regulated by feedback mechanisms: rising blood sugar triggers more insulin, and falling blood sugar reduces insulin secretion.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b6-ch",
      slug: "class-10-science-ch6-control-and-coordination-complete-test",
      title: "Chapter 6 Complete Test: Control and Coordination",
      difficulty: "Intermediate",
      durationMinutes: 35,
      description:
        "Comprehensive 25-question chapter test covering nervous system, reflex arc, human brain, plant tropisms and hormones, and human endocrine system (NCERT Class 10 Science Ch 6).",
      topics: [
        "Neurons & Reflex Arc",
        "Human Brain & CNS",
        "Plant Coordination & Tropisms",
        "Animal Hormones & Feedback",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 6", "Control and Coordination", "Chapter Test"],
    },
    [
      {
        text: "Which of the following statements about a neuron is INCORRECT?",
        options: [
          "Dendrites acquire information and initiate an electrical impulse",
          "The impulse travels from dendrite to cell body and then along the axon",
          "At the synapse, the electrical impulse jumps directly without any chemicals",
          "A neuromuscular junction transmits impulses from a motor neuron to a muscle cell",
        ],
        correct: "C",
        topic: "Neurons & Reflex Arc",
        explanation:
          "At the end of the axon, the electrical impulse sets off the release of chemicals (neurotransmitters) that cross the synapse to start an impulse in the next neuron.",
      },
      {
        text: "Which receptor-stimulus pair is correctly matched?",
        options: [
          "Gustatory receptor — smell",
          "Olfactory receptor — taste",
          "Gustatory receptor — taste",
          "Photoreceptor — sound",
        ],
        correct: "C",
        topic: "Neurons & Reflex Arc",
        explanation:
          "Gustatory receptors detect taste and olfactory receptors detect smell.",
      },
      {
        text: "Why is a reflex arc considered an efficient evolutionary adaptation?",
        options: [
          "It bypasses the muscles completely",
          "It allows rapid protective responses via the spinal cord without waiting for slower conscious thought in the fore-brain",
          "It uses hormones instead of neurons",
          "It works only during sleep",
        ],
        correct: "B",
        topic: "Neurons & Reflex Arc",
        explanation:
          "Thinking networks in the brain are complex and slower; reflex arcs in the spinal cord provide quick, automatic responses to urgent stimuli.",
      },
      {
        text: "What happens at the synapse between two neurons?",
        options: [
          "Electrical energy is converted into mechanical energy",
          "An electrical impulse triggers chemical release, which crosses the gap and starts an electrical impulse in the next neuron",
          "DNA is copied before the signal passes",
          "Blood plasma carries the impulse across the bone",
        ],
        correct: "B",
        topic: "Neurons & Reflex Arc",
        explanation:
          "Chemical transmission across the synaptic gap converts the electrical signal into a chemical one and back into an electrical impulse in the receiving dendrite.",
      },
      {
        text: "Which part of the brain integrates sensory inputs with stored memories and controls voluntary actions?",
        options: [
          "Medulla",
          "Cerebellum",
          "Fore-brain",
          "Spinal cord",
        ],
        correct: "C",
        topic: "Human Brain & CNS",
        explanation:
          "The fore-brain is the main thinking part, containing sensory, association, and motor control areas for voluntary actions.",
      },
      {
        text: "Walking in a straight line, riding a bicycle, and picking up a pencil are coordinated by which part of the brain?",
        options: [
          "Medulla",
          "Cerebellum",
          "Hypothalamus",
          "Olfactory bulb",
        ],
        correct: "B",
        topic: "Human Brain & CNS",
        explanation:
          "The cerebellum (hind-brain) is responsible for precision of voluntary actions and maintaining posture and balance.",
      },
      {
        text: "Which involuntary activities are controlled by the medulla in the hind-brain?",
        options: [
          "Solving mathematics problems and reading",
          "Blood pressure, salivation, and vomiting",
          "Balancing on one foot",
          "Conscious decision to lift a glass",
        ],
        correct: "B",
        topic: "Human Brain & CNS",
        explanation:
          "The medulla controls vital involuntary actions such as blood pressure, salivation, and vomiting.",
      },
      {
        text: "How are the brain and spinal cord protected from physical injury?",
        options: [
          "Both are surrounded by cartilage rings only",
          "Brain is inside the cranium with shock-absorbing fluid; spinal cord is inside the vertebral column",
          "Both float freely in the thoracic cavity",
          "Both are covered by thick skin without bone",
        ],
        correct: "B",
        topic: "Human Brain & CNS",
        explanation:
          "The brain is housed in a bony box (cranium) with fluid cushioning, while the spinal cord is protected by the vertebral column.",
      },
      {
        text: "How do animal muscle cells respond to a nervous impulse to produce movement?",
        options: [
          "By inflating with air",
          "Special muscle proteins change shape and arrangement, making the cell shorter",
          "By growing longer towards light",
          "By secreting abscisic acid",
        ],
        correct: "B",
        topic: "Human Brain & CNS",
        explanation:
          "Muscle cells contain special proteins that change shape and arrangement in response to electrical impulses, causing contraction.",
      },
      {
        text: "How does the movement of Mimosa pudica leaves differ from the upward growth of a seedling shoot?",
        options: [
          "Mimosa movement is growth-dependent; shoot growth is growth-independent",
          "Mimosa movement is a rapid, growth-independent response via water change in cells; shoot growth is a slow, growth-dependent tropic movement",
          "Both are controlled by adrenaline",
          "Both require skeletal muscles",
        ],
        correct: "B",
        topic: "Plant Coordination & Tropisms",
        explanation:
          "Mimosa folding is an immediate response to touch without growth (via water turgor changes), whereas shoot phototropism is directional growth.",
      },
      {
        text: "A potted plant is kept near a window where sunlight enters from one side. After a few days, the shoot bends towards the window because:",
        options: [
          "Auxin accumulates on the lighted side and inhibits growth",
          "Auxin diffuses to the shady side and stimulates cell elongation there",
          "Roots push the stem towards the window",
          "Abscisic acid elongates cells on the lighted side",
        ],
        correct: "B",
        topic: "Plant Coordination & Tropisms",
        explanation:
          "Auxin moves to the shady side of the shoot, causing cells on that side to grow longer and bending the stem towards the light (positive phototropism).",
      },
      {
        text: "In an experiment, a potted plant is laid horizontally on its side. Which directional growth will be observed after a few days?",
        options: [
          "Shoot bends downwards; root bends upwards",
          "Shoot bends upwards (negative geotropism); root bends downwards (positive geotropism)",
          "Both shoot and root grow horizontally",
          "Both shoot and root bend downwards",
        ],
        correct: "B",
        topic: "Plant Coordination & Tropisms",
        explanation:
          "Shoots exhibit negative geotropism (grow away from gravity/upwards) and roots exhibit positive geotropism (grow towards gravity/downwards).",
      },
      {
        text: "Which plant hormone is correctly matched with its primary function?",
        options: [
          "Abscisic acid — promotes rapid cell division in seeds",
          "Cytokinin — causes wilting of leaves",
          "Auxin — cell elongation at shoot tips",
          "Gibberellin — inhibits stem growth",
        ],
        correct: "C",
        topic: "Plant Coordination & Tropisms",
        explanation:
          "Auxin promotes cell elongation; gibberellins help stem growth; cytokinins promote cell division; abscisic acid inhibits growth and causes wilting.",
      },
      {
        text: "Why is chemical (hormonal) coordination necessary in animals in addition to electrical nerve impulses?",
        options: [
          "Nerve impulses cannot reach every single cell in the body and cannot be transmitted continuously without recovery time, whereas hormones diffuse via blood to all target cells",
          "Hormones travel faster than electrical impulses",
          "Nerves only exist in plants",
          "Hormones only control reflex actions",
        ],
        correct: "A",
        topic: "Animal Hormones & Feedback",
        explanation:
          "Hormones travel through the bloodstream to reach wide-ranging cells that are not directly wired by neurons and provide sustained, steady signalling.",
      },
      {
        text: "Which hormone prepares a squirrel or human body for 'fight or flight' by increasing heart rate and breathing rate?",
        options: [
          "Thyroxin",
          "Insulin",
          "Adrenaline",
          "Oestrogen",
        ],
        correct: "C",
        topic: "Animal Hormones & Feedback",
        explanation:
          "Adrenaline, secreted by the adrenal glands directly into the blood, prepares the body for emergency action.",
      },
      {
        text: "During an adrenaline rush, why does the skin turn pale and digestion slow down?",
        options: [
          "Blood is diverted away from the digestive system and skin towards skeletal muscles by contraction of small arteries",
          "The thyroid gland blocks blood flow to the heart",
          "Insulin destroys red blood cells in the skin",
          "The cerebellum stops breathing",
        ],
        correct: "A",
        topic: "Animal Hormones & Feedback",
        explanation:
          "Adrenaline causes contraction of muscles around small arteries in the digestive system and skin, redirecting blood to skeletal muscles.",
      },
      {
        text: "Swelling of the neck (goitre) is caused by the deficiency of which mineral and hormone?",
        options: [
          "Iron and haemoglobin",
          "Iodine and thyroxin",
          "Calcium and insulin",
          "Sodium and adrenaline",
        ],
        correct: "B",
        topic: "Animal Hormones & Feedback",
        explanation:
          "Iodine is required by the thyroid gland to synthesise thyroxin; iodine deficiency causes enlargement of the thyroid gland (goitre).",
      },
      {
        text: "Which hormone regulates carbohydrate, protein, and fat metabolism in the body for balanced growth?",
        options: [
          "Adrenaline",
          "Thyroxin",
          "Testosterone",
          "Oestrogen",
        ],
        correct: "B",
        topic: "Animal Hormones & Feedback",
        explanation:
          "Thyroxin secreted by the thyroid gland regulates carbohydrate, protein, and fat metabolism in the body.",
      },
      {
        text: "A patient has persistently high blood sugar levels and is advised insulin injections. Which gland is malfunctioning in this patient?",
        options: [
          "Pituitary gland",
          "Thyroid gland",
          "Pancreas",
          "Adrenal gland",
        ],
        correct: "C",
        topic: "Animal Hormones & Feedback",
        explanation:
          "The pancreas secretes insulin, which helps lower and regulate blood glucose levels; insufficient insulin results in diabetes.",
      },
      {
        text: "Which endocrine gland is located at the base of the brain and secretes Growth Hormone?",
        options: [
          "Thyroid gland",
          "Pituitary gland",
          "Adrenal gland",
          "Pancreas",
        ],
        correct: "B",
        topic: "Animal Hormones & Feedback",
        explanation:
          "The pituitary gland secretes growth hormone, which regulates overall growth and development of the body.",
      },
      {
        text: "How does the feedback mechanism control insulin secretion after a sugary meal?",
        options: [
          "High blood sugar is detected by pancreatic cells, increasing insulin release; once blood sugar normalises, insulin release decreases",
          "High blood sugar stops insulin release completely",
          "Insulin is released only when blood sugar falls below zero",
          "The brain manually sends a reflex arc to the liver every second",
        ],
        correct: "A",
        topic: "Animal Hormones & Feedback",
        explanation:
          "Cells of the pancreas detect elevated blood glucose and respond by producing more insulin; as glucose falls, insulin secretion is toned down.",
      },
      {
        text: "Which pair of glands and hormones is INCORRECTLY matched?",
        options: [
          "Testes — Testosterone",
          "Ovaries — Oestrogen",
          "Thyroid — Insulin",
          "Adrenal — Adrenaline",
        ],
        correct: "C",
        topic: "Animal Hormones & Feedback",
        explanation:
          "Insulin is secreted by the pancreas, whereas the thyroid gland secretes thyroxin.",
      },
      {
        text: "Growth of a plant root towards a source of moisture in soil is termed:",
        options: [
          "Phototropism",
          "Hydrotropism",
          "Chemotropism",
          "Thigmonasty",
        ],
        correct: "B",
        topic: "Plant Coordination & Tropisms",
        explanation:
          "Hydrotropism is the directional growth movement of a plant part (such as roots) in response to water/moisture.",
      },
      {
        text: "Which statement correctly compares nervous control and hormonal control?",
        options: [
          "Nervous control is slow and long-lasting; hormonal control is fast and short-lived",
          "Nervous control uses fast electrical/chemical signals along neurons to specific targets; hormonal control uses blood-borne chemicals for slower, widespread effects",
          "Both act exclusively through synapses",
          "Hormonal control exists only in animals, not plants",
        ],
        correct: "B",
        topic: "Animal Hormones & Feedback",
        explanation:
          "Nervous impulses are rapid and targeted via neurons, while hormones travel via blood (or plant tissues) to produce slower, broader, and longer-lasting responses.",
      },
      {
        text: "What happens if the cerebellum of a person is damaged in an accident?",
        options: [
          "The person loses the ability to smell food",
          "The person loses precision of voluntary movements, posture, and balance",
          "The pancreas stops secreting insulin immediately",
          "Reflex arcs in the spinal cord stop working",
        ],
        correct: "B",
        topic: "Human Brain & CNS",
        explanation:
          "The cerebellum coordinates voluntary muscle precision, posture, and equilibrium; damage impairs balance and coordinated movement.",
      },
    ]
  ),
];
