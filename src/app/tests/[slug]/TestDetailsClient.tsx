"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Clock,
  HelpCircle,
  Award,
  Globe,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Share2,
  Check,
  Info,
  Layers,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { MockTest, TestBundle, BundleIncludedTestItem } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { formatPriceInRupees, formatDuration } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { isUserEntitledToTest, enrollUserInTest } from "@/lib/data/entitlementService";
import { enrollInTestServerAction } from "@/app/actions/bundleActions";
import { StoredAttempt, getUserDashboardData } from "@/lib/firebase/firestoreService";
import { getAllCanonicalPublishedBundles, fetchCanonicalPublishedBundles } from "@/lib/data/bundleService";

interface TestDetailsClientProps {
  test?: MockTest;
  initialTest?: MockTest;
}

export default function TestDetailsClient({ test: propTest, initialTest }: TestDetailsClientProps) {
  const { user } = useAuth();
  const baseTest = propTest || initialTest!;
  const [test, setTest] = useState<MockTest>(baseTest);
  const [bundles, setBundles] = useState<TestBundle[]>(getAllCanonicalPublishedBundles());
  const [copied, setCopied] = useState(false);
  const [isEntitled, setIsEntitled] = useState(false);
  const [previousAttempt, setPreviousAttempt] = useState<StoredAttempt | null>(null);
  const [isEnrolling, setIsEnrolling] = useState(false);

  useEffect(() => {
    fetchCanonicalPublishedBundles().then((fresh) => {
      if (Array.isArray(fresh)) setBundles(fresh);
    });
  }, []);

  useEffect(() => {
    if (!user?.id) {
      setIsEntitled(false);
      setPreviousAttempt(null);
      return;
    }

    let isMounted = true;
    const targetKey = baseTest.id || baseTest.slug;

    const checkStatus = async () => {
      const entitled = await isUserEntitledToTest(user.id, targetKey);
      if (isMounted) setIsEntitled(entitled);

      const data = await getUserDashboardData(user.id);
      if (isMounted && data.recentAttempts) {
        const att = data.recentAttempts.find(
          (a) =>
            a.testId === baseTest.id ||
            a.testId === test.id ||
            (baseTest.slug && a.testSlug.toLowerCase() === baseTest.slug.toLowerCase()) ||
            (test.slug && a.testSlug.toLowerCase() === test.slug.toLowerCase())
        );
        if (att) {
          setPreviousAttempt(att);
          setIsEntitled(true);
        }
      }
    };

    checkStatus();

    window.addEventListener("testorbit_entitlements_updated", checkStatus);
    return () => {
      isMounted = false;
      window.removeEventListener("testorbit_entitlements_updated", checkStatus);
    };
  }, [user?.id, baseTest.id, baseTest.slug, test.id, test.slug]);

  const parentBundle = React.useMemo(() => {
    return bundles.find(
      (b) =>
        b.includedItems?.some((i: BundleIncludedTestItem) => i.testSlug === test.slug || i.testId === test.id) ||
        b.includedTestSlugs?.includes(test.slug)
    );
  }, [bundles, test.slug, test.id]);


  useEffect(() => {
    if (propTest || initialTest) {
      setTest(propTest || initialTest!);
    }

    const targetSlug = baseTest.slug;

    // Fetch fresh canonical test directly from test service if needed
    import("@/lib/data/testService").then(({ fetchCanonicalTestBySlug }) => {
      fetchCanonicalTestBySlug(targetSlug).then((fresh) => {
        if (fresh) {
          setTest(fresh);
        }
      });
    });
  }, [baseTest.slug, propTest, initialTest]);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleEnrollTest = async () => {
    if (!user) return;
    setIsEnrolling(true);
    await enrollInTestServerAction(user.id, test.id || test.slug);
    await enrollUserInTest(user.id, {
      id: test.id,
      slug: test.slug,
      title: test.title,
      priceInPaise: test.priceInPaise,
    });
    setIsEntitled(true);
    setIsEnrolling(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: "Explore Tests", href: "/explore" },
          { label: test.categoryName, href: `/explore?category=${test.categoryId}` },
          { label: test.title },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
        {/* Left / Main Details Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge variant="default" size="sm">
                {test.categoryName}
              </Badge>
              <Badge variant="secondary" size="sm">
                {test.difficulty}
              </Badge>
              <Badge variant="primary" size="sm">
                Official Pattern
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug mb-3">
              {test.title}
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {test.description}
            </p>

            {/* Tags / Search Discovery Badges */}
            {test.tags && test.tags.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-semibold text-slate-500 mr-1">Tags:</span>
                {test.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/explore?q=${encodeURIComponent(tag)}`}
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 hover:bg-indigo-100 hover:border-indigo-200 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            ) : test.targetAudience ? (
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 flex items-start gap-2 mb-4">
                <span className="font-semibold text-slate-900 flex-shrink-0">
                  Target Audience:
                </span>
                <span>{test.targetAudience}</span>
              </div>
            ) : null}
          </div>

          {/* Key Specifications Grid */}
          <div>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-slate-500 mb-3">
              Test Specifications
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <HelpCircle className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs text-slate-500">Questions</span>
                </div>
                <div className="text-base font-bold text-slate-900">
                  {test.questionCount} Items
                </div>
              </div>

              <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs text-slate-500">Duration</span>
                </div>
                <div className="text-base font-bold text-slate-900">
                  {formatDuration(test.durationMinutes)}
                </div>
              </div>

              <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Award className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs text-slate-500">Max Marks</span>
                </div>
                <div className="text-base font-bold text-slate-900">
                  {test.maxMarks} Marks
                </div>
              </div>

              <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Globe className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs text-slate-500">Language</span>
                </div>
                <div className="text-base font-bold text-slate-900">
                  {test.language}
                </div>
              </div>
            </div>
          </div>

          {/* Topics Covered */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              Syllabus & Topics Covered
            </h2>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                {test.topics.map((topic, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* What the Learner Can Expect */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-3">
              What You Can Expect
            </h2>
            <div className="space-y-2.5">
              {test.expectations.map((exp, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-slate-50/70 border border-slate-200/80 rounded-lg text-xs text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{exp}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Examination Guidelines */}
          <section className="p-4 bg-indigo-50/70 border border-indigo-200/80 rounded-xl">
            <div className="flex items-start gap-3">
              <Info className="w-4 h-4 text-indigo-700 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-semibold text-indigo-900">
                  Examination Preparation Guidelines
                </h3>
                <p className="text-xs text-indigo-800 mt-1 leading-relaxed">
                  This mock assessment follows standard examination marking schemes and sectional timing. Review the syllabus coverage and question blueprint above to benchmark your exam readiness.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right / Pricing & Purchase Card (Sticky on desktop) */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 bg-white border border-slate-200 rounded-xl shadow-xs space-y-5">
            <div>
              <span className="text-xs text-slate-400 font-medium block">
                {isEntitled ? "Access Status" : "Standard Enrolment"}
              </span>
              {isEntitled ? (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl font-extrabold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    Owned & Active
                  </span>
                </div>
              ) : (
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-extrabold text-slate-900">
                    {formatPriceInRupees(test.priceInPaise)}
                  </span>
                  {test.isFree && (
                    <Badge variant="success" size="sm">
                      Free Trial Mock
                    </Badge>
                  )}
                </div>
              )}
              <p className="text-[11px] text-slate-500 mt-1">
                {isEntitled
                  ? "You have full unlimited access to this mock examination."
                  : "Inclusive of all question papers & detailed solutions."}
              </p>
            </div>

            {/* Previous attempt history card */}
            {previousAttempt && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Previous Attempt Recorded
                  </span>
                  <span className="text-[11px] text-emerald-700 font-medium">
                    {new Date(previousAttempt.completedAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-emerald-900 pt-0.5">
                  <span>Score: <strong>{previousAttempt.marksScored}/{previousAttempt.maxMarks}</strong></span>
                  <span>•</span>
                  <span>Accuracy: <strong className="text-emerald-700">{previousAttempt.accuracyPercentage}%</strong></span>
                  <span>•</span>
                  <span>{Math.round(previousAttempt.timeTakenSeconds / 60)} mins</span>
                </div>
              </div>
            )}

            {isEntitled && !previousAttempt && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                <span className="text-xs font-bold text-emerald-800 block">
                  ✓ Full Access Unlocked
                </span>
                <span className="text-[10px] text-emerald-700">
                  Included in your active course / bundle entitlements
                </span>
              </div>
            )}

            {parentBundle && !isEntitled && (
              <div className="p-3 bg-indigo-50/80 border border-indigo-200 rounded-xl space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Curated Bundle Available</span>
                </div>
                <p className="text-[11px] text-indigo-800 leading-snug">
                  This test is part of <strong>{parentBundle.title}</strong> ({parentBundle.includedTestsCount} tests for {formatPriceInRupees(parentBundle.priceInPaise)}).
                </p>
                <Link
                  href={`/series/${parentBundle.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 hover:underline pt-0.5"
                >
                  <span>Explore Bundle ({parentBundle.discountPercentage}% OFF)</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}


            {/* Purchase / Start Test CTA */}
            <div className="space-y-2.5">
              {isEntitled ? (
                <Link href={`/tests/${test.slug}/take`} className="block">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full h-11 px-3 text-xs sm:text-sm font-semibold gap-2 whitespace-nowrap shadow-xs bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    {previousAttempt ? (
                      <>
                        <RotateCcw className="w-4 h-4 flex-shrink-0" />
                        <span>Retake Mock Test</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-4 h-4 flex-shrink-0" />
                        <span>Start Mock Test</span>
                      </>
                    )}
                  </Button>
                </Link>
              ) : user ? (
                test.isFree ? (
                  <Link href={`/tests/${test.slug}/take`} className="block">
                    <Button
                      variant="primary"
                      size="md"
                      className="w-full h-11 px-3 text-xs sm:text-sm font-semibold gap-2 whitespace-nowrap shadow-xs bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      <BookOpen className="w-4 h-4 flex-shrink-0" />
                      <span>Start Free Mock</span>
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant="primary"
                    size="md"
                    disabled={isEnrolling}
                    onClick={handleEnrollTest}
                    className="w-full h-11 px-3 text-xs sm:text-sm font-semibold gap-2 whitespace-nowrap shadow-xs bg-indigo-600 hover:bg-indigo-700 text-white"
                  >
                    <BookOpen className="w-4 h-4 flex-shrink-0" />
                    <span>{isEnrolling ? "Unlocking Access..." : `Buy Test (${formatPriceInRupees(test.priceInPaise)})`}</span>
                  </Button>
                )
              ) : (
                <div className="space-y-2">
                  <Link
                    href={`/signup?redirect=${encodeURIComponent(`/tests/${test.slug}/take`)}`}
                    className="block"
                  >
                    <Button
                      variant="primary"
                      size="md"
                      className="w-full h-11 px-3 text-xs sm:text-sm font-semibold gap-2 whitespace-nowrap shadow-xs bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      <BookOpen className="w-4 h-4 flex-shrink-0" />
                      <span>Sign Up & Start Mock</span>
                    </Button>
                  </Link>
                  <p className="text-[11px] text-center text-slate-500">
                    Already registered?{" "}
                    <Link
                      href={`/login?redirect=${encodeURIComponent(`/tests/${test.slug}/take`)}`}
                      className="text-indigo-600 font-semibold hover:underline"
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              )}
              <p className="text-[10px] text-center text-slate-400 pt-1">
                Instant CBT Simulation • Verified Solutions Included
              </p>
            </div>

            {/* Summary List */}
            <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex items-center justify-between">
                <span>Access Validity</span>
                <span className="font-medium text-slate-900">Unlimited / 1 Year</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Assessment Format</span>
                <span className="font-medium text-slate-900">CBT Simulation</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Detailed Explanations</span>
                <span className="font-medium text-slate-900">Included</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Instant Scorecard</span>
                <span className="font-medium text-slate-900">Yes</span>
              </div>
            </div>

            {/* Share link */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-center">
              <button
                onClick={handleShare}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Link copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share test details</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
