import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalBundle, fetchCanonicalBundles } from "../src/lib/data/bundleService";
import { stripUndefined } from "../src/lib/utils";
import { SCI10_CH1_TESTS } from "./seed-data/sci10-ch1-reactions";
import { SCI10_CH2_TESTS } from "./seed-data/sci10-ch2-acids-bases";
import { SCI10_CH3_TESTS } from "./seed-data/sci10-ch3-metals-nonmetals";
import { SCI10_CH4_TESTS } from "./seed-data/sci10-ch4-carbon";
import { SCI10_COMBINED_MOCKS } from "./seed-data/sci10-combined-mocks";
import type { BundleIncludedTestItem, DifficultyLevel, TestBundle } from "../src/types";
import type { SeedTestEntry } from "./seed-data/types";

interface BundleSpec {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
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
    targetAudience: "CBSE Class 10 Science, NTSE & State Board students.",
    targetClassOrExam: "Class 10 CBSE / Boards / NTSE",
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

const SCI10_BUNDLES: BundleSpec[] = [
  {
    id: "bundle-sci10-chem-complete",
    slug: "class-10-science-chemistry-complete-test-series",
    title: "Class 10 Science: Complete Chemistry Test Series (Ch 1–4)",
    shortDescription:
      "19 structured topic-wise, chapter-wise & grand mock tests (380 questions) covering NCERT Class 10 Chemistry Chapters 1–4.",
    description:
      "A complete Class 10 Science (Chemistry) test series built directly from NCERT Chapters 1–4 (Chemical Reactions and Equations, Acids, Bases and Salts, Metals and Non-metals, and Carbon and its Compounds).\n\nIncludes 12 Topic Tests, 4 Complete Chapter Tests, 2 Multi-Chapter Mega Mocks, and 1 Full-Syllabus Grand Mock (380 questions).",
    difficulty: "Intermediate",
    tags: ["Class 10 Science", "Chemistry", "NCERT", "Test Series", "All 4 Chapters"],
    sections: [
      { heading: "Chapter 1: Chemical Reactions and Equations", entries: SCI10_CH1_TESTS },
      { heading: "Chapter 2: Acids, Bases and Salts", entries: SCI10_CH2_TESTS },
      { heading: "Chapter 3: Metals and Non-metals", entries: SCI10_CH3_TESTS },
      { heading: "Chapter 4: Carbon and its Compounds", entries: SCI10_CH4_TESTS },
      { heading: "Mega & Grand Mocks", entries: SCI10_COMBINED_MOCKS },
    ],
  },
  {
    id: "bundle-sci10-chem-chapter-mocks",
    slug: "class-10-chemistry-chapter-wise-grand-mock-series",
    title: "Class 10 Chemistry: Chapter-Wise & Grand Mock Series",
    shortDescription:
      "5 full-chapter & full-syllabus mock tests (140 questions) covering all 4 NCERT Class 10 Chemistry chapters.",
    description:
      "Compact 5-test series featuring the Complete Chapter Tests for Chapters 1, 2, 3, and 4 plus the 40-question Full-Syllabus Chemistry Grand Mock.",
    difficulty: "Intermediate",
    tags: ["Class 10 Science", "Chapter Tests", "Grand Mock", "Board Prep"],
    sections: [
      {
        heading: "Complete Chapter Tests",
        entries: [
          SCI10_CH1_TESTS[3],
          SCI10_CH2_TESTS[3],
          SCI10_CH3_TESTS[3],
          SCI10_CH4_TESTS[3],
        ],
      },
      {
        heading: "Full-Syllabus Grand Mock",
        entries: [SCI10_COMBINED_MOCKS[2]],
      },
    ],
  },
  {
    id: "bundle-sci10-chem-quick-revision",
    slug: "class-10-chemistry-quick-revision-mega-series",
    title: "Class 10 Chemistry: Quick Revision Mega Series",
    shortDescription:
      "4 high-yield mega & chapter mocks (125 questions) for rapid Class 10 Board exam revision.",
    description:
      "Ideal for last-minute revision: includes the Ch 1–2 Mega Mock, Ch 3–4 Mega Mock, Carbon & Compounds Complete Test, and the 40-question Chemistry Grand Mock.",
    difficulty: "Advanced",
    tags: ["Class 10 Science", "Quick Revision", "Mega Mock", "Board Prep"],
    sections: [
      {
        heading: "Mega & Grand Mocks",
        entries: [
          SCI10_COMBINED_MOCKS[0],
          SCI10_COMBINED_MOCKS[1],
          SCI10_CH4_TESTS[3],
          SCI10_COMBINED_MOCKS[2],
        ],
      },
    ],
  },
];

async function main() {
  const authed = await ensureAdminAuthenticated();
  if (!authed) {
    throw new Error("Admin authentication failed. Check ADMIN_EMAIL and ADMIN_PASSWORD in .env.local.");
  }

  for (const spec of SCI10_BUNDLES) {
    const bundle = buildBundle(spec);
    const saved = await saveCanonicalBundle(bundle);
    console.log(`[OK] ${saved.id} | ${saved.title} (${saved.includedTestsCount} tests)`);
  }

  const allBundles = await fetchCanonicalBundles();
  console.log(`\nDone! Total bundles in Firestore: ${allBundles.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Bundle seeding failed:", err);
  process.exit(1);
});
