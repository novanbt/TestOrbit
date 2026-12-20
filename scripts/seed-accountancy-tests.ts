import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../src/lib/firebase/client";
import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalTest, fetchCanonicalTests } from "../src/lib/data/testService";
import { stripUndefined } from "../src/lib/utils";
import { ACC_CH1_TESTS } from "./seed-data/acc-ch1-basics";
import { ACC_CH2_TESTS } from "./seed-data/acc-ch2-admission";
import { ACC_CH3_TESTS } from "./seed-data/acc-ch3-retirement-death";
import { ACC_CH4_TESTS } from "./seed-data/acc-ch4-dissolution";
import { ACC_COMBINED_MOCKS } from "./seed-data/acc-combined-mocks";
import type { SeedTestEntry } from "./seed-data/types";

const ALL_ACCOUNTANCY_TESTS: SeedTestEntry[] = [
  ...ACC_CH1_TESTS,
  ...ACC_CH2_TESTS,
  ...ACC_CH3_TESTS,
  ...ACC_CH4_TESTS,
  ...ACC_COMBINED_MOCKS,
];

async function main() {
  const authed = await ensureAdminAuthenticated();
  if (!authed) {
    throw new Error("Admin authentication failed. Check ADMIN_EMAIL and ADMIN_PASSWORD in .env.local.");
  }

  console.log(`Seeding ${ALL_ACCOUNTANCY_TESTS.length} Class 12 Accountancy (Partnership) tests to Firestore...`);

  let totalQuestions = 0;
  for (const entry of ALL_ACCOUNTANCY_TESTS) {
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
  console.log(`\nDone! Seeded ${ALL_ACCOUNTANCY_TESTS.length} tests (${totalQuestions} questions).`);
  console.log(`Total canonical tests in Firestore: ${allTests.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
