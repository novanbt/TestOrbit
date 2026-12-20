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
  const u1Items = toIncludedItems(UNIT1_TESTS, "Unit 1: Solutions", order);
  order += u1Items.length;
  const u2Items = toIncludedItems(UNIT2_TESTS, "Unit 2: Electrochemistry", order);
  order += u2Items.length;
  const u3Items = toIncludedItems(UNIT3_TESTS, "Unit 3: Chemical Kinetics", order);
  order += u3Items.length;
  const u4Items = toIncludedItems(UNIT4_TESTS, "Unit 4: The d- and f-Block Elements", order);
  order += u4Items.length;
  const u5Items = toIncludedItems(UNIT5_TESTS, "Unit 5: Coordination Compounds", order);
  order += u5Items.length;
  const u6Items = toIncludedItems(UNIT6_TESTS, "Unit 6: Haloalkanes and Haloarenes", order);
  order += u6Items.length;
  const u7Items = toIncludedItems(UNIT7_TESTS, "Unit 7: Alcohols, Phenols and Ethers", order);
  order += u7Items.length;
  const u8Items = toIncludedItems(UNIT8_TESTS, "Unit 8: Aldehydes, Ketones and Carboxylic Acids", order);
  order += u8Items.length;
  const u9Items = toIncludedItems(UNIT9_TESTS, "Unit 9: Amines", order);
  order += u9Items.length;
  const u10Items = toIncludedItems(UNIT10_TESTS, "Unit 10: Biomolecules", order);
  order += u10Items.length;
  const combinedItems = toIncludedItems(
    [...COMBINED_MOCKS, ...PART2_COMBINED_MOCKS],
    "Mega & Full-Syllabus Mocks",
    order
  );

  const includedItems: BundleIncludedTestItem[] = [
    ...u1Items,
    ...u2Items,
    ...u3Items,
    ...u4Items,
    ...u5Items,
    ...u6Items,
    ...u7Items,
    ...u8Items,
    ...u9Items,
    ...u10Items,
    ...combinedItems,
  ];

  const now = new Date().toISOString();
  const bundle: TestBundle = stripUndefined({
    id: "bundle-chem12-ncert-mastery",
    slug: "class-12-chemistry-ncert-complete-test-series",
    title: "Class 12 Chemistry Complete NCERT Test Series (All 10 Units)",
    shortDescription:
      "46 structured topic-wise, chapter-wise & grand mock tests (920 questions) covering all 10 units of NCERT Class 12 Chemistry Part 1 & Part 2.",
    description:
      "A complete Class 12 Chemistry test series built directly from NCERT Units 1–10 (Solutions, Electrochemistry, Chemical Kinetics, The d- and f-Block Elements, Coordination Compounds, Haloalkanes & Haloarenes, Alcohols, Phenols & Ethers, Aldehydes, Ketones & Carboxylic Acids, Amines, and Biomolecules).\n\nIncludes 30 focused Topic Tests, 10 Complete Chapter Tests, 4 Mega Mocks, and 2 Full-Syllabus Grand Mocks (920 total questions with detailed explanations).",
    categoryId: "cat-school",
    categoryName: "School Education",
    targetAudience:
      "CBSE Class 12 Science, JEE Main, NEET UG, and State Board Chemistry students.",
    targetClassOrExam: "Class 12 CBSE / Boards / JEE / NEET",
    difficulty: "Intermediate",
    language: "English",
    tags: [
      "Class 12 Chemistry",
      "NCERT",
      "Test Series",
      "Physical Chemistry",
      "Inorganic Chemistry",
      "Organic Chemistry",
      "Biomolecules",
      "All 10 Units",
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
