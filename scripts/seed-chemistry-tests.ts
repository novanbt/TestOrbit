import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../src/lib/firebase/client";
import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalTest, fetchCanonicalTests } from "../src/lib/data/testService";
import { stripUndefined } from "../src/lib/utils";
import { UNIT1_TESTS } from "./seed-data/unit1-solutions";
import { UNIT2_TESTS } from "./seed-data/unit2-electrochemistry";
import { UNIT3_TESTS } from "./seed-data/unit3-kinetics";
import { UNIT4_TESTS } from "./seed-data/unit4-df-block";
import { UNIT5_TESTS } from "./seed-data/unit5-coordination";
import { COMBINED_MOCKS } from "./seed-data/combined-mocks";
import type { SeedTestEntry } from "./seed-data/types";

const ALL_CHEMISTRY_TESTS: SeedTestEntry[] = [
  ...UNIT1_TESTS,
  ...UNIT2_TESTS,
  ...UNIT3_TESTS,
  ...UNIT4_TESTS,
  ...UNIT5_TESTS,
  ...COMBINED_MOCKS,
];

async function main() {
  const authed = await ensureAdminAuthenticated();
  if (!authed) {
    throw new Error("Admin authentication failed. Check ADMIN_EMAIL and ADMIN_PASSWORD in .env.local.");
  }

  console.log(`Seeding ${ALL_CHEMISTRY_TESTS.length} Class 12 Chemistry tests to Firestore...`);

  let totalQuestions = 0;
  for (const entry of ALL_CHEMISTRY_TESTS) {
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
  console.log(`\nDone! Seeded ${ALL_CHEMISTRY_TESTS.length} tests (${totalQuestions} questions).`);
  console.log(`Total canonical tests in Firestore: ${allTests.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
