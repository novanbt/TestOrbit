import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../src/lib/firebase/client";
import { ensureAdminAuthenticated } from "../src/lib/firebase/serverAuth";
import { saveCanonicalTest, fetchCanonicalTests } from "../src/lib/data/testService";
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
import type { SeedTestEntry } from "./seed-data/types";

const ALL_PHY12_TESTS: SeedTestEntry[] = [
  ...PHY12_CH1_TESTS,
  ...PHY12_CH2_TESTS,
  ...PHY12_CH3_TESTS,
  ...PHY12_CH4_TESTS,
  ...PHY12_CH5_TESTS,
  ...PHY12_CH6_TESTS,
  ...PHY12_CH7_TESTS,
  ...PHY12_CH8_TESTS,
  ...PHY12_COMBINED_MOCKS,
];

async function main() {
  const authed = await ensureAdminAuthenticated();
  if (!authed) {
    throw new Error("Admin authentication failed. Check ADMIN_EMAIL and ADMIN_PASSWORD in .env.local.");
  }

  console.log(`Seeding ${ALL_PHY12_TESTS.length} Class 12 Physics (Part 1, Ch 1-8) tests to Firestore...`);

  let totalQuestions = 0;
  for (const entry of ALL_PHY12_TESTS) {
    const { test, questions } = entry;
    if (test.questionCount !== questions.length) {
      throw new Error(`Mismatch for ${test.slug}: questionCount=${test.questionCount} vs ${questions.length}`);
    }

    const now = new Date().toISOString();
    const physicsTest = {
      ...test,
      targetAudience: "CBSE Class 12 Science, JEE Main, NEET UG, and State Board Physics students.",
      expectations: [
        test.expectations[0],
        "100% aligned with NCERT Class 12 Physics textbook concepts, derivations, and numericals.",
        "Detailed step-by-step explanations provided immediately after test submission.",
      ],
      updatedAt: now,
    };

    await saveCanonicalTest(physicsTest);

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
  console.log(`\nDone! Seeded ${ALL_PHY12_TESTS.length} tests (${totalQuestions} questions).`);
  console.log(`Total canonical tests in Firestore: ${allTests.length}`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
