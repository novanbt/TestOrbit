import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../src/lib/firebase/client";
import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalTest, fetchCanonicalTests } from "../src/lib/data/testService";
import { stripUndefined } from "../src/lib/utils";
import { UNIT6_TESTS } from "./seed-data/unit6-haloalkanes";
import { UNIT7_TESTS } from "./seed-data/unit7-alcohols-phenols-ethers";
import { UNIT8_TESTS } from "./seed-data/unit8-aldehydes-ketones-acids";
import { UNIT9_TESTS } from "./seed-data/unit9-amines";
import { UNIT10_TESTS } from "./seed-data/unit10-biomolecules";
import { PART2_COMBINED_MOCKS } from "./seed-data/part2-combined-mocks";
import type { SeedTestEntry } from "./seed-data/types";

const PART2_CHEMISTRY_TESTS: SeedTestEntry[] = [
  ...UNIT6_TESTS,
  ...UNIT7_TESTS,
  ...UNIT8_TESTS,
  ...UNIT9_TESTS,
  ...UNIT10_TESTS,
  ...PART2_COMBINED_MOCKS,
];

async function main() {
  const authed = await ensureAdminAuthenticated();
  if (!authed) {
    throw new Error("Admin authentication failed. Check ADMIN_EMAIL and ADMIN_PASSWORD in .env.local.");
  }

  console.log(`Seeding ${PART2_CHEMISTRY_TESTS.length} Class 12 Chemistry Part 2 & Full-Syllabus tests to Firestore...`);

  let totalQuestions = 0;
  for (const entry of PART2_CHEMISTRY_TESTS) {
    const { test, questions } = entry;
    if (test.questionCount !== questions.length) {
      throw new Error(`Mismatch for ${test.slug}: questionCount=${test.questionCount} vs ${questions.length}`);
    }

    await saveCanonicalTest(test);

    const qRef = doc(db, "test_questions", test.slug);
    await setDoc(
      qRef,
      stripUndefined({
        slug: test.slug,
        questions,
        updatedAt: new Date().toISOString(),
      })
    );

    const snap = await getDoc(qRef);
    const savedCount = Array.isArray(snap.data()?.questions) ? snap.data()!.questions.length : 0;
    if (savedCount !== questions.length) {
      throw new Error(`Verification failed for ${test.slug}: expected ${questions.length}, got ${savedCount}`);
    }

    totalQuestions += savedCount;
    console.log(`  [OK] ${test.id} | ${test.slug} | ${savedCount} Qs | ${test.maxMarks} marks`);
  }

  const allTests = await fetchCanonicalTests();
  console.log(`\nDone! Seeded ${PART2_CHEMISTRY_TESTS.length} tests (${totalQuestions} questions).`);
  console.log(`Total canonical tests in Firestore: ${allTests.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
