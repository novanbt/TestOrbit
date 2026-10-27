import React from "react";
import Link from "next/link";
import { Clock, HelpCircle, ArrowUpRight, Check, CheckCircle2, RotateCcw, PlayCircle } from "lucide-react";
import { MockTest } from "@/types";
import { StoredAttempt } from "@/lib/firebase/firestoreService";
import { Badge } from "@/components/ui/Badge";
import { formatPriceInRupees, formatDuration } from "@/lib/utils";

interface TestCardProps {
  test: MockTest;
  isOwned?: boolean;
  latestAttempt?: StoredAttempt | null;
}

export function TestCard({ test, isOwned = false, latestAttempt }: TestCardProps) {
  const getDifficultyVariant = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "beginner":
        return "success";
      case "advanced":
        return "accent";
      default:
        return "secondary";
    }
  };

  return (
    <article
      className={`group flex flex-col justify-between p-5 bg-white rounded-xl transition-all duration-200 ${
        isOwned
          ? "border border-emerald-200/90 hover:border-emerald-300 hover:shadow-md shadow-2xs"
          : "border border-slate-200/90 hover:border-slate-300 hover:shadow-md"
      }`}
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant="default" size="sm" className="truncate max-w-[170px]">
            {test.categoryName}
          </Badge>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {isOwned && (
              <Badge
                variant="success"
                size="sm"
                className="font-bold flex items-center gap-1 bg-emerald-50 text-emerald-700 border-emerald-200 shadow-2xs"
              >
                <Check className="w-3 h-3" />
                Owned
              </Badge>
            )}
            {test.language && test.categoryId === "cat-languages" && (
              <Badge variant="accent" size="sm">
                {test.language}
              </Badge>
            )}
            <Badge variant={getDifficultyVariant(test.difficulty)} size="sm">
              {test.difficulty}
            </Badge>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-2 leading-snug">
          <Link href={`/tests/${test.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
            {test.title}
          </Link>
        </h3>

        {/* Short Description */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
          {test.description}
        </p>

        {/* Tags Row */}
        {test.tags && test.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            {test.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded-md font-medium bg-indigo-50/70 text-indigo-700 border border-indigo-100/60"
              >
                #{tag}
              </span>
            ))}
            {test.tags.length > 3 && (
              <span className="text-[10px] text-slate-400">+{test.tags.length - 3}</span>
            )}
          </div>
        )}

        {/* Attempt History Strip */}
        {latestAttempt && (
          <div className="flex items-center justify-between py-2 px-2.5 bg-emerald-50/90 rounded-lg text-xs text-emerald-900 mb-3 border border-emerald-200/90 shadow-2xs">
            <div className="flex items-center gap-1.5 min-w-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="font-semibold truncate">
                Completed {new Date(latestAttempt.completedAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0 ml-2 font-bold text-emerald-800">
              <span>{latestAttempt.marksScored}/{latestAttempt.maxMarks}</span>
              <span className="text-emerald-600">({latestAttempt.accuracyPercentage}%)</span>
            </div>
          </div>
        )}

        {/* Test Metrics Row */}
        <div className="flex items-center gap-4 py-2.5 px-3 bg-slate-50 rounded-lg text-xs text-slate-600 mb-4 border border-slate-100">
          <div className="flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
            <span>{test.questionCount} Questions</span>
          </div>
          <span className="text-slate-300">•</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{formatDuration(test.durationMinutes)}</span>
          </div>
          {test.maxMarks ? (
            <>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="hidden sm:inline text-slate-500">{test.maxMarks} Marks</span>
            </>
          ) : null}
        </div>
      </div>

      {/* Footer / Price & Action */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-[11px] text-slate-400 block font-normal">
            {isOwned ? "Access Status" : "Pricing"}
          </span>
          {isOwned ? (
            <span className="text-sm sm:text-base font-extrabold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              Owned
            </span>
          ) : (
            <span className="text-base font-bold text-slate-900">
              {formatPriceInRupees(test.priceInPaise)}
            </span>
          )}
        </div>

        {isOwned ? (
          <div className="flex items-center gap-1.5">
            <Link
              href={`/tests/${test.slug}/take`}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              {latestAttempt ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Test</span>
                </>
              ) : (
                <>
                  <PlayCircle className="w-3.5 h-3.5" />
                  <span>Start Test</span>
                </>
              )}
            </Link>
            <Link
              href={`/tests/${test.slug}`}
              className="inline-flex items-center p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors border border-transparent hover:border-slate-200"
              title="View full test overview"
              aria-label={`View details for ${test.title}`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <Link
            href={`/tests/${test.slug}`}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors border border-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            View Details
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
