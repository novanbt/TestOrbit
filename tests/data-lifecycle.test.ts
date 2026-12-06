import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  fetchCanonicalCategories,
  saveCanonicalCategory,
  deleteCanonicalCategory,
} from "../src/lib/data/categoryService";
import {
  fetchCanonicalTaxonomy,
  saveCanonicalSubject,
  deleteCanonicalSubject,
} from "../src/lib/data/taxonomyService";
import {
  getAllCanonicalBundles,
  saveCanonicalBundle,
  deleteCanonicalBundle,
  getCanonicalBundleBySlug,
} from "../src/lib/data/bundleService";
import {
  enrollUserInBundle,
  enrollUserInTest,
  isUserEntitledToBundle,
  isUserEntitledToTest,
  getUserEnrolledBundles,
  getUserOwnershipData,
} from "../src/lib/data/entitlementService";
import {
  saveCanonicalTest,
  getCanonicalTestBySlug,
  getAllCanonicalTests,
  deleteCanonicalTest,
} from "../src/lib/data/testService";
import { stripUndefined } from "../src/lib/utils";

describe("TestOrbit Full Data Architecture & Backend Lifecycle Tests", () => {
  test("1. Category Lifecycle (Fetch, Save, Delete)", async () => {
    const initialCategories = await fetchCanonicalCategories();
    assert.ok(initialCategories.length >= 4, "Should have default categories");

    const testCat = {
      id: "cat-test-lifecycle",
      name: "Quantum Computing & AI",
      slug: "quantum-ai",
      description: "Advanced simulation category",
      iconName: "Cpu",
      testCount: 5,
    };

    const saved = await saveCanonicalCategory(testCat);
    assert.equal(saved.id, "cat-test-lifecycle");
    assert.equal(saved.slug, "quantum-ai");

    const withSaved = await fetchCanonicalCategories();
    assert.ok(
      withSaved.some((c) => c.id === "cat-test-lifecycle"),
      "Saved category should be present"
    );

    await deleteCanonicalCategory("cat-test-lifecycle", "quantum-ai");
    const afterDelete = await fetchCanonicalCategories();
    assert.ok(
      !afterDelete.some((c) => c.id === "cat-test-lifecycle"),
      "Deleted category should not be present"
    );
  });

  test("2. Taxonomy Subject & Topic Hierarchy Lifecycle", async () => {
    const initialTax = await fetchCanonicalTaxonomy();
    assert.ok(initialTax.length >= 4, "Should have base subjects");

    const newSubject = {
      id: "sub-biotech-001",
      name: "Biotechnology & Genetics",
      slug: "biotechnology-genetics",
      categoryId: "cat-competitive",
      topics: ["CRISPR & Gene Editing", "Recombinant DNA", "Bioinformatics"],
    };

    const saved = await saveCanonicalSubject(newSubject);
    assert.equal(saved.id, "sub-biotech-001");
    assert.equal(saved.topics.length, 3);

    const taxList = await fetchCanonicalTaxonomy();
    const found = taxList.find((s) => s.id === "sub-biotech-001");
    assert.ok(found, "Subject should exist in canonical taxonomy");
    assert.equal(found?.topics.length, 3);

    await deleteCanonicalSubject("sub-biotech-001");
    const afterDelete = await fetchCanonicalTaxonomy();
    assert.ok(
      !afterDelete.some((s) => s.id === "sub-biotech-001"),
      "Deleted subject should be removed"
    );
  });

  test("3. Test Series Bundle Creation, Resolution & Deletion", async () => {
    const initialBundles = getAllCanonicalBundles();
    assert.ok(Array.isArray(initialBundles), "Should return bundle collection");

    const customBundle = {
      id: "bundle-test-lifecycle",
      slug: "custom-gate-ds-ai-pack",
      title: "GATE Data Science & AI Complete Series",
      categoryId: "cat-competitive",
      categoryName: "Competitive Examinations",
      targetAudience: "GATE DA aspirants",
      shortDescription: "3 full length simulations for GATE DA.",
      description: "Comprehensive test series covering Linear Algebra, Probability, Machine Learning, and Python.",
      includedItems: [
        {
          testId: "test-002",
          testSlug: "gate-data-science-ai-grand-mock",
          testTitle: "GATE Data Science & AI Grand Mock",
          displayOrder: 1,
        },
      ],
      priceInPaise: 49900,
      originalPriceInPaise: 99900,
      discountPercentage: 50,
      status: "published" as const,
      published: true,
      accessDurationDays: 180,
      includedTestsCount: 1,
      isFeatured: true,
      tags: ["GATE", "AI", "Data Science"],
      createdAt: new Date().toISOString(),
    };

    await saveCanonicalBundle(customBundle);
    const lookup = getCanonicalBundleBySlug("custom-gate-ds-ai-pack");
    assert.ok(lookup, "Bundle should be found by slug");
    assert.equal(lookup?.id, "bundle-test-lifecycle");
    assert.equal(lookup?.priceInPaise, 49900);

    await deleteCanonicalBundle("bundle-test-lifecycle");
    const lookupAfter = getCanonicalBundleBySlug("custom-gate-ds-ai-pack");
    assert.equal(lookupAfter, undefined, "Bundle should be deleted");
  });

  test("4. User Bundle Enrollment & Entitlement Resolution", async () => {
    const userId = "candidate-test-usr-999";
    const bundle = {
      id: "bundle-entitlement-test",
      slug: "neet-physics-chem-pack",
      title: "NEET Physics & Chemistry Power Pack",
      categoryId: "cat-competitive",
      categoryName: "Competitive Examinations",
      targetAudience: "NEET Aspirants",
      shortDescription: "Complete test pack",
      description: "Description",
      includedItems: [
        {
          testId: "test-neet-p1",
          testSlug: "neet-physics-paper-1",
          testTitle: "NEET Physics Paper 1",
          displayOrder: 1,
        },
      ],
      priceInPaise: 29900,
      originalPriceInPaise: 59900,
      discountPercentage: 50,
      status: "published" as const,
      published: true,
      accessDurationDays: 90,
      includedTestsCount: 1,
      isFeatured: false,
      tags: ["NEET"],
      createdAt: new Date().toISOString(),
    };

    const res = await enrollUserInBundle(userId, bundle, {
      email: "testcandidate@testorbit.in",
      name: "Test Candidate",
    });

    assert.ok(res.success, "Bundle enrollment should succeed");
    assert.ok(res.orderId.startsWith("ord_bnd_"), "Order ID should be generated");

    const isEntitledToBundle = await isUserEntitledToBundle(userId, "neet-physics-chem-pack");
    assert.equal(isEntitledToBundle, true, "User should be entitled to the bundle");

    const isEntitledToTest = await isUserEntitledToTest(userId, "neet-physics-paper-1");
    assert.equal(isEntitledToTest, true, "User should be entitled to tests in the bundle");

    const bundles = await getUserEnrolledBundles(userId);
    assert.ok(bundles.length > 0, "User should have enrolled bundles");
    assert.equal(bundles[0].bundleId, "bundle-entitlement-test");
  });

  test("5. Individual Test Direct Enrollment", async () => {
    const userId = "candidate-direct-tst-888";
    const testItem = {
      id: "test-sat-math-level-2",
      slug: "sat-math-level-2",
      title: "SAT Math Level 2 Mock Examination",
      priceInPaise: 14900,
    };

    const res = await enrollUserInTest(userId, testItem, {
      email: "satstudent@testorbit.in",
      name: "SAT Student",
    });

    assert.ok(res.success, "Test enrollment should succeed");
    assert.ok(res.orderId.startsWith("ord_tst_"), "Test order ID should be generated");

    const isEntitled = await isUserEntitledToTest(userId, "sat-math-level-2");
    assert.equal(isEntitled, true, "User should be entitled to individual test");

    // Attempting duplicate enrollment should be idempotent and prevent multiple charges
    const dupRes = await enrollUserInTest(userId, testItem);
    assert.ok(dupRes.success, "Duplicate enrollment should return success without double charging");
    assert.equal(dupRes.orderId, "existing_entitlement", "Should return existing entitlement ID");
  });

  test("6. User Ownership Resolution & Attempt History Across Marketplace", async () => {
    const userId = "candidate-irene-mock-123";
    const testItem = {
      id: "test-cbse-10-physics",
      slug: "class-10-physics-full-syllabus-mock-test",
      title: "Class 10 Physics Full Syllabus Mock Test",
      priceInPaise: 0,
    };

    // User enrolls in the test
    await enrollUserInTest(userId, testItem, {
      email: "irene@example.com",
      name: "Irene",
    });

    const ownership = await getUserOwnershipData(userId);
    assert.ok(ownership.ownedTestKeys.has("test-cbse-10-physics"), "Should flag test ID as owned");
    assert.ok(
      ownership.ownedTestKeys.has("class-10-physics-full-syllabus-mock-test"),
      "Should flag test slug as owned"
    );

    const isEntitled = await isUserEntitledToTest(userId, "class-10-physics-full-syllabus-mock-test");
    assert.equal(isEntitled, true, "User Irene should be entitled to the test");
  });

  test("7. Mock Test Create, Edit (including Slug Rename), Sanitization & Delete Lifecycle", async () => {
    const sanitized = stripUndefined({
      title: "Sample",
      targetAudience: undefined,
      nested: { a: 1, b: undefined },
      arr: [{ x: 1, y: undefined }],
    });
    assert.equal("targetAudience" in sanitized, false, "Should strip top-level undefined");
    assert.equal("b" in sanitized.nested, false, "Should strip nested undefined");
    assert.equal("y" in sanitized.arr[0], false, "Should strip array item undefined");

    const created = await saveCanonicalTest({
      id: "test-crud-lifecycle-001",
      slug: "crud-lifecycle-test",
      title: "CRUD Lifecycle Test",
      categoryId: "cat-competitive",
      categoryName: "Competitive Exams",
      targetAudience: undefined,
      description: "Initial description",
      questionCount: 1,
      durationMinutes: 30,
      maxMarks: 10,
      difficulty: "Beginner",
      language: "English",
      priceInPaise: 0,
      isFree: true,
      topics: ["Topic A"],
      expectations: ["Expectation 1"],
      published: true,
      createdAt: new Date().toISOString(),
    });

    assert.equal("targetAudience" in created, false, "Saved test should omit undefined targetAudience");
    assert.ok(getCanonicalTestBySlug("crud-lifecycle-test", false), "Created test should be retrievable");

    // Edit title and rename slug
    await saveCanonicalTest({
      ...created,
      slug: "crud-lifecycle-test-v2",
      title: "CRUD Lifecycle Test Updated",
    });

    assert.equal(
      getCanonicalTestBySlug("crud-lifecycle-test", false),
      undefined,
      "Old slug should be removed after rename"
    );
    const updated = getCanonicalTestBySlug("crud-lifecycle-test-v2", false);
    assert.equal(updated?.title, "CRUD Lifecycle Test Updated");

    // Delete and verify removal
    await deleteCanonicalTest("test-crud-lifecycle-001", "crud-lifecycle-test-v2");
    assert.equal(getCanonicalTestBySlug("crud-lifecycle-test-v2", false), undefined);
    assert.ok(
      !getAllCanonicalTests().some((t) => t.id === "test-crud-lifecycle-001"),
      "Deleted test should not appear in canonical list"
    );
  });
});
