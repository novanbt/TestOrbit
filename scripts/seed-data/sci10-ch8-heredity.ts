import { buildSeedEntry, type SeedTestEntry } from "./types";

export const SCI10_CH8_TESTS: SeedTestEntry[] = [
  buildSeedEntry(
    {
      id: "sci10-b8-t1",
      slug: "class-10-science-ch8-variations-inherited-traits-mendel-monohybrid",
      title: "Heredity: Variations, Inherited Traits & Mendel's Monohybrid Cross",
      difficulty: "Beginner",
      durationMinutes: 20,
      description:
        "Topic-wise test covering accumulation of variations during reproduction, inherited traits (free vs attached earlobes), and Mendel's monohybrid cross in garden pea (NCERT Class 10 Science Ch 8).",
      topics: [
        "Accumulation of Variations",
        "Inherited Traits",
        "Mendel's Monohybrid Cross",
        "Dominant & Recessive Traits",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 8", "Heredity", "Monohybrid Cross"],
    },
    [
      {
        text: "Why are variations produced more abundantly in sexually reproducing organisms than in asexually reproducing organisms like sugarcane?",
        options: [
          "Asexually reproducing organisms do not copy DNA",
          "Sexual reproduction combines DNA from two different individuals, creating new combinations, whereas asexual reproduction relies only on minor DNA copying inaccuracies",
          "Asexual reproduction occurs only in dead cells",
          "Sexual reproduction skips meiosis",
        ],
        correct: "B",
        topic: "Accumulation of Variations",
        explanation:
          "In asexual reproduction (like bacteria or sugarcane), only minor inaccuracies during DNA copying cause small variations. Sexual reproduction maximises variation by combining DNA from two parents.",
      },
      {
        text: "If a bacterium divides and produces two bacteria, which in turn divide to produce four bacteria, how do variations accumulate across generations?",
        options: [
          "All four bacteria are 100% identical with zero differences",
          "Each generation inherits the differences from the previous generation plus newly created DNA copying differences",
          "Variations are erased in every second generation",
          "Only the parent bacterium survives",
        ],
        correct: "B",
        topic: "Accumulation of Variations",
        explanation:
          "Each successive generation inherits variations from the previous generation along with new variations arising during DNA copying.",
      },
      {
        text: "If a trait A exists in 10% of a population of an asexually reproducing species and a trait B exists in 60% of the same population, which trait is likely to have arisen earlier?",
        options: [
          "Trait A",
          "Trait B",
          "Both arose at the exact same time",
          "Neither can be inherited",
        ],
        correct: "B",
        topic: "Accumulation of Variations",
        explanation:
          "In an asexually reproducing population, identical copies are made with minor variations; a trait present in 60% of the population has had more generations to spread and therefore likely arose earlier than one in 10%.",
      },
      {
        text: "Which human trait is studied in NCERT Class 10 as a classic example of two contrasting inherited variants?",
        options: [
          "Number of fingers",
          "Free versus attached earlobes",
          "Language spoken at home",
          "Scar on the knee",
        ],
        correct: "B",
        topic: "Inherited Traits",
        explanation:
          "The lowest part of the ear (earlobe) is closely attached to the side of the head in some people and free in others — free and attached earlobes are two contrasting inherited variants.",
      },
      {
        text: "Why did Gregor Johann Mendel choose garden pea (Pisum sativum) for his experiments on inheritance?",
        options: [
          "Pea plants take 10 years to produce seeds",
          "Pea plants have clear, easily observable contrasting traits (tall/short, round/wrinkled seeds), short life cycle, and can be self- or cross-pollinated",
          "Pea plants reproduce only by budding",
          "Pea plants have no chromosomes",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "Garden pea has distinct contrasting visible characters, short generation time, and naturally self-pollinates while also allowing controlled cross-pollination.",
      },
      {
        text: "When Mendel crossed a pure tall pea plant (TT) with a pure dwarf/short pea plant (tt), what did all the F1 progeny look like?",
        options: [
          "Medium-height plants",
          "All tall plants (Tt)",
          "Half tall and half short plants",
          "All short plants",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "All F1 plants were tall (Tt), showing no medium-height blending; only one of the parental traits (tallness) was expressed in F1.",
      },
      {
        text: "What phenotypic ratio did Mendel observe in the F2 generation when F1 tall pea plants (Tt) were self-pollinated?",
        options: [
          "1 Tall : 1 Short",
          "3 Tall : 1 Short",
          "2 Tall : 1 Short",
          "9 Tall : 3 Short",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "Self-pollination of F1 (Tt × Tt) produced TT, Tt, Tt, and tt in the F2 generation, giving a 3:1 phenotypic ratio of tall to short plants.",
      },
      {
        text: "What is the genotypic ratio in the F2 generation of Mendel's monohybrid cross (Tt × Tt)?",
        options: [
          "3 : 1",
          "1 TT : 2 Tt : 1 tt",
          "9 : 3 : 3 : 1",
          "1 : 1",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "The F2 genotypes occur in the ratio 1 TT (pure tall) : 2 Tt (hybrid tall) : 1 tt (pure short).",
      },
      {
        text: "In Mendel's experiments, why was a single copy of 'T' enough to make a pea plant tall, whereas two copies of 't' were needed for shortness?",
        options: [
          "'T' is a recessive trait and 't' is dominant",
          "'T' is a dominant trait and 't' is a recessive trait",
          "Short plants have no genes for height",
          "Tall plants receive DNA from only one parent",
        ],
        correct: "B",
        topic: "Dominant & Recessive Traits",
        explanation:
          "Traits like 'T' (tallness) are dominant — a single copy suffices for expression; traits like 't' (shortness) are recessive and require two copies (tt) to be expressed.",
      },
      {
        text: "In the F1 generation (Tt) of Mendel's cross, why were the F1 plants NOT genetically identical to the pure tall (TT) parent even though they looked equally tall?",
        options: [
          "Because F1 plants carry both 'T' and 't' alleles, and can pass 't' to their F2 offspring",
          "Because F1 plants have three sets of chromosomes",
          "Because F1 plants lost their height gene",
          "Because F1 plants cannot reproduce",
        ],
        correct: "A",
        topic: "Dominant & Recessive Traits",
        explanation:
          "F1 plants (Tt) carry one copy of 'T' and one copy of 't'; when selfed, one-quarter of F2 progeny are short (tt), proving the 't' trait was inherited without being expressed in F1.",
      },
      {
        text: "Which of the following statements is true regarding the rules of inheritance in sexually reproducing organisms?",
        options: [
          "Only the mother contributes DNA to the child",
          "Both the father and the mother contribute practically equal amounts of genetic material to the child, so each trait has two versions",
          "Only the father's traits can ever be dominant",
          "Traits from grandparents are never inherited",
        ],
        correct: "B",
        topic: "Inherited Traits",
        explanation:
          "Both mother and father contribute practically equal amounts of genetic material, meaning each trait in the child is influenced by both paternal and maternal DNA.",
      },
      {
        text: "A Mendelian experiment consisted of breeding tall pea plants bearing violet flowers with short pea plants bearing white flowers. All F1 progeny bore violet flowers, but almost half of them were short. What was the genetic makeup of the tall parent?",
        options: [
          "TTWW",
          "TTww",
          "TtWW",
          "TtWw",
        ],
        correct: "C",
        topic: "Dominant & Recessive Traits",
        explanation:
          "Since all F1 plants had violet flowers, the tall parent must be homozygous dominant for flower colour (WW). Since half of F1 were short (when crossed with short white ttww), the tall parent must be heterozygous for height (Tt). Hence TtWW.",
      },
      {
        text: "If a round, green seeded pea plant (RRyy) is crossed with a wrinkled, yellow seeded pea plant (rrYY), what will the seeds produced in the F1 generation look like?",
        options: [
          "Wrinkled and green",
          "Round and yellow (RrYy)",
          "Wrinkled and yellow",
          "Round and green",
        ],
        correct: "B",
        topic: "Dominant & Recessive Traits",
        explanation:
          "Round (R) is dominant over wrinkled (r), and yellow (Y) is dominant over green (y). The F1 hybrid (RrYy) expresses both dominant traits: round and yellow.",
      },
      {
        text: "What does the survival of certain variants in a population due to environmental changes demonstrate?",
        options: [
          "Variations never affect survival",
          "Creation of variations in a species promotes survival in changing environments",
          "Only identical clones survive temperature shifts",
          "Asexual organisms never mutate",
        ],
        correct: "B",
        topic: "Accumulation of Variations",
        explanation:
          "Depending on the nature of variations, different individuals have different advantages (e.g. heat tolerance in bacteria), promoting survival of the species.",
      },
      {
        text: "Which genotype represents a homozygous recessive pea plant for height?",
        options: [
          "TT",
          "Tt",
          "tt",
          "TY",
        ],
        correct: "C",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "Homozygous recessive has two identical recessive alleles: tt (short/dwarf).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b8-t2",
      slug: "class-10-science-ch8-dihybrid-cross-gene-expression",
      title: "Heredity: Dihybrid Cross, Independent Inheritance & Trait Expression",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering Mendel's dihybrid cross (9:3:3:1), independent inheritance of two traits, and how cellular DNA/genes control trait expression via proteins and enzymes.",
      topics: [
        "Mendel's Dihybrid Cross",
        "Independent Inheritance",
        "Gene to Protein Expression",
        "Chromosomes & Gamete Formation",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 8", "Heredity", "Dihybrid Cross"],
    },
    [
      {
        text: "In Mendel's dihybrid cross between pea plants with round yellow seeds (RRYY) and wrinkled green seeds (rryy), what phenotypic ratio was observed in the F2 generation?",
        options: [
          "3 : 1",
          "1 : 2 : 1",
          "9 : 3 : 3 : 1",
          "1 : 1 : 1 : 1",
        ],
        correct: "C",
        topic: "Mendel's Dihybrid Cross",
        explanation:
          "Self-pollination of F1 (RrYy) yields F2 phenotypes in the ratio 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green.",
      },
      {
        text: "In the F2 generation of a dihybrid cross (RRYY × rryy), which NEW combinations of traits appeared that were not present in the original parents?",
        options: [
          "Round yellow and wrinkled green",
          "Round green and wrinkled yellow",
          "Tall and short only",
          "Violet and white",
        ],
        correct: "B",
        topic: "Mendel's Dihybrid Cross",
        explanation:
          "The original parents were round yellow and wrinkled green; F2 produced new recombinant phenotypes — round green and wrinkled yellow — proving independent inheritance.",
      },
      {
        text: "What did Mendel conclude from the appearance of round green and wrinkled yellow seeds in the F2 generation of a dihybrid cross?",
        options: [
          "Seed shape and seed colour are permanently linked together",
          "The tall/short trait and the round/wrinkled (or shape and colour) traits are independently inherited",
          "Recessive traits disappear forever in F1",
          "Only maternal traits are passed to F2",
        ],
        correct: "B",
        topic: "Independent Inheritance",
        explanation:
          "Appearance of new combinations in F2 shows that different pairs of traits (e.g. seed shape and seed colour) are inherited independently of each other.",
      },
      {
        text: "How does cellular DNA control a physical trait like plant height in pea plants?",
        options: [
          "DNA directly stretches the stem mechanically",
          "A gene (section of DNA) provides information to make a protein/enzyme; an efficient enzyme produces more growth hormone, making the plant tall",
          "DNA dissolves into soil water",
          "DNA turns into chlorophyll molecules directly",
        ],
        correct: "B",
        topic: "Gene to Protein Expression",
        explanation:
          "Genes are stretches of DNA coding for proteins/enzymes. If an enzyme responsible for producing a plant growth hormone works efficiently, more hormone is made and the plant grows tall; an altered gene produces a less efficient enzyme, making the plant short.",
      },
      {
        text: "Why is each gene set present NOT as a single long thread of DNA, but as separate independent pieces called chromosomes?",
        options: [
          "So that traits cannot be inherited",
          "So that during germ-cell formation (meiosis), each cell can take one chromosome from each pair, ensuring independent inheritance and restoring the chromosome number upon fertilisation",
          "Because RNA cannot fit inside the nucleus",
          "To prevent proteins from being synthesised",
        ],
        correct: "B",
        topic: "Chromosomes & Gamete Formation",
        explanation:
          "Organising DNA into pairs of chromosomes allows germ-cells to receive one chromosome from each pair independently; fusion of male and female gametes restores the normal paired chromosome count.",
      },
      {
        text: "If an F1 dihybrid pea plant (RrYy) forms gametes, how many genetically different types of gametes can it produce?",
        options: [
          "1 (RrYy)",
          "2 (RY and ry)",
          "4 (RY, Ry, rY, ry)",
          "8",
        ],
        correct: "C",
        topic: "Independent Inheritance",
        explanation:
          "Because R/r and Y/y assort independently, RrYy produces four equal types of gametes: RY, Ry, rY, and ry.",
      },
      {
        text: "Out of 1600 F2 seeds obtained in Mendel's dihybrid cross (RRYY × rryy), approximately how many seeds would be expected to be wrinkled and green?",
        options: [
          "900",
          "300",
          "100",
          "400",
        ],
        correct: "C",
        topic: "Mendel's Dihybrid Cross",
        explanation:
          "Wrinkled green (rryy) represents 1/16 of the F2 progeny. 1/16 × 1600 = 100 seeds.",
      },
      {
        text: "Out of 1600 F2 seeds in Mendel's dihybrid cross (RRYY × rryy), approximately how many seeds would be expected to be round and yellow?",
        options: [
          "900",
          "300",
          "100",
          "800",
        ],
        correct: "A",
        topic: "Mendel's Dihybrid Cross",
        explanation:
          "Round yellow represents 9/16 of the F2 progeny. 9/16 × 1600 = 900 seeds.",
      },
      {
        text: "What is a gene according to NCERT Class 10 Heredity?",
        options: [
          "A type of carbohydrate in the cytoplasm",
          "A section of DNA that provides information for making one protein",
          "A hormone secreted by the pituitary gland",
          "A cell wall pore in plants",
        ],
        correct: "B",
        topic: "Gene to Protein Expression",
        explanation:
          "A section of DNA that provides information for one protein is called the gene for that protein.",
      },
      {
        text: "If an alteration occurs in the gene for a hormone-synthesising enzyme such that the enzyme becomes less efficient, what happens to the plant trait?",
        options: [
          "The plant becomes taller than normal",
          "Less hormone is produced and the plant will be short (recessive phenotype)",
          "The plant stops photosynthesis completely",
          "The plant turns into a fungus",
        ],
        correct: "B",
        topic: "Gene to Protein Expression",
        explanation:
          "If the gene has an alteration that makes the enzyme less efficient, the amount of hormone will be less and the plant will be short.",
      },
      {
        text: "How many copies of each chromosome are present in a normal body (somatic) cell of a sexually reproducing organism versus a germ-cell (gamete)?",
        options: [
          "One copy in body cells; two copies in gametes",
          "Two copies (one from each parent) in body cells; one copy in gametes",
          "Four copies in body cells; two copies in gametes",
          "Zero copies in gametes",
        ],
        correct: "B",
        topic: "Chromosomes & Gamete Formation",
        explanation:
          "Sexually reproducing organisms have two copies of genes/chromosomes for each trait in body cells, and gametes take only one chromosome from each pair.",
      },
      {
        text: "Which statement accurately describes the mechanism of heredity?",
        options: [
          "Parents pass traits directly as miniature organs into gametes",
          "Both parents contribute genes/chromosomes equally, and their combined expression via proteins determines the progeny's traits",
          "Only dominant genes exist in gametes",
          "Environment alone decides blood group",
        ],
        correct: "B",
        topic: "Gene to Protein Expression",
        explanation:
          "Both parents contribute one gene set each via chromosomes in gametes, and DNA-coded proteins/enzymes express the traits.",
      },
      {
        text: "In a dihybrid cross, what is the genotype of a plant that is heterozygous for both seed shape (round) and seed colour (yellow)?",
        options: [
          "RRYY",
          "rryy",
          "RrYy",
          "Rryy",
        ],
        correct: "C",
        topic: "Mendel's Dihybrid Cross",
        explanation:
          "Heterozygous for both traits means carrying one dominant and one recessive allele for each: RrYy.",
      },
      {
        text: "Why is stability of DNA of the species maintained across generations despite sexual reproduction?",
        options: [
          "Because gametes undergo meiosis to halve chromosomes before fusion restores the paired state",
          "Because fertilisation deletes half the chromosomes",
          "Because only somatic cells fuse",
          "Because DNA is replaced by RNA",
        ],
        correct: "A",
        topic: "Chromosomes & Gamete Formation",
        explanation:
          "Gametes receive one chromosome from each pair, and when two gametes fuse, the normal number of chromosomes is restored, ensuring stability of DNA.",
      },
      {
        text: "If a cross is made between two plants with genotypes Rryy and rrYy, which of the following offspring phenotypes is possible?",
        options: [
          "Only round yellow",
          "Round yellow, round green, wrinkled yellow, and wrinkled green",
          "Only wrinkled green",
          "Only tall violet",
        ],
        correct: "B",
        topic: "Independent Inheritance",
        explanation:
          "Rryy produces Ry and ry gametes; rrYy produces rY and ry gametes. Their combinations yield RrYy (round yellow), Rryy (round green), rrYy (wrinkled yellow), and rryy (wrinkled green).",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b8-t3",
      slug: "class-10-science-ch8-sex-determination-blood-groups",
      title: "Heredity: Sex Determination & Human Inheritance Patterns",
      difficulty: "Intermediate",
      durationMinutes: 20,
      description:
        "Topic-wise test covering environmental vs genetic sex determination, human sex chromosomes (XX/XY), probability of male/female child, and blood group inheritance problems (NCERT Class 10 Science Ch 8).",
      topics: [
        "Environmental Sex Determination",
        "Human Sex Chromosomes (XX & XY)",
        "Probability & Pedigree Logic",
        "Blood Group & Trait Problems",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 8", "Heredity", "Sex Determination"],
    },
    [
      {
        text: "In some reptiles (such as turtles and crocodiles), what determines whether a fertilised egg develops into a male or a female?",
        options: [
          "Presence of a Y chromosome",
          "The temperature at which fertilised eggs are kept",
          "Amount of sunlight falling on the parents",
          "Number of blood cells in the egg",
        ],
        correct: "B",
        topic: "Environmental Sex Determination",
        explanation:
          "In a few reptiles, the temperature at which fertilised eggs are incubated determines whether the animals developing in the eggs will be male or female.",
      },
      {
        text: "Which animal can change its sex during its lifetime, indicating that sex is not always genetically determined in all species?",
        options: [
          "Human",
          "Snail",
          "Garden pea",
          "Tiger",
        ],
        correct: "B",
        topic: "Environmental Sex Determination",
        explanation:
          "In snails, individuals can change sex, showing that sex determination is not genetically fixed in every animal species.",
      },
      {
        text: "In human beings, how many pairs of chromosomes are present in a normal body cell, and how many of them are sex chromosomes?",
        options: [
          "22 pairs total; 1 pair sex chromosomes",
          "23 pairs total; 1 pair (the 23rd pair) is sex chromosomes",
          "46 pairs total; 2 pairs sex chromosomes",
          "20 pairs total; 2 pairs sex chromosomes",
        ],
        correct: "B",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "Humans have 23 pairs of chromosomes: 22 pairs are autosomes (matching pairs), and 1 pair (the 23rd pair) is the sex chromosomes.",
      },
      {
        text: "What is the sex chromosome combination in human females and human males respectively?",
        options: [
          "XY in females; XX in males",
          "XX in females; XY in males",
          "YY in females; XX in males",
          "XO in females; XY in males",
        ],
        correct: "B",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "Women have a perfect pair of sex chromosomes (XX), whereas men have a mismatched pair (XY) in which Y is shorter than X.",
      },
      {
        text: "Why is the father (and not the mother) genetically responsible for determining the biological sex of a human child?",
        options: [
          "Because the mother contributes Y chromosomes",
          "Because all eggs carry an X chromosome, whereas half the sperms carry an X chromosome and half carry a Y chromosome",
          "Because male gametes have twice as many chromosomes",
          "Because the mother has no sex chromosomes",
        ],
        correct: "B",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "All children inherit an X chromosome from their mother. Whether the child is a girl (XX) or a boy (XY) depends on whether the fertilising sperm from the father carries X or Y.",
      },
      {
        text: "What is the probability that a human couple's fourth child will be a boy, given that their first three children are girls?",
        options: [
          "0%",
          "25%",
          "50%",
          "75%",
        ],
        correct: "C",
        topic: "Probability & Pedigree Logic",
        explanation:
          "Each fertilisation is an independent event with a 50% chance of an X-bearing sperm (XX girl) and 50% chance of a Y-bearing sperm (XY boy).",
      },
      {
        text: "A man with blood group A marries a woman with blood group O and their daughter has blood group O. Is this information enough to tell you which of the traits — blood group A or O — is dominant?",
        options: [
          "Yes, blood group O must be dominant",
          "No, because if blood group A is dominant (father AO) and O is recessive (mother OO), a daughter can be OO; conversely if O were dominant, she could also be O",
          "Yes, blood group A is always X-linked",
          "No, because blood groups are not inherited",
        ],
        correct: "B",
        topic: "Blood Group & Trait Problems",
        explanation:
          "As noted in NCERT Ch 8, this information alone is insufficient: if A is dominant (father heterozygous I^A i, mother ii), the daughter can get 'i' from both and be blood group O; alternatively, even without knowing dominance from this single cross, one cannot definitively prove which is dominant from this pedigree alone.",
      },
      {
        text: "In humans, how many chromosomes are present in a single human sperm or egg cell?",
        options: [
          "46",
          "23",
          "22",
          "44",
        ],
        correct: "B",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "Human gametes (sperms and eggs) are haploid and contain 23 chromosomes (22 autosomes + 1 sex chromosome).",
      },
      {
        text: "Which statement about the Y chromosome in humans is correct?",
        options: [
          "It is larger than the X chromosome",
          "It is normal-sized and identical to X",
          "It is shorter than the X chromosome and present only in males",
          "It is present in both males and females",
        ],
        correct: "C",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "In human males (XY), one sex chromosome is a normal-sized X while the other is a short Y chromosome.",
      },
      {
        text: "Why is blaming a woman for giving birth to daughters scientifically baseless?",
        options: [
          "Because women produce both X and Y eggs",
          "Because women always contribute an X chromosome, and the sex of the child is determined solely by whether the father's sperm contributes X or Y (50:50 chance)",
          "Because temperature in the womb decides human sex",
          "Because chromosomes are not involved in human reproduction",
        ],
        correct: "B",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "Scientifically, all eggs carry X, while sperms carry either X or Y; thus the father's gamete determines whether the zygote is XX or XY.",
      },
      {
        text: "Which of the following is an example of an inherited trait rather than an acquired trait?",
        options: [
          "Knowledge of swimming",
          "Scar on the forehead from a fall",
          "Attached earlobes",
          "Large muscles from weightlifting",
        ],
        correct: "C",
        topic: "Blood Group & Trait Problems",
        explanation:
          "Attached earlobes are controlled by genes in DNA and passed to offspring, whereas skills, scars, and body-building muscles are acquired during a lifetime.",
      },
      {
        text: "If a child has free earlobes (dominant) and both parents have attached earlobes (recessive), what would we normally expect in genetics?",
        options: [
          "Both parents being homozygous recessive (ee × ee) can only produce children with attached earlobes (ee)",
          "The child must have received two dominant alleles from attached-earlobe parents",
          "Earlobes are determined by temperature",
          "Attached earlobes are dominant over free earlobes",
        ],
        correct: "A",
        topic: "Blood Group & Trait Problems",
        explanation:
          "If attached earlobes are recessive (ee), two parents with attached earlobes carry only 'e' alleles and would produce children with attached earlobes.",
      },
      {
        text: "What happens when a sperm carrying an X chromosome fertilises a human egg?",
        options: [
          "The zygote has XY and develops into a male",
          "The zygote has XX and develops into a female",
          "The zygote has YY and cannot survive",
          "The zygote has 23 chromosomes total",
        ],
        correct: "B",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "An X-bearing sperm + an X-bearing egg gives an XX zygote, which develops into a girl.",
      },
      {
        text: "What happens when a sperm carrying a Y chromosome fertilises a human egg?",
        options: [
          "The zygote has XX and develops into a female",
          "The zygote has XY and develops into a male",
          "The zygote has 45 chromosomes",
          "The zygote becomes a hermaphrodite snail",
        ],
        correct: "B",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "A Y-bearing sperm + an X-bearing egg gives an XY zygote, which develops into a boy.",
      },
      {
        text: "In humans, all 22 pairs of autosomes are:",
        options: [
          "Mismatched in males and matched in females",
          "Matched pairs (one maternal and one paternal copy of similar size and gene loci) in both males and females",
          "Present only in females",
          "Absent in gametes",
        ],
        correct: "B",
        topic: "Human Sex Chromosomes (XX & XY)",
        explanation:
          "Most human chromosomes (22 pairs) have a maternal and a paternal copy that are matched pairs; only the 23rd pair (sex chromosomes) is mismatched (XY) in males.",
      },
    ]
  ),

  buildSeedEntry(
    {
      id: "sci10-b8-ch",
      slug: "class-10-science-ch8-heredity-complete-test",
      title: "Chapter 8 Complete Test: Heredity",
      difficulty: "Intermediate",
      durationMinutes: 35,
      description:
        "Comprehensive 25-question chapter test covering variation accumulation, inherited traits, Mendel's monohybrid & dihybrid crosses, gene-to-protein expression, and sex determination (NCERT Class 10 Science Ch 8).",
      topics: [
        "Variations & Inherited Traits",
        "Mendel's Monohybrid Cross",
        "Dihybrid Cross & Gene Expression",
        "Sex Determination in Humans & Animals",
      ],
      tags: ["Class 10", "Science", "Biology", "Chapter 8", "Heredity", "Chapter Test"],
    },
    [
      {
        text: "Which process creates the largest amount of variation among offspring?",
        options: [
          "Binary fission in Amoeba",
          "Vegetative propagation in sugarcane",
          "Sexual reproduction",
          "Budding in Hydra",
        ],
        correct: "C",
        topic: "Variations & Inherited Traits",
        explanation:
          "Sexual reproduction combines DNA from two different individuals, generating much greater variation than asexual modes.",
      },
      {
        text: "In an asexually reproducing species, trait X is found in 10% of the population and trait Y is found in 60% of the population. Which trait likely arose earlier?",
        options: [
          "Trait X",
          "Trait Y",
          "Both arose simultaneously",
          "Cannot be inferred",
        ],
        correct: "B",
        topic: "Variations & Inherited Traits",
        explanation:
          "Trait Y is present in a much larger fraction (60%) of the asexually reproducing population, indicating it arose earlier and spread over more generations.",
      },
      {
        text: "Why do all variations in a species NOT have equal chances of surviving in the environment?",
        options: [
          "Because variations are never inherited",
          "Because depending on the nature of the variation, different individuals gain different survival advantages in their niche (e.g., heat tolerance)",
          "Because DNA is identical in all individuals",
          "Because recessive traits are always fatal",
        ],
        correct: "B",
        topic: "Variations & Inherited Traits",
        explanation:
          "Environmental selection favours individuals with advantageous variations while others may not survive environmental changes.",
      },
      {
        text: "What did Mendel observe when he crossed pure tall (TT) pea plants with pure short (tt) pea plants in the F1 generation?",
        options: [
          "All plants were medium height",
          "All plants were tall",
          "75% were tall and 25% were short",
          "50% were tall and 50% were short",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "In F1, all plants were tall (Tt), showing complete dominance of tallness over shortness.",
      },
      {
        text: "When F1 tall plants (Tt) were self-pollinated, what fraction of F2 plants were short (tt)?",
        options: [
          "None (0%)",
          "One-fourth (25%)",
          "Half (50%)",
          "Three-fourths (75%)",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "Self-pollination of Tt × Tt gives 1 TT : 2 Tt : 1 tt, so 1/4 (25%) of F2 plants are short.",
      },
      {
        text: "Which genotypes in the F2 generation of a monohybrid cross (Tt × Tt) are phenotypically tall?",
        options: [
          "Only TT",
          "Both TT and Tt",
          "Only tt",
          "Both Tt and tt",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "Because 'T' is dominant, both homozygous (TT) and heterozygous (Tt) plants are phenotypically tall.",
      },
      {
        text: "What is the genotypic ratio of the F2 generation in Mendel's monohybrid cross?",
        options: [
          "3 : 1",
          "1 : 2 : 1",
          "9 : 3 : 3 : 1",
          "2 : 1",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "The F2 genotypes are in the ratio 1 TT : 2 Tt : 1 tt.",
      },
      {
        text: "In Mendel's dihybrid cross (RRYY × rryy), what are the F1 gametes and the F2 phenotypic ratio?",
        options: [
          "Gametes: RY, ry; F2 ratio: 3:1",
          "Gametes: RY, Ry, rY, ry; F2 ratio: 9:3:3:1",
          "Gametes: RR, YY; F2 ratio: 1:2:1",
          "Gametes: Rr, Yy; F2 ratio: 1:1",
        ],
        correct: "B",
        topic: "Dihybrid Cross & Gene Expression",
        explanation:
          "F1 (RrYy) forms four types of gametes (RY, Ry, rY, ry), producing an F2 phenotypic ratio of 9:3:3:1.",
      },
      {
        text: "In a dihybrid cross between round yellow (RRYY) and wrinkled green (rryy) pea plants, the appearance of round green and wrinkled yellow seeds in F2 proves:",
        options: [
          "Blending inheritance",
          "Independent inheritance of two different traits",
          "Environmental sex determination",
          "Vegetative propagation",
        ],
        correct: "B",
        topic: "Dihybrid Cross & Gene Expression",
        explanation:
          "New recombinant phenotypes (round green and wrinkled yellow) in F2 show that seed shape and seed colour are inherited independently.",
      },
      {
        text: "How do genes control characteristics or traits in an organism?",
        options: [
          "By directly becoming bones and leaves",
          "By encoding proteins/enzymes that synthesise hormones or cellular products responsible for the trait",
          "By changing the incubation temperature",
          "By eliminating chromosomes",
        ],
        correct: "B",
        topic: "Dihybrid Cross & Gene Expression",
        explanation:
          "Genes are stretches of DNA specifying proteins; enzymes encoded by genes regulate biochemical pathways (e.g., hormone synthesis) that express traits.",
      },
      {
        text: "Why does each germ-cell (gamete) have only one chromosome from each pair?",
        options: [
          "Because the other chromosome is digested",
          "Because during gamete formation (meiosis), chromosome pairs separate so that fertilisation restores the paired diploid number",
          "Because gametes do not have nuclei",
          "Because only plants have paired chromosomes",
        ],
        correct: "B",
        topic: "Dihybrid Cross & Gene Expression",
        explanation:
          "Separation of homologous chromosome pairs into gametes ensures that when male and female gametes fuse, the normal paired chromosome count is restored.",
      },
      {
        text: "In a cross between a pure tall violet-flowered pea plant (TTWW) and a pure short white-flowered pea plant (ttww), what is the phenotype of all F1 plants?",
        options: [
          "Short with white flowers",
          "Tall with violet flowers",
          "Tall with white flowers",
          "Short with violet flowers",
        ],
        correct: "B",
        topic: "Dihybrid Cross & Gene Expression",
        explanation:
          "Tall (T) and violet (W) are dominant over short (t) and white (w), so all F1 (TtWw) plants are tall with violet flowers.",
      },
      {
        text: "If 800 plants are produced in the F2 generation of Mendel's monohybrid cross (Tt × Tt), how many are expected to be short (tt)?",
        options: [
          "600",
          "400",
          "200",
          "100",
        ],
        correct: "C",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "Short plants (tt) are 1/4 of F2: 1/4 × 800 = 200 plants.",
      },
      {
        text: "In which group of animals does the incubation temperature of fertilised eggs determine the sex of the offspring?",
        options: [
          "Humans",
          "Certain reptiles (like turtles and crocodiles)",
          "Birds",
          "Fishes only",
        ],
        correct: "B",
        topic: "Sex Determination in Humans & Animals",
        explanation:
          "In some reptiles, environmental temperature during egg incubation determines sex.",
      },
      {
        text: "How many chromosomes are present in a human zygote formed after fertilisation?",
        options: [
          "23",
          "44",
          "46 (23 pairs)",
          "92",
        ],
        correct: "C",
        topic: "Sex Determination in Humans & Animals",
        explanation:
          "Fusion of a haploid sperm (23) and a haploid egg (23) produces a diploid zygote with 46 chromosomes (23 pairs).",
      },
      {
        text: "Which sex chromosomes are present in human sperms?",
        options: [
          "All sperms carry only X",
          "All sperms carry only Y",
          "50% of sperms carry X and 50% carry Y",
          "All sperms carry both X and Y",
        ],
        correct: "C",
        topic: "Sex Determination in Humans & Animals",
        explanation:
          "Since human males are XY, half of their sperms carry an X chromosome and half carry a Y chromosome.",
      },
      {
        text: "Which sex chromosome is present in every normal human egg (ovum)?",
        options: [
          "Y chromosome",
          "X chromosome",
          "Either X or Y",
          "No sex chromosome",
        ],
        correct: "B",
        topic: "Sex Determination in Humans & Animals",
        explanation:
          "Human females are XX, so every egg produced carries a single X chromosome.",
      },
      {
        text: "Who determines the genetic sex of a child in human beings?",
        options: [
          "The mother, via egg chromosomes",
          "The father, depending on whether his sperm carries an X or a Y chromosome",
          "The temperature of the uterus",
          "The placenta",
        ],
        correct: "B",
        topic: "Sex Determination in Humans & Animals",
        explanation:
          "All children get X from the mother; inheriting X from the father yields a girl (XX) and inheriting Y from the father yields a boy (XY).",
      },
      {
        text: "What is the probability of a couple having a baby girl in any given pregnancy?",
        options: [
          "25%",
          "50%",
          "75%",
          "100%",
        ],
        correct: "B",
        topic: "Sex Determination in Humans & Animals",
        explanation:
          "There is an equal 50% probability of an X sperm (girl) or Y sperm (boy) fertilising the egg in every pregnancy.",
      },
      {
        text: "Which of the following is true about snails regarding sex determination?",
        options: [
          "Snails have XX/XY chromosomes like humans",
          "Snails can change sex during their lifetime, showing sex is not genetically fixed in them",
          "Snails reproduce only by binary fission",
          "Snails have no DNA",
        ],
        correct: "B",
        topic: "Sex Determination in Humans & Animals",
        explanation:
          "Snails can change their sex, demonstrating that not all species use genetic sex determination.",
      },
      {
        text: "Why are traits acquired during the lifetime of an individual (like learning a language or losing a tail in mice) NOT inherited?",
        options: [
          "Because they do not cause changes in the DNA of the germ-cells (reproductive cells)",
          "Because somatic cells have no DNA",
          "Because acquired traits are always recessive",
          "Because gametes destroy acquired traits with enzymes",
        ],
        correct: "A",
        topic: "Variations & Inherited Traits",
        explanation:
          "Only changes in the DNA of germ-cells (gametes) are passed on to the next generation; changes in non-reproductive somatic tissues are not inherited.",
      },
      {
        text: "In Mendel's experiments, how did he ensure that F1 plants did not self-pollinate prematurely when making his initial parental cross?",
        options: [
          "By growing them in the dark",
          "By cross-pollinating flowers manually (removing anthers before maturity and transferring desired pollen)",
          "By cutting the roots",
          "By using tissue culture",
        ],
        correct: "B",
        topic: "Mendel's Monohybrid Cross",
        explanation:
          "Mendel controlled pollination by transferring pollen from selected parent plants to the stigma of emasculated flowers.",
      },
      {
        text: "Which of the following represents a homozygous dominant genotype in a dihybrid cross for round yellow seeds?",
        options: [
          "RrYy",
          "RRYY",
          "rrYY",
          "RRyy",
        ],
        correct: "B",
        topic: "Dihybrid Cross & Gene Expression",
        explanation:
          "RRYY is homozygous dominant for both seed shape (Round) and seed colour (Yellow).",
      },
      {
        text: "Out of 320 seeds produced in the F2 generation of Mendel's dihybrid cross (RRYY × rryy), how many would you expect to be round and green?",
        options: [
          "180",
          "60",
          "20",
          "100",
        ],
        correct: "B",
        topic: "Dihybrid Cross & Gene Expression",
        explanation:
          "Round green represents 3/16 of the F2 progeny. 3/16 × 320 = 60 seeds.",
      },
      {
        text: "Which statement correctly links DNA, proteins, and traits?",
        options: [
          "Traits create DNA during puberty",
          "DNA -> Gene -> Enzyme/Protein -> Hormone/Biochemical action -> Observable Trait",
          "Proteins are copied into DNA during meiosis",
          "Traits are independent of DNA",
        ],
        correct: "B",
        topic: "Dihybrid Cross & Gene Expression",
        explanation:
          "Cellular DNA is the information source for making proteins; enzymes (proteins) catalyse reactions (such as hormone synthesis) that produce observable traits.",
      },
    ]
  ),
];
