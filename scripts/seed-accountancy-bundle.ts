import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalBundle, fetchCanonicalBundles } from "../src/lib/data/bundleService";
import { stripUndefined } from "../src/lib/utils";
import { ACC_CH1_TESTS } from "./seed-data/acc-ch1-basics";
import { ACC_CH2_TESTS } from "./seed-data/acc-ch2-admission";
import { ACC_CH3_TESTS } from "./seed-data/acc-ch3-retirement-death";
import { ACC_CH4_TESTS } from "./seed-data/acc-ch4-dissolution";
import { ACC_COMBINED_MOCKS } from "./seed-data/acc-combined-mocks";
import type { BundleIncludedTestItem, TestBundle } from "../src/types";
import type { SeedTestEntry } from "./seed-data/types";

function toIncludedItems(
  entries: SeedTestEntry[],
  sectionHeading: string,
  startOrder: number
): BundleIncludedTestItem[] {
  return entries.map((entry, idx) => ({
    testId: entry.test.id,
    testSlug: entry.test.slug,
    testTitle: entry.test.title,
    displayOrder: startOrder + idx,
    sectionHeading,
  }));
}

async function main() {
  const authed = await ensureAdminAuthenticated();
  if (!authed) {
    throw new Error("Admin authentication failed. Check ADMIN_EMAIL and ADMIN_PASSWORD in .env.local.");
  }

  let order = 1;
  const c1Items = toIncludedItems(ACC_CH1_TESTS, "Chapter 1: Accounting for Partnership: Basic Concepts", order);
  order += c1Items.length;
  const c2Items = toIncludedItems(ACC_CH2_TESTS, "Chapter 2: Reconstitution – Admission of a Partner", order);
  order += c2Items.length;
  const c3Items = toIncludedItems(ACC_CH3_TESTS, "Chapter 3: Reconstitution – Retirement/Death of a Partner", order);
  order += c3Items.length;
  const c4Items = toIncludedItems(ACC_CH4_TESTS, "Chapter 4: Dissolution of Partnership Firm", order);
  order += c4Items.length;
  const combinedItems = toIncludedItems(ACC_COMBINED_MOCKS, "Mega & Full-Syllabus Mocks", order);

  const includedItems: BundleIncludedTestItem[] = [
    ...c1Items,
    ...c2Items,
    ...c3Items,
    ...c4Items,
    ...combinedItems,
  ];

  const now = new Date().toISOString();
  const bundle: TestBundle = stripUndefined({
    id: "bundle-acc12-partnership-mastery",
    slug: "class-12-accountancy-partnership-complete-test-series",
    title: "Class 12 Accountancy: Partnership Accounts Complete Test Series",
    shortDescription:
      "19 structured topic-wise, chapter-wise & grand mock tests (380 questions) covering all 4 chapters of NCERT Class 12 Accountancy Partnership Accounts.",
    description:
      "A complete Class 12 Accountancy test series built directly from NCERT Partnership Accounts Chapters 1–4 (Basic Concepts, Admission of a Partner, Retirement & Death of a Partner, and Dissolution of Partnership Firm).\n\nIncludes 12 focused Topic Tests, 4 Complete Chapter Tests, 2 Multi-Chapter Mega Mocks, and 1 Full-Syllabus Partnership Grand Mock (380 total questions with detailed step-by-step explanations).",
    categoryId: "cat-school",
    categoryName: "School Education",
    targetAudience:
      "CBSE Class 12 Commerce, CUET UG, and State Board Accountancy students.",
    targetClassOrExam: "Class 12 CBSE / Boards / CUET",
    difficulty: "Intermediate",
    language: "English",
    tags: [
      "Class 12 Accountancy",
      "Partnership Accounts",
      "NCERT",
      "Test Series",
      "Admission",
      "Retirement & Death",
      "Dissolution",
    ],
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

  const saved = await saveCanonicalBundle(bundle);
  const allBundles = await fetchCanonicalBundles();

  console.log(`[OK] Saved bundle: ${saved.id} | ${saved.slug}`);
  console.log(`Title: ${saved.title}`);
  console.log(`Included Tests: ${saved.includedTestsCount}`);
  console.log(`Total bundles in Firestore: ${allBundles.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Bundle seeding failed:", err);
  process.exit(1);
});
