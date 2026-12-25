import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalBundle, fetchCanonicalBundles } from "../src/lib/data/bundleService";
import { stripUndefined } from "../src/lib/utils";
import { PHY12_CH1_TESTS } from "./seed-data/phy12-ch1-charges-fields";
import { PHY12_CH2_TESTS } from "./seed-data/phy12-ch2-potential-capacitance";
import { PHY12_CH3_TESTS } from "./seed-data/phy12-ch3-current-electricity";
import { PHY12_CH4_TESTS } from "./seed-data/phy12-ch4-moving-charges-magnetism";
import { PHY12_CH5_TESTS } from "./seed-data/phy12-ch5-magnetism-matter";
import { PHY12_CH6_TESTS } from "./seed-data/phy12-ch6-electromagnetic-induction";
import { PHY12_CH7_TESTS } from "./seed-data/phy12-ch7-alternating-current";
import { PHY12_CH8_TESTS } from "./seed-data/phy12-ch8-em-waves";
import { PHY12_COMBINED_MOCKS } from "./seed-data/phy12-combined-mocks";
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
    targetAudience: "CBSE Class 12 Science, JEE Main, NEET UG, and State Board Physics students.",
    targetClassOrExam: "Class 12 CBSE / JEE Main / NEET UG",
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

const PHY12_BUNDLES: BundleSpec[] = [
  {
    id: "bundle-phy12-part1-complete",
    slug: "class-12-physics-complete-part1-ncert-test-series",
    title: "Class 12 Physics: Complete Part 1 NCERT Test Series (Ch 1–8)",
    shortDescription:
      "35 structured topic-wise, chapter-wise & grand mock tests (660 questions) covering NCERT Class 12 Physics Chapters 1–8.",
    description:
      "A complete Class 12 Physics (Part 1) test series built directly from NCERT Chapters 1–8 (Electric Charges & Fields, Electrostatic Potential & Capacitance, Current Electricity, Moving Charges & Magnetism, Magnetism & Matter, Electromagnetic Induction, Alternating Current, and Electromagnetic Waves).\n\nIncludes 24 Topic Tests, 8 Complete Chapter Tests, 2 Multi-Chapter Mega Mocks, and 1 Full-Syllabus Grand Mock (660 questions).",
    difficulty: "Intermediate",
    tags: ["Class 12", "Physics", "NCERT", "Test Series", "All 8 Chapters"],
    sections: [
      { heading: "Chapter 1: Electric Charges and Fields", entries: PHY12_CH1_TESTS },
      { heading: "Chapter 2: Electrostatic Potential and Capacitance", entries: PHY12_CH2_TESTS },
      { heading: "Chapter 3: Current Electricity", entries: PHY12_CH3_TESTS },
      { heading: "Chapter 4: Moving Charges and Magnetism", entries: PHY12_CH4_TESTS },
      { heading: "Chapter 5: Magnetism and Matter", entries: PHY12_CH5_TESTS },
      { heading: "Chapter 6: Electromagnetic Induction", entries: PHY12_CH6_TESTS },
      { heading: "Chapter 7: Alternating Current", entries: PHY12_CH7_TESTS },
      { heading: "Chapter 8: Electromagnetic Waves", entries: PHY12_CH8_TESTS },
      { heading: "Combined & Full-Syllabus Physics Mocks", entries: PHY12_COMBINED_MOCKS },
    ],
  },
  {
    id: "bundle-phy12-part1-chapter-mocks",
    slug: "class-12-physics-chapter-wise-and-grand-mock-series",
    title: "Class 12 Physics: Chapter-Wise & Grand Mock Series (Ch 1–8)",
    shortDescription:
      "9 comprehensive tests (240 questions): 1 full chapter test per chapter (Ch 1–8) plus the 40-question Physics Part 1 Grand Mock.",
    description:
      "Designed for focused chapter mastery and CBSE Board / JEE Main / NEET UG simulation across NCERT Class 12 Physics Chapters 1–8.\n\nIncludes all 8 Complete Chapter Tests (25 Qs each) plus the full-length 40-question Grand Mock with +4/-1 marking.",
    difficulty: "Intermediate",
    tags: ["Class 12", "Physics", "NCERT", "Chapter Tests", "Grand Mock"],
    sections: [
      {
        heading: "Complete Chapter Tests (Ch 1–8)",
        entries: [
          PHY12_CH1_TESTS[3],
          PHY12_CH2_TESTS[3],
          PHY12_CH3_TESTS[3],
          PHY12_CH4_TESTS[3],
          PHY12_CH5_TESTS[3],
          PHY12_CH6_TESTS[3],
          PHY12_CH7_TESTS[3],
          PHY12_CH8_TESTS[3],
        ],
      },
      {
        heading: "Full-Syllabus Grand Mock",
        entries: [PHY12_COMBINED_MOCKS[2]],
      },
    ],
  },
  {
    id: "bundle-phy12-part1-quick-revision",
    slug: "class-12-physics-quick-revision-mega-series",
    title: "Class 12 Physics: Quick Revision Mega Series (Ch 1–8)",
    shortDescription:
      "5 high-yield revision mocks (150 questions): Ch 1–3 Mega, Ch 4–8 Mega, Ch 1 Complete, Ch 7 Complete, and Part 1 Grand Mock.",
    description:
      "Fast-track revision pack for Class 12 Physics Part 1 covering high-yield derivations, numericals, and conceptual problems across Electrostatics, Current Electricity, Magnetism, EMI, AC, and EM Waves.",
    difficulty: "Advanced",
    tags: ["Class 12", "Physics", "NCERT", "Quick Revision", "Mega Mocks"],
    sections: [
      {
        heading: "High-Yield Revision & Mega Mocks",
        entries: [
          PHY12_CH1_TESTS[3],
          PHY12_CH7_TESTS[3],
          PHY12_COMBINED_MOCKS[0],
          PHY12_COMBINED_MOCKS[1],
          PHY12_COMBINED_MOCKS[2],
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

  console.log(`Seeding ${PHY12_BUNDLES.length} Class 12 Physics test series bundles...`);
  for (const spec of PHY12_BUNDLES) {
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
