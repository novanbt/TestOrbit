import { buildSeedEntry, type SeedTestEntry } from "./types";

export const SCI10_CH7_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "sci10-b7-t1",
      slug: "class-10-science-ch7-dna-copying-asexual-reproduction",
      title: "Reproduction: DNA Copying & Modes of Asexual Reproduction",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering DNA copying, importance of variation, fission (Amoeba, Leishmania, Plasmodium), fragmentation, regeneration, budding, vegetative propagation, and spore formation.",
      topics: [
        "DNA Copying & Variation",
        "Fission & Fragmentation",
        "Regeneration, Budding & Spore Formation",
        "Vegetative Propagation & Tissue Culture",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 7", "Reproduction", "Asexual Reproduction"],
    },
    [
      {
        text: "Why is DNA copying an essential basic event in the process of reproduction?",
        options: [
          "DNA directly forms the cell wall",
          "DNA carries information for making proteins that determine body design, so each daughter cell must receive a copy along with cellular apparatus",
          "DNA provides energy for binary fission",
          "DNA prevents any variation from ever occurring",
        ],
        correct: "B",
        topic: "DNA Copying & Variation",
        explanation:
          "DNA in the cell nucleus is the information source for making proteins; reproduction involves creating a DNA copy and additional cellular apparatus so two cells can separate.",
      },
      {
        text: "Why is variation beneficial to a species over time, even though it may not always benefit an individual?",
        options: [
          "Variation stops DNA replication completely",
          "If a drastic environmental change (like global water temperature rise) occurs, some variants (e.g., heat-resistant bacteria) can survive and prevent extinction",
          "Variation makes all individuals genetically identical",
          "Variation eliminates the need for cell division",
        ],
        correct: "B",
        topic: "DNA Copying & Variation",
        explanation:
          "While DNA copying consistency maintains body design in a stable niche, slight variations allow a few individuals to survive sudden niche changes (such as temperature rise), ensuring species survival.",
      },
      {
        text: "How does binary fission in Leishmania (which causes kala-azar) differ from binary fission in Amoeba?",
        options: [
          "Amoeba undergoes multiple fission only, while Leishmania undergoes budding",
          "In Amoeba, splitting can take place in any plane; in Leishmania, binary fission occurs in a definite orientation due to its whip-like flagellum",
          "Leishmania divides only inside plant leaves",
          "Amoeba requires two parents for binary fission",
        ],
        correct: "B",
        topic: "Fission & Fragmentation",
        explanation:
          "Amoeba splits in any plane during cell division, whereas Leishmania has a whip-like structure at one end and divides in a definite longitudinal orientation.",
      },
      {
        text: "Which organism reproduces by multiple fission, dividing into many daughter cells simultaneously inside a protective cyst?",
        options: [
          "Spirogyra",
          "Plasmodium (malarial parasite)",
          "Hydra",
          "Rhizopus",
        ],
        correct: "B",
        topic: "Fission & Fragmentation",
        explanation:
          "Plasmodium, the malarial parasite, divides into many daughter cells simultaneously by multiple fission.",
      },
      {
        text: "Spirogyra simply breaks up into smaller pieces upon maturation, and each piece grows into a new individual. This mode of reproduction is called:",
        options: [
          "Budding",
          "Spore formation",
          "Fragmentation",
          "Binary fission",
        ],
        correct: "C",
        topic: "Fission & Fragmentation",
        explanation:
          "Simple multicellular organisms like Spirogyra break into fragments upon maturation, and each fragment develops into a new individual (fragmentation).",
      },
      {
        text: "Why can't complex multicellular organisms like humans reproduce simply by fragmentation?",
        options: [
          "Human cells do not contain DNA",
          "Complex organisms have specialised cells organised into tissues and organs at definite positions, so random cell-by-cell division cannot regenerate a whole organism",
          "Human cells cannot divide by mitosis",
          "Complex organisms lack ribosomes",
        ],
        correct: "B",
        topic: "Fission & Fragmentation",
        explanation:
          "In complex multicellular organisms, specialised cells form tissues and organs in specific anatomical positions; cell-by-cell division from a fragment is impractical.",
      },
      {
        text: "Which pair of organisms can regenerate a complete new individual from cut body parts using specialised proliferative cells?",
        options: [
          "Amoeba and Yeast",
          "Hydra and Planaria",
          "Spirogyra and Plasmodium",
          "Rhizopus and Bryophyllum",
        ],
        correct: "B",
        topic: "Regeneration, Budding & Spore Formation",
        explanation:
          "Simple animals like Hydra and Planaria can be cut into pieces and each piece grows into a complete organism via regeneration carried out by specialised cells.",
      },
      {
        text: "In Hydra, a bud develops as an outgrowth due to:",
        options: [
          "Repeated cell division at one specific site",
          "Spore germination from leaves",
          "Multiple fission of the nucleus",
          "Fertilisation of an ovule",
        ],
        correct: "A",
        topic: "Regeneration, Budding & Spore Formation",
        explanation:
          "In Hydra, regenerative cells use repeated cell division at one specific site to form a bud, which matures into a tiny individual and detaches.",
      },
      {
        text: "In Bryophyllum, where are the buds produced that fall on soil and develop into new plants?",
        options: [
          "Inside the root nodules",
          "In the notches along the leaf margin",
          "Inside the sporangia on hyphae",
          "At the base of the stem tuber",
        ],
        correct: "B",
        topic: "Vegetative Propagation & Tissue Culture",
        explanation:
          "Buds produced in the notches along the leaf margin of Bryophyllum fall on moist soil and develop into new plants.",
      },
      {
        text: "Which of the following is a major advantage of vegetative propagation?",
        options: [
          "It always produces greater genetic variation than sexual reproduction",
          "Plants raised by vegetative propagation can bear flowers and fruits earlier than those from seeds, and plants that have lost the capacity to produce seeds (e.g., banana, orange, rose, jasmine) can be propagated",
          "It requires pollination by insects",
          "It halves the chromosome number in every generation",
        ],
        correct: "B",
        topic: "Vegetative Propagation & Tissue Culture",
        explanation:
          "Vegetative propagation (layering, grafting, cuttings) produces genetically similar plants quickly, enables earlier flowering/fruiting, and propagates seedless varieties like banana and jasmine.",
      },
      {
        text: "In tissue culture, what is the small group of cells formed when plant tissue is grown in an artificial nutrient medium before hormone treatment?",
        options: [
          "Zygote",
          "Callus",
          "Sporangium",
          "Endosperm",
        ],
        correct: "B",
        topic: "Vegetative Propagation & Tissue Culture",
        explanation:
          "In tissue culture, cells from the growing tip divide rapidly in a nutrient medium to form a small group of cells called a callus, which is then transferred to hormone-containing media for differentiation.",
      },
      {
        text: "In bread mould (Rhizopus), what are the thread-like structures and the tiny blob-on-a-stick structures respectively?",
        options: [
          "Sporangia and hyphae",
          "Hyphae and sporangia",
          "Cotyledons and plumule",
          "Villi and placenta",
        ],
        correct: "B",
        topic: "Regeneration, Budding & Spore Formation",
        explanation:
          "The thread-like structures on bread mould are hyphae (not reproductive parts), while the tiny blob-on-a-stick structures are sporangia containing spores.",
      },
      {
        text: "Why are spores of Rhizopus covered by thick walls?",
        options: [
          "To help them swim in water",
          "To protect them until they come into contact with a moist surface and can begin to grow",
          "To attract insect pollinators",
          "To carry out photosynthesis",
        ],
        correct: "B",
        topic: "Regeneration, Budding & Spore Formation",
        explanation:
          "Spores are covered by thick walls that protect them from unfavourable conditions until they land on a moist surface and germinate.",
      },
      {
        text: "Which method is used by Yeast to reproduce asexually?",
        options: [
          "Fragmentation",
          "Budding",
          "Multiple fission",
          "Grafting",
        ],
        correct: "B",
        topic: "Regeneration, Budding & Spore Formation",
        explanation:
          "Yeast reproduces asexually by budding, where a small bud grows out from the parent cell and may form chains before detaching.",
      },
      {
        text: "Why is tissue culture particularly useful for ornamental plants and disease-free propagation?",
        options: [
          "Many plants can be grown from one parent in disease-free conditions",
          "It requires no water or nutrients",
          "It works only for animals",
          "It turns fungi into flowering plants",
        ],
        correct: "A",
        topic: "Vegetative Propagation & Tissue Culture",
        explanation:
          "Tissue culture uses tissue from the growing tip to grow many plants from a single parent under sterile, disease-free conditions.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b7-t2",
      slug: "class-10-science-ch7-sexual-reproduction-flowering-plants",
      title: "Reproduction: Sexual Reproduction in Flowering Plants",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering meiosis and chromosome conservation, unisexual vs bisexual flowers, pollination, pollen tube fertilisation, seed structure, and germination.",
      topics: [
        "Meiosis & Sexual Variation",
        "Flower Structure & Pollination",
        "Fertilisation & Pollen Tube",
        "Seed, Fruit & Germination",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 7", "Reproduction", "Flowering Plants"],
    },
    [
      {
        text: "If two germ-cells fuse during sexual reproduction, why doesn't the DNA amount double in every generation?",
        options: [
          "Half the DNA is digested after fertilisation",
          "Specialised germ-cell formation involves meiosis, which halves the chromosome number and DNA amount in gametes; fusion restores the original number",
          "Germ-cells contain no DNA at all",
          "Only the male gamete contributes DNA",
        ],
        correct: "B",
        topic: "Meiosis & Sexual Variation",
        explanation:
          "Specialised cells in reproductive organs undergo meiosis to produce germ-cells with half the number of chromosomes and half the amount of DNA; when two gametes fuse, the normal number is restored.",
      },
      {
        text: "Which of the following pairs consists exclusively of unisexual flowers (containing either stamens or pistil, not both)?",
        options: [
          "Hibiscus and Mustard",
          "Papaya and Watermelon",
          "Pea and Rose",
          "Mustard and Papaya",
        ],
        correct: "B",
        topic: "Flower Structure & Pollination",
        explanation:
          "Papaya and watermelon have unisexual flowers, whereas Hibiscus and mustard have bisexual flowers containing both stamens and pistil.",
      },
      {
        text: "Which parts constitute the male reproductive part (stamen) of a flower?",
        options: [
          "Stigma and style",
          "Anther and filament",
          "Ovary and ovule",
          "Sepals and petals",
        ],
        correct: "B",
        topic: "Flower Structure & Pollination",
        explanation:
          "The stamen consists of a filament and an anther; the anther produces yellowish pollen grains containing male germ-cells.",
      },
      {
        text: "Which are the three parts of the female reproductive part (pistil/carpel) of a flower?",
        options: [
          "Anther, filament, pollen",
          "Ovary, style, and stigma",
          "Petal, sepal, receptacle",
          "Plumule, radicle, cotyledon",
        ],
        correct: "B",
        topic: "Flower Structure & Pollination",
        explanation:
          "The pistil is located in the centre of a flower and consists of the swollen bottom ovary (containing ovules), the middle elongated style, and the sticky terminal stigma.",
      },
      {
        text: "What is the difference between self-pollination and cross-pollination?",
        options: [
          "Self-pollination occurs between different species; cross-pollination occurs within the same flower",
          "Self-pollination is transfer of pollen within the same flower (or same plant); cross-pollination is transfer of pollen from one flower to another flower on a different plant",
          "Self-pollination requires wind; cross-pollination never uses animals",
          "Self-pollination forms fruits without seeds",
        ],
        correct: "B",
        topic: "Flower Structure & Pollination",
        explanation:
          "Transfer of pollen from stamen to stigma in the same flower is self-pollination, whereas transfer from one flower to another (typically on another plant via wind, water, or animals) is cross-pollination.",
      },
      {
        text: "After a pollen grain lands on a suitable stigma, how does the male germ-cell reach the female germ-cell inside the ovule?",
        options: [
          "It swims through xylem vessels",
          "A pollen tube grows out of the pollen grain and travels through the style to reach the ovary/ovule",
          "The stigma detaches and falls into the ovary",
          "Insects push the pollen grain into the ovule",
        ],
        correct: "B",
        topic: "Fertilisation & Pollen Tube",
        explanation:
          "After landing on a suitable stigma, a pollen tube grows out of the pollen grain and travels through the style to carry the male germ-cell to the ovule in the ovary.",
      },
      {
        text: "In flowering plants, after fertilisation, what do the ovule and the ovary respectively develop into?",
        options: [
          "Ovule -> fruit; Ovary -> seed",
          "Ovule -> seed; Ovary -> fruit",
          "Ovule -> sepal; Ovary -> petal",
          "Ovule -> pollen; Ovary -> stigma",
        ],
        correct: "B",
        topic: "Seed, Fruit & Germination",
        explanation:
          "Post-fertilisation, the ovule develops a tough coat and is gradually converted into a seed, while the ovary grows rapidly and ripens to form a fruit.",
      },
      {
        text: "During seed germination, which parts of the embryo give rise to the future shoot and future root respectively?",
        options: [
          "Radicle -> future shoot; Plumule -> future root",
          "Plumule -> future shoot; Radicle -> future root",
          "Cotyledon -> future shoot; Testa -> future root",
          "Ovary -> future shoot; Stigma -> future root",
        ],
        correct: "B",
        topic: "Seed, Fruit & Germination",
        explanation:
          "In a germinating seed, the plumule develops into the future shoot, the radicle develops into the future root, and cotyledons store food.",
      },
      {
        text: "What happens to the petals, sepals, stamens, style, and stigma of most flowers after fertilisation?",
        options: [
          "They turn into cotyledons",
          "They usually shrivel and fall off",
          "They fuse to form the seed coat",
          "They become roots",
        ],
        correct: "B",
        topic: "Seed, Fruit & Germination",
        explanation:
          "After fertilisation, the ovary ripens into a fruit while petals, sepals, stamens, style, and stigma generally shrivel and fall off.",
      },
      {
        text: "Why is the male gamete usually small and motile, whereas the female gamete (egg) is large and contains stored food?",
        options: [
          "To make meiosis impossible",
          "Because one germ-cell (female) stores food energy for the early developing zygote/embryo, while the other (male) is specialised for motility/delivery",
          "Because female gametes have twice the DNA of body cells",
          "Because male gametes carry out photosynthesis",
        ],
        correct: "B",
        topic: "Meiosis & Sexual Variation",
        explanation:
          "As organisms become more complex, germ-cells specialise: one is large and contains food-stores (female), while the other is smaller and motile (male).",
      },
      {
        text: "Which part of a flower contains the ovules, each of which houses an egg cell?",
        options: [
          "Anther",
          "Stigma",
          "Swollen bottom part of the pistil (ovary)",
          "Filament",
        ],
        correct: "C",
        topic: "Flower Structure & Pollination",
        explanation:
          "The ovary is the swollen bottom part of the pistil; it contains ovules, and each ovule has an egg cell.",
      },
      {
        text: "What is the immediate product formed when the male germ-cell fuses with the female germ-cell inside the ovule?",
        options: [
          "Pollen grain",
          "Zygote",
          "Cotyledon",
          "Sporangium",
        ],
        correct: "B",
        topic: "Fertilisation & Pollen Tube",
        explanation:
          "Fusion of the male and female germ-cells (fertilisation) produces a single-celled zygote, which divides several times to form an embryo within the ovule.",
      },
      {
        text: "Which of the following is NOT an agent of cross-pollination?",
        options: [
          "Wind",
          "Water",
          "Animals (insects, birds)",
          "Root pressure",
        ],
        correct: "D",
        topic: "Flower Structure & Pollination",
        explanation:
          "Cross-pollination is achieved by agents like wind, water, or animals; root pressure transports water in xylem, not pollen.",
      },
      {
        text: "What is the role of cotyledons in a seed such as gram (chana)?",
        options: [
          "They attract pollinators",
          "They store food for the growing embryo during germination",
          "They form the pollen tube",
          "They release oxygen into the soil",
        ],
        correct: "B",
        topic: "Seed, Fruit & Germination",
        explanation:
          "Cotyledons serve as food reserves that nourish the developing embryo (plumule and radicle) during germination until green leaves form.",
      },
      {
        text: "Why does sexual reproduction generate more variations than asexual reproduction?",
        options: [
          "Because sexual reproduction skips DNA copying",
          "Because it combines DNA from two different individuals, creating novel combinations of variations accumulated over generations",
          "Because it only occurs in bacteria",
          "Because meiosis doubles the chromosome count",
        ],
        correct: "B",
        topic: "Meiosis & Sexual Variation",
        explanation:
          "Combining DNA copies from two different parents brings together distinct variation histories into new combinations in every offspring.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b7-t3",
      slug: "class-10-science-ch7-human-reproduction-reproductive-health",
      title: "Reproduction: Human Reproductive System & Reproductive Health",
      difficulty: "Intermediate",
      durationMinutes: 25,
      description:
        "Topic-wise test covering puberty, male & female reproductive organs, placenta & gestation, menstruation, STDs, and contraception methods (NCERT Class 10 Science Ch 7).",
      topics: [
        "Male & Female Reproductive Organs",
        "Fertilisation, Placenta & Menstruation",
        "STDs & Reproductive Health",
        "Contraceptive Methods",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 7", "Reproduction", "Human Reproduction"],
    },
    [
      {
        text: "Why are the testes located outside the abdominal cavity in the scrotum?",
        options: [
          "To stay closer to the heart",
          "Because sperm formation requires a lower temperature than the normal body temperature",
          "To protect them from blood pressure",
          "To allow direct exposure to sunlight",
        ],
        correct: "B",
        topic: "Male & Female Reproductive Organs",
        explanation:
          "Sperm formation requires a temperature slightly lower than normal internal body temperature, so the testes are located outside the abdominal cavity in the scrotum.",
      },
      {
        text: "What is the role of the secretions from the prostate gland and seminal vesicles in the male reproductive system?",
        options: [
          "They produce testosterone hormone",
          "They add fluid so that sperms are in a liquid medium for easier transport and provide nutrition to the sperms",
          "They filter urine from the kidneys",
          "They destroy damaged sperms",
        ],
        correct: "B",
        topic: "Male & Female Reproductive Organs",
        explanation:
          "Along the vas deferens, the prostate and seminal vesicles add secretions that make transport of sperms easier and provide them with nutrition.",
      },
      {
        text: "In the human male, which tube forms a common passage for both sperms and urine?",
        options: [
          "Vas deferens",
          "Ureter",
          "Urethra",
          "Fallopian tube",
        ],
        correct: "C",
        topic: "Male & Female Reproductive Organs",
        explanation:
          "The vas deferens unites with a tube coming from the urinary bladder, making the urethra a common passage for both sperms and urine.",
      },
      {
        text: "Where does fertilisation of the human egg by a sperm normally take place?",
        options: [
          "Inside the ovary",
          "Inside the oviduct (fallopian tube)",
          "Inside the cervix",
          "Inside the vagina",
        ],
        correct: "B",
        topic: "Fertilisation, Placenta & Menstruation",
        explanation:
          "Sperms travel upwards through the vagina and uterus to reach the oviduct (fallopian tube), where they may encounter and fertilise the egg.",
      },
      {
        text: "How does the developing embryo obtain nutrition and oxygen from the mother's blood inside the uterus?",
        options: [
          "Through direct mixing of maternal and foetal blood without any membrane",
          "Through a special disc-like tissue called the placenta, which has villi on the embryo's side and blood spaces on the mother's side",
          "Through the oviduct cilia",
          "By swallowing amniotic fluid only",
        ],
        correct: "B",
        topic: "Fertilisation, Placenta & Menstruation",
        explanation:
          "The placenta is a disc embedded in the uterine wall containing villi on the embryo's side and blood spaces on the mother's side, providing a large surface area for glucose, oxygen, and waste exchange.",
      },
      {
        text: "What happens in the female reproductive system if the egg is NOT fertilised?",
        options: [
          "The egg develops into a placenta",
          "The thick, spongy lining of the uterus slowly breaks and comes out through the vagina as blood and mucous (menstruation, lasting ~2 to 8 days)",
          "The ovaries stop producing eggs permanently",
          "The fallopian tubes seal permanently",
        ],
        correct: "B",
        topic: "Fertilisation, Placenta & Menstruation",
        explanation:
          "Since fertilisation does not occur, the prepared uterine lining is not needed; it breaks down and exits through the vagina as blood and mucous in a monthly cycle (menstruation).",
      },
      {
        text: "Approximately how long does the development of the child inside the mother's body (gestation period) take in humans?",
        options: [
          "About 3 months",
          "About 6 months",
          "About 9 months",
          "About 14 months",
        ],
        correct: "C",
        topic: "Fertilisation, Placenta & Menstruation",
        explanation:
          "In humans, the development of the child inside the mother's body takes approximately nine months, after which rhythmic uterine muscle contractions lead to childbirth.",
      },
      {
        text: "Which of the following pairs correctly lists bacterial and viral Sexually Transmitted Diseases (STDs)?",
        options: [
          "Bacterial: HIV-AIDS, warts; Viral: gonorrhoea, syphilis",
          "Bacterial: gonorrhoea, syphilis; Viral: warts, HIV-AIDS",
          "Bacterial: malaria, dengue; Viral: cholera",
          "Both gonorrhoea and HIV-AIDS are fungal",
        ],
        correct: "B",
        topic: "STDs & Reproductive Health",
        explanation:
          "Gonorrhoea and syphilis are bacterial infections, whereas warts and HIV-AIDS are viral infections transmitted sexually.",
      },
      {
        text: "Which contraceptive method also helps prevent the transmission of Sexually Transmitted Diseases (STDs) like HIV-AIDS?",
        options: [
          "Oral contraceptive pills",
          "Copper-T (IUCD)",
          "Mechanical barrier such as a condom",
          "Surgical tubectomy",
        ],
        correct: "C",
        topic: "Contraceptive Methods",
        explanation:
          "Condoms create a mechanical barrier that prevents sperm from meeting the egg and also reduces the risk of transmitting STDs during sexual contact.",
      },
      {
        text: "How do oral contraceptive pills prevent pregnancy?",
        options: [
          "By physically blocking the vas deferens",
          "By changing the hormonal balance of the body so that eggs are not released and fertilisation cannot occur",
          "By killing sperms on the skin",
          "By cutting the fallopian tubes",
        ],
        correct: "B",
        topic: "Contraceptive Methods",
        explanation:
          "Oral pills alter hormonal balance so ovulation (release of eggs) does not occur; because they change hormonal balance, they can cause side-effects.",
      },
      {
        text: "Where is a Copper-T or loop placed to prevent pregnancy?",
        options: [
          "Inside the ovary",
          "Inside the uterus",
          "Inside the fallopian tube",
          "Inside the vas deferens",
        ],
        correct: "B",
        topic: "Contraceptive Methods",
        explanation:
          "Contraceptive devices such as the loop or Copper-T are placed in the uterus to prevent pregnancy (though they can cause side-effects due to irritation of the uterus).",
      },
      {
        text: "In surgical methods of contraception, which tubes are blocked in males and females respectively?",
        options: [
          "Urethra in males; Vagina in females",
          "Vas deferens in males; Fallopian tube (oviduct) in females",
          "Ureter in males; Cervix in females",
          "Seminal vesicle in males; Ovary in females",
        ],
        correct: "B",
        topic: "Contraceptive Methods",
        explanation:
          "If the vas deferens in the male is blocked (vasectomy), sperm transfer is prevented; if the fallopian tube in the female is blocked (tubectomy), the egg cannot reach the uterus.",
      },
      {
        text: "Why has the government banned prenatal sex determination in India?",
        options: [
          "Because ultrasound waves harm the placenta",
          "To prevent reckless female foeticide and maintain a healthy child sex ratio in society",
          "Because it causes diabetes in mothers",
          "To stop vaccination programmes",
        ],
        correct: "B",
        topic: "STDs & Reproductive Health",
        explanation:
          "Misuse of prenatal sex determination led to illegal sex-selective abortions (female foeticide), alarming declines in the female-male sex ratio; therefore it is prohibited by law.",
      },
      {
        text: "What dual role do the testes perform in the human male reproductive system?",
        options: [
          "Secreting insulin and filtering blood",
          "Producing germ-cells (sperms) and secreting the hormone testosterone",
          "Producing urine and oestrogen",
          "Storing bile and producing sperms",
        ],
        correct: "B",
        topic: "Male & Female Reproductive Organs",
        explanation:
          "Testes produce male germ-cells (sperms) and secrete testosterone, which regulates sperm formation and brings about puberty changes in boys.",
      },
      {
        text: "At birth, what is true about the eggs in a human female's ovaries?",
        options: [
          "No eggs are present until age 25",
          "The ovaries already contain thousands of immature eggs, which begin maturing one per month (alternating ovaries) after puberty",
          "Eggs are produced only after fertilisation",
          "Eggs are stored inside the uterus",
        ],
        correct: "B",
        topic: "Male & Female Reproductive Organs",
        explanation:
          "When a girl is born, the ovaries already contain thousands of immature eggs; on reaching puberty, some start maturing, and one egg is produced every month by one of the ovaries.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b7-ch",
      slug: "class-10-science-ch7-how-do-organisms-reproduce-complete-test",
      title: "Chapter 7 Complete Test: How do Organisms Reproduce?",
      difficulty: "Intermediate",
      durationMinutes: 35,
      description:
        "Comprehensive 25-question chapter test covering DNA copying, asexual modes, sexual reproduction in flowering plants, human reproduction, and reproductive health (NCERT Class 10 Science Ch 7).",
      topics: [
        "DNA Copying & Asexual Modes",
        "Vegetative Propagation & Spores",
        "Sexual Reproduction in Plants",
        "Human Reproduction & Contraception",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 7", "Reproduction", "Chapter Test"],
    },
    [
      {
        text: "Why are two cells formed after DNA copying similar but not necessarily absolutely identical?",
        options: [
          "Because DNA is never copied at all",
          "Because biochemical reactions of DNA copying are not 100% reliable, introducing slight variations each time",
          "Because mitochondria destroy half the DNA",
          "Because cell walls block mitosis",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Modes",
        explanation:
          "No biochemical reaction is absolutely reliable, so DNA copying inevitably introduces subtle variations in the daughter DNA copies.",
      },
      {
        text: "Which organism splits in a definite orientation during binary fission because it possesses a whip-like structure at one end?",
        options: [
          "Amoeba",
          "Leishmania",
          "Plasmodium",
          "Spirogyra",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Modes",
        explanation:
          "Leishmania (causative agent of kala-azar) has a whip-like flagellum at one end and undergoes binary fission in a definite orientation.",
      },
      {
        text: "Which statement correctly distinguishes regeneration in Planaria from true reproduction?",
        options: [
          "Planaria cannot regenerate if cut",
          "Regeneration is carried out by specialised cells that proliferate and differentiate, though most organisms do not depend on being cut up to reproduce",
          "Regeneration requires two parents",
          "Regeneration occurs only via spores",
        ],
        correct: "B",
        topic: "DNA Copying & Asexual Modes",
        explanation:
          "Hydra and Planaria can regenerate whole bodies from cut parts using specialised cells, though regeneration is not the same as normal reproduction since organisms don't rely on being cut.",
      },
      {
        text: "Which of the following is NOT an example of vegetative propagation?",
        options: [
          "Growing a new plant from a Bryophyllum leaf notch bud",
          "Growing sugarcane from stem cuttings",
          "Growing bread mould from spores in sporangia",
          "Growing rose by grafting",
        ],
        correct: "C",
        topic: "Vegetative Propagation & Spores",
        explanation:
          "Bread mould (Rhizopus) reproduces by spore formation, not vegetative propagation of higher plant parts.",
      },
      {
        text: "In tissue culture, how are roots and shoots induced from the undifferentiated callus?",
        options: [
          "By keeping the callus in plain distilled water",
          "By transferring the callus to another medium containing hormones for growth and differentiation",
          "By exposing the callus to high heat",
          "By pollinating the callus with wind",
        ],
        correct: "B",
        topic: "Vegetative Propagation & Spores",
        explanation:
          "The callus is transferred to a nutrient medium containing specific plant hormones that stimulate growth and differentiation into plantlets.",
      },
      {
        text: "Why is it important for a flower's stigma to be sticky or feathery?",
        options: [
          "To digest insects for nitrogen",
          "To effectively trap pollen grains during pollination",
          "To produce ovules directly",
          "To carry out geotropism",
        ],
        correct: "B",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "The terminal part of the pistil, the stigma, may be sticky to receive and hold pollen grains transferred during pollination.",
      },
      {
        text: "Which of the following flowers is bisexual?",
        options: [
          "Papaya",
          "Watermelon",
          "Hibiscus",
          "Cucumber",
        ],
        correct: "C",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "Hibiscus and mustard are bisexual flowers containing both stamens and pistil.",
      },
      {
        text: "Arrange the events of sexual reproduction in a flowering plant in the correct sequence:\n1. Zygote formation\n2. Pollination\n3. Pollen tube growth through style\n4. Seed and fruit development",
        options: [
          "2 -> 3 -> 1 -> 4",
          "3 -> 2 -> 1 -> 4",
          "1 -> 2 -> 3 -> 4",
          "2 -> 1 -> 3 -> 4",
        ],
        correct: "A",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "First pollination lands pollen on the stigma (2), then the pollen tube grows through the style to the ovule (3), fertilisation forms the zygote (1), and finally seed and fruit develop (4).",
      },
      {
        text: "In a germinating seed, what is the function of the radicle?",
        options: [
          "Forms the future shoot and leaves",
          "Forms the future root",
          "Stores starch only",
          "Forms the fruit wall",
        ],
        correct: "B",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "In the seed embryo, the radicle develops into the future root while the plumule develops into the future shoot.",
      },
      {
        text: "What is the purpose of meiosis during gamete formation?",
        options: [
          "To double the chromosome count before fertilisation",
          "To halve the chromosome count and DNA amount in gametes so that fusion restores the species' chromosome number",
          "To make all offspring clones of one parent",
          "To convert RNA into lipids",
        ],
        correct: "B",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "Meiosis reduces chromosome number by half in germ-cells so that fertilisation restores the normal diploid chromosome number.",
      },
      {
        text: "Which pair of glands in human males adds fluid and nutrition to sperms?",
        options: [
          "Thyroid and adrenal glands",
          "Prostate gland and seminal vesicles",
          "Pituitary and pancreas",
          "Salivary and sweat glands",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Prostate gland and seminal vesicles secrete fluid into the vas deferens for easier transport and nutrition of sperms.",
      },
      {
        text: "Why is the scrotum located outside the main abdominal cavity?",
        options: [
          "Sperm formation requires a lower temperature than normal body temperature",
          "Sperm formation requires a higher temperature than 40 degrees C",
          "Testosterone cannot be secreted inside the abdomen",
          "To connect directly to the kidneys",
        ],
        correct: "A",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Spermatogenesis requires a temperature slightly lower than internal body temperature, provided by the scrotum.",
      },
      {
        text: "In human females, the egg is carried from the ovary to the womb through which structure?",
        options: [
          "Cervix",
          "Oviduct (fallopian tube)",
          "Urethra",
          "Vas deferens",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "The egg released by the ovary is carried into the womb (uterus) through a thin oviduct or fallopian tube.",
      },
      {
        text: "Where does the fertilised egg (zygote) start dividing and get implanted in the female body?",
        options: [
          "Ovary",
          "Lining of the uterus",
          "Vagina",
          "Urethra",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "After fertilisation in the oviduct, the zygote divides into an embryo and gets implanted in the thickened lining of the uterus.",
      },
      {
        text: "Which feature of the placenta increases the surface area for exchange of glucose, oxygen, and waste between mother and embryo?",
        options: [
          "Cilia on the cervix",
          "Villi on the embryo's side embedded in maternal blood spaces",
          "Cartilage rings",
          "Flagella on red blood cells",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "The placenta contains villi on the embryo's side of the tissue and blood spaces on the mother's side, creating a large surface area for nutrient and waste exchange.",
      },
      {
        text: "Why does the lining of the uterus become thick and spongy every month?",
        options: [
          "To digest leftover food",
          "To prepare for receiving and nourishing a fertilised egg (embryo)",
          "To produce testosterone",
          "To block sperm entry",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "The uterus prepares itself every month by making its lining thick and spongy with rich blood supply to nourish a potential embryo.",
      },
      {
        text: "Which of the following STDs is caused by a virus?",
        options: [
          "Gonorrhoea",
          "Syphilis",
          "HIV-AIDS",
          "Typhoid",
        ],
        correct: "C",
        topic: "Human Reproduction & Contraception",
        explanation:
          "HIV-AIDS and genital warts are viral STDs, whereas gonorrhoea and syphilis are bacterial STDs.",
      },
      {
        text: "Which contraceptive method works by preventing ovulation through hormonal changes?",
        options: [
          "Condom",
          "Oral contraceptive pills",
          "Copper-T",
          "Vasectomy",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Oral pills change the hormonal balance so eggs are not released from the ovary.",
      },
      {
        text: "If a woman uses Copper-T as a contraceptive, which of the following is true?",
        options: [
          "It prevents STDs completely like a condom",
          "It is placed in the uterus to prevent pregnancy, though it does not protect against STDs",
          "It is a surgical procedure on the oviduct",
          "It stops menstruation forever",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Copper-T is an intrauterine device placed in the uterus to prevent pregnancy; unlike condoms, it does not provide a barrier against STDs.",
      },
      {
        text: "What is the basic principle behind surgical contraception (vasectomy and tubectomy)?",
        options: [
          "Destroying all germ-cells with radiation",
          "Creating a block in the vas deferens or fallopian tube so gametes cannot meet",
          "Removing the pituitary gland",
          "Changing blood sugar levels",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "Surgical blocking of the vas deferens prevents sperm transfer, and blocking the fallopian tube prevents the egg from reaching the uterus, preventing fertilisation.",
      },
      {
        text: "Which of the following is a unisexual flower?",
        options: [
          "Mustard",
          "Hibiscus",
          "Watermelon",
          "Pea",
        ],
        correct: "C",
        topic: "Sexual Reproduction in Plants",
        explanation:
          "Watermelon and papaya bear unisexual flowers (either stamens or pistil).",
      },
      {
        text: "Which organism reproduces by budding as well as regeneration?",
        options: [
          "Hydra",
          "Amoeba",
          "Spirogyra",
          "Plasmodium",
        ],
        correct: "A",
        topic: "DNA Copying & Asexual Modes",
        explanation:
          "Hydra uses regenerative cells for reproduction in the process of budding, and can also regenerate from cut pieces.",
      },
      {
        text: "Which part of the male reproductive system produces sperms?",
        options: [
          "Prostate gland",
          "Seminal vesicle",
          "Testis",
          "Urethra",
        ],
        correct: "C",
        topic: "Human Reproduction & Contraception",
        explanation:
          "The formation of germ-cells or sperms takes place in the testes.",
      },
      {
        text: "Why is it important to maintain a healthy male-female sex ratio in society?",
        options: [
          "Because females produce more carbon dioxide",
          "For a healthy society, reckless female foeticide must be prevented and both sexes must be valued equally",
          "Because only males can vote",
          "Because prenatal sex determination cures STDs",
        ],
        correct: "B",
        topic: "Human Reproduction & Contraception",
        explanation:
          "For a healthy society, the female-male sex ratio must be maintained by prohibiting prenatal sex determination and female foeticide.",
      },
      {
        text: "In Rhizopus, where are the spores actually formed?",
        options: [
          "Along the leaf margins",
          "Inside the blob-on-a-stick sporangia",
          "Inside root hairs",
          "Inside the pollen tube",
        ],
        correct: "B",
        topic: "Vegetative Propagation & Spores",
        explanation:
          "The tiny blob-on-a-stick structures in Rhizopus are sporangia, which contain cells or spores that can develop into new Rhizopus individuals.",
      },
    ]
  ),
];
