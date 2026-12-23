import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../src/lib/firebase/client";
import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalTest, fetchCanonicalTests } from "../src/lib/data/testService";
import { stripUndefined } from "../src/lib/utils";
import { SCI10_CH5_TESTS } from "./seed-data/sci10-ch5-life-processes";
import { SCI10_CH6_TESTS } from "./seed-data/sci10-ch6-control-coordination";
import { SCI10_CH7_TESTS } from "./seed-data/sci10-ch7-reproduction";
import { SCI10_CH8_TESTS } from "./seed-data/sci10-ch8-heredity";
import { SCI10_BIO_COMBINED_MOCKS } from "./seed-data/sci10-bio-combined-mocks";
import type { SeedTestEntry } from "./seed-data/types";

const ALL_SCI10_BIO_TESTS: SeedTestEntry[] = [
  ...SCI10_CH5_TESTS,
  ...SCI10_CH6_TESTS,
  ...SCI10_CH7_TESTS,
  ...SCI10_CH8_TESTS,
  ...SCI10_BIO_COMBINED_MOCKS,
];

async function main() {
  const authed = await ensureAdminAuthenticated();
  if (!authed) {
    throw new Error("Admin authentication failed. Check ADMIN_EMAIL and ADMIN_PASSWORD in .env.local.");
  }

  console.log(`Seeding ${ALL_SCI10_BIO_TESTS.length} Class 10 Science (Biology) tests to Firestore...`);

  let totalQuestions = 0;
  for (const entry of ALL_SCI10_BIO_TESTS) {
    const { test, questions } = entry;
    if (test.questionCount !== questions.length) {
      throw new Error(`Mismatch for ${test.slug}: questionCount=${test.questionCount} vs ${questions.length}`);
    }

    const now = new Date().toISOString();
    await saveCanonicalTest({ ...test, updatedAt: now });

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
  console.log(`\nDone! Seeded ${ALL_SCI10_BIO_TESTS.length} tests (${totalQuestions} questions).`);
  console.log(`Total canonical tests in Firestore: ${allTests.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
