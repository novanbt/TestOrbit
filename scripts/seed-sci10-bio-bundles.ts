import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalBundle, fetchCanonicalBundles } from "../src/lib/data/bundleService";
import { stripUndefined } from "../src/lib/utils";
import { SCI10_CH5_TESTS } from "./seed-data/sci10-ch5-life-processes";
import { SCI10_CH6_TESTS } from "./seed-data/sci10-ch6-control-coordination";
import { SCI10_CH7_TESTS } from "./seed-data/sci10-ch7-reproduction";
import { SCI10_CH8_TESTS } from "./seed-data/sci10-ch8-heredity";
import { SCI10_BIO_COMBINED_MOCKS } from "./seed-data/sci10-bio-combined-mocks";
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

const SCI10_BIO_BUNDLES: BundleSpec[] = [
  {
    id: "bundle-sci10-bio-complete",
    slug: "class-10-science-biology-complete-test-series",
    title: "Class 10 Science: Complete Biology Test Series (Ch 5–8)",
    shortDescription:
      "19 structured topic-wise, chapter-wise & grand mock tests (380 questions) covering NCERT Class 10 Biology Chapters 5–8.",
    description:
      "A complete Class 10 Science (Biology) test series built directly from NCERT Chapters 5–8 (Life Processes, Control and Coordination, How do Organisms Reproduce?, and Heredity).\n\nIncludes 12 Topic Tests, 4 Complete Chapter Tests, 2 Multi-Chapter Mega Mocks, and 1 Full-Syllabus Grand Mock (380 questions).",
    difficulty: "Intermediate",
    tags: ["Class 10", "Science", "Biology", "NCERT", "Test Series", "All 4 Chapters"],
    sections: [
      { heading: "Chapter 5: Life Processes", entries: SCI10_CH5_TESTS },
      { heading: "Chapter 6: Control and Coordination", entries: SCI10_CH6_TESTS },
      { heading: "Chapter 7: How do Organisms Reproduce?", entries: SCI10_CH7_TESTS },
      { heading: "Chapter 8: Heredity", entries: SCI10_CH8_TESTS },
      { heading: "Combined & Full-Syllabus Biology Mocks", entries: SCI10_BIO_COMBINED_MOCKS },
    ],
  },
  {
    id: "bundle-sci10-bio-chapter-mocks",
    slug: "class-10-biology-chapter-wise-and-grand-mock-series",
    title: "Class 10 Biology: Chapter-Wise & Grand Mock Series",
    shortDescription:
      "5 comprehensive tests (140 questions): 1 full chapter test per Biology chapter (Ch 5–8) plus the 40-question Biology Grand Mock.",
    description:
      "Designed for focused chapter mastery and CBSE Board exam simulation across NCERT Class 10 Biology Chapters 5–8.\n\nIncludes all 4 Complete Chapter Tests (25 Qs each) plus the full-length 40-question Class 10 Biology Grand Mock with +4/-1 marking.",
    difficulty: "Intermediate",
    tags: ["Class 10", "Science", "Biology", "Chapter Tests", "Grand Mock"],
    sections: [
      {
        heading: "Complete Chapter Tests (Ch 5–8)",
        entries: [
          SCI10_CH5_TESTS[3],
          SCI10_CH6_TESTS[3],
          SCI10_CH7_TESTS[3],
          SCI10_CH8_TESTS[3],
        ],
      },
      {
        heading: "Full-Syllabus Grand Mock",
        entries: [SCI10_BIO_COMBINED_MOCKS[2]],
      },
    ],
  },
  {
    id: "bundle-sci10-bio-quick-revision",
    slug: "class-10-biology-quick-revision-mega-series",
    title: "Class 10 Biology: Quick Revision Mega Series",
    shortDescription:
      "4 high-yield revision mocks (125 questions): Ch 5 Complete, Ch 5–6 Mega, Ch 7–8 Mega, and Complete Biology Grand Mock.",
    description:
      "Fast-track revision pack for Class 10 Science Biology covering high-yield concepts across Life Processes, Control & Coordination, Reproduction, and Heredity.",
    difficulty: "Advanced",
    tags: ["Class 10", "Science", "Biology", "Quick Revision", "Mega Mocks"],
    sections: [
      {
        heading: "High-Yield Revision & Mega Mocks",
        entries: [
          SCI10_CH5_TESTS[3],
          SCI10_BIO_COMBINED_MOCKS[0],
          SCI10_BIO_COMBINED_MOCKS[1],
          SCI10_BIO_COMBINED_MOCKS[2],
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

  console.log(`Seeding ${SCI10_BIO_BUNDLES.length} Class 10 Biology test series bundles...`);
  for (const spec of SCI10_BIO_BUNDLES) {
    const bundle = buildBundle(spec);
    await saveCanonicalBundle(bundle);
    console.log(`  [OK] ${bundle.id} | ${bundle.title} | ${bundle.includedTestsCount} tests`);
  }

  const allBundles = await fetchCanonicalBundles();
  console.log(`\nDone! Total canonical bundles in Firestore: ${allBundles.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
