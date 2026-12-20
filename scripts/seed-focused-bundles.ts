import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalBundle, fetchCanonicalBundles } from "../src/lib/data/bundleService";
import { stripUndefined } from "../src/lib/utils";
import { UNIT1_TESTS } from "./seed-data/unit1-solutions";
import { UNIT2_TESTS } from "./seed-data/unit2-electrochemistry";
import { UNIT3_TESTS } from "./seed-data/unit3-kinetics";
import { UNIT4_TESTS } from "./seed-data/unit4-df-block";
import { UNIT5_TESTS } from "./seed-data/unit5-coordination";
import { COMBINED_MOCKS } from "./seed-data/combined-mocks";
import { UNIT6_TESTS } from "./seed-data/unit6-haloalkanes";
import { UNIT7_TESTS } from "./seed-data/unit7-alcohols-phenols-ethers";
import { UNIT8_TESTS } from "./seed-data/unit8-aldehydes-ketones-acids";
import { UNIT9_TESTS } from "./seed-data/unit9-amines";
import { UNIT10_TESTS } from "./seed-data/unit10-biomolecules";
import { PART2_COMBINED_MOCKS } from "./seed-data/part2-combined-mocks";
import { ACC_CH1_TESTS } from "./seed-data/acc-ch1-basics";
import { ACC_CH2_TESTS } from "./seed-data/acc-ch2-admission";
import { ACC_CH3_TESTS } from "./seed-data/acc-ch3-retirement-death";
import { ACC_CH4_TESTS } from "./seed-data/acc-ch4-dissolution";
import { ACC_COMBINED_MOCKS } from "./seed-data/acc-combined-mocks";
import type { BundleIncludedTestItem, DifficultyLevel, TestBundle } from "../src/types";
import type { SeedTestEntry } from "./seed-data/types";

interface BundleSpec {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  targetAudience: string;
  targetClassOrExam: string;
  difficulty: DifficultyLevel;
  tags: string[];
  sections: { heading: string; entries: SeedTestEntry[] }[];
}

function buildBundle(spec: BundleSpec): TestBundle {
  const includedItems: BundleIncludedTestItem[] = [];
  let order = 1;
  for (const section of spec.sections) {
    for (const entry of section.entries) {
      includedItems.push({
        testId: entry.test.id,
        testSlug: entry.test.slug,
        testTitle: entry.test.title,
        displayOrder: order++,
        sectionHeading: section.heading,
      });
    }
  }

  const now = new Date().toISOString();
  return stripUndefined({
    id: spec.id,
    slug: spec.slug,
    title: spec.title,
    shortDescription: spec.shortDescription,
    description: spec.description,
    categoryId: "cat-school",
    categoryName: "School Education",
    targetAudience: spec.targetAudience,
    targetClassOrExam: spec.targetClassOrExam,
    difficulty: spec.difficulty,
    language: "English",
    tags: spec.tags,
    includedItems,
    includedTestsCount: includedItems.length,
    includedTestSlugs: includedItems.map((i) => i.testSlug),
    priceInPaise: 0,
    originalPriceInPaise: 0,
    discountPercentage: 0,
    isFree: true,
    status: "published",
    published: true,
    isFeatured: true,
    createdAt: now,
    updatedAt: now,
  });
}

const FOCUSED_BUNDLES: BundleSpec[] = [
  {
    id: "bundle-chem12-physical",
    slug: "class-12-physical-chemistry-mock-test-series",
    title: "Class 12 Physical Chemistry Mastery Series",
    shortDescription:
      "5 focused chapter & mega mock tests covering Solutions, Electrochemistry, and Chemical Kinetics.",
    description:
      "A compact, high-yield Physical Chemistry test series for Class 12 Boards, JEE Main, and NEET UG. Covers NCERT Units 1–3 with numericals on colligative properties, Nernst equation, Kohlrausch law, rate laws, and Arrhenius equation.",
    targetAudience: "CBSE Class 12 Science, JEE Main & NEET UG aspirants.",
    targetClassOrExam: "Class 12 CBSE / JEE / NEET",
    difficulty: "Intermediate",
    tags: ["Class 12 Chemistry", "Physical Chemistry", "Solutions", "Electrochemistry", "Kinetics"],
    sections: [
      {
        heading: "Chapter Complete Tests",
        entries: [UNIT1_TESTS[3], UNIT2_TESTS[3], UNIT3_TESTS[3]],
      },
      {
        heading: "Mega & Grand Practice",
        entries: [COMBINED_MOCKS[0], PART2_COMBINED_MOCKS[2]],
      },
    ],
  },
  {
    id: "bundle-chem12-inorganic",
    slug: "class-12-inorganic-chemistry-mock-test-series",
    title: "Class 12 Inorganic Chemistry Mastery Series",
    shortDescription:
      "4 targeted mock tests covering d- & f-Block Elements and Coordination Compounds.",
    description:
      "A focused Inorganic Chemistry test series covering NCERT Units 4 & 5: transition element trends, KMnO4/K2Cr2O7, lanthanoid contraction, Werner's theory, IUPAC naming, CFT, and isomerism.",
    targetAudience: "CBSE Class 12 Science, JEE Main & NEET UG aspirants.",
    targetClassOrExam: "Class 12 CBSE / JEE / NEET",
    difficulty: "Intermediate",
    tags: ["Class 12 Chemistry", "Inorganic Chemistry", "d and f Block", "Coordination Compounds"],
    sections: [
      {
        heading: "Chapter Complete Tests",
        entries: [UNIT4_TESTS[3], UNIT5_TESTS[3]],
      },
      {
        heading: "Mega & Grand Practice",
        entries: [COMBINED_MOCKS[1], COMBINED_MOCKS[2]],
      },
    ],
  },
  {
    id: "bundle-chem12-organic",
    slug: "class-12-organic-chemistry-biomolecules-series",
    title: "Class 12 Organic Chemistry & Biomolecules Series",
    shortDescription:
      "6 high-yield mock tests covering Haloalkanes, Alcohols/Phenols/Ethers, Carbonyls, Amines & Biomolecules.",
    description:
      "Master Class 12 Organic Chemistry and Biomolecules (NCERT Units 6–10) with 5 complete chapter tests plus the Organic Chemistry Mega Mock covering mechanisms, named reactions, conversions, and biomolecules.",
    targetAudience: "CBSE Class 12 Science, JEE Main & NEET UG aspirants.",
    targetClassOrExam: "Class 12 CBSE / JEE / NEET",
    difficulty: "Intermediate",
    tags: ["Class 12 Chemistry", "Organic Chemistry", "Biomolecules", "Named Reactions"],
    sections: [
      {
        heading: "Chapter Complete Tests",
        entries: [
          UNIT6_TESTS[3],
          UNIT7_TESTS[3],
          UNIT8_TESTS[3],
          UNIT9_TESTS[3],
          UNIT10_TESTS[3],
        ],
      },
      {
        heading: "Organic Mega Mock",
        entries: [PART2_COMBINED_MOCKS[0]],
      },
    ],
  },
  {
    id: "bundle-chem12-grand-mocks",
    slug: "class-12-chemistry-grand-mega-mock-series",
    title: "Class 12 Chemistry Grand & Mega Mock Series",
    shortDescription:
      "6 full-length & multi-unit mega mocks (200 questions) for final Board, JEE & NEET revision.",
    description:
      "Designed for final exam simulation: includes Physical, Inorganic, Organic, Part 1, Part 2, and Full-Syllabus 50-question Grand Mock tests.",
    targetAudience: "CBSE Class 12 Science, JEE Main & NEET UG aspirants.",
    targetClassOrExam: "Class 12 CBSE / JEE / NEET",
    difficulty: "Advanced",
    tags: ["Class 12 Chemistry", "Grand Mock", "Mega Mock", "Full Syllabus"],
    sections: [
      {
        heading: "Multi-Unit Mega Mocks",
        entries: [
          COMBINED_MOCKS[0],
          COMBINED_MOCKS[1],
          PART2_COMBINED_MOCKS[0],
          PART2_COMBINED_MOCKS[1],
        ],
      },
      {
        heading: "Full-Syllabus Grand Mocks",
        entries: [COMBINED_MOCKS[2], PART2_COMBINED_MOCKS[2]],
      },
    ],
  },
  {
    id: "bundle-acc12-reconstitution",
    slug: "class-12-accountancy-reconstitution-mock-series",
    title: "Class 12 Accountancy: Reconstitution Mock Series",
    shortDescription:
      "5 targeted mock tests on Admission, Retirement, Death, Goodwill (AS 26) & Capital Adjustments.",
    description:
      "Focused preparation for Partnership Reconstitution (NCERT Chapters 2 & 3). Covers sacrificing/gaining ratios, AS 26 goodwill, revaluation, Section 37, Executor's Account, and capital adjustments.",
    targetAudience: "CBSE Class 12 Commerce & CUET UG Accountancy students.",
    targetClassOrExam: "Class 12 CBSE / CUET",
    difficulty: "Intermediate",
    tags: ["Class 12 Accountancy", "Admission", "Retirement", "Death", "Goodwill"],
    sections: [
      {
        heading: "High-Yield Topic & Chapter Tests",
        entries: [
          ACC_CH2_TESTS[1],
          ACC_CH2_TESTS[3],
          ACC_CH3_TESTS[2],
          ACC_CH3_TESTS[3],
        ],
      },
      {
        heading: "Reconstitution Mega Mock",
        entries: [ACC_COMBINED_MOCKS[0]],
      },
    ],
  },
  {
    id: "bundle-acc12-basics-dissolution",
    slug: "class-12-accountancy-basics-dissolution-mock-series",
    title: "Class 12 Accountancy: Partnership Basics & Dissolution Series",
    shortDescription:
      "5 focused mock tests on Partnership Act 1932, Guarantee, Past Adjustments & Dissolution.",
    description:
      "Compact test series covering Partnership Basic Concepts (Chapter 1) and Dissolution of Partnership Firm (Chapter 4), including IoC/IoD, past adjustments, Sec 48/49, and Realisation Account.",
    targetAudience: "CBSE Class 12 Commerce & CUET UG Accountancy students.",
    targetClassOrExam: "Class 12 CBSE / CUET",
    difficulty: "Intermediate",
    tags: ["Class 12 Accountancy", "Partnership Basics", "Dissolution", "Realisation Account"],
    sections: [
      {
        heading: "High-Yield Topic & Chapter Tests",
        entries: [
          ACC_CH1_TESTS[2],
          ACC_CH1_TESTS[3],
          ACC_CH4_TESTS[2],
          ACC_CH4_TESTS[3],
        ],
      },
      {
        heading: "Combined Mega Mock",
        entries: [ACC_COMBINED_MOCKS[1]],
      },
    ],
  },
];

async function main() {
  const authed = await ensureAdminAuthenticated();
  if (!authed) {
    throw new Error("Admin authentication failed. Check ADMIN_EMAIL and ADMIN_PASSWORD in .env.local.");
  }

  for (const spec of FOCUSED_BUNDLES) {
    const bundle = buildBundle(spec);
    const saved = await saveCanonicalBundle(bundle);
    console.log(`[OK] ${saved.id} | ${saved.title} (${saved.includedTestsCount} tests)`);
  }

  const allBundles = await fetchCanonicalBundles();
  console.log(`\nDone! Total bundles in Firestore: ${allBundles.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Focused bundle seeding failed:", err);
  process.exit(1);
});
