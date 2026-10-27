"use client";

import React, { useState, useEffect } from "react";
import { MockTest } from "@/types";
import { TestCard } from "./TestCard";
import { useAuth } from "@/context/AuthContext";
import { getUserOwnershipData, UserOwnershipData } from "@/lib/data/entitlementService";

interface FeaturedTestsClientProps {
  initialTests: MockTest[];
}

export function FeaturedTestsClient({ initialTests }: FeaturedTestsClientProps) {
  const { user } = useAuth();
  const [tests, setTests] = useState<MockTest[]>(initialTests !== undefined ? initialTests : []);
  const [ownershipData, setOwnershipData] = useState<UserOwnershipData>({
    ownedTestKeys: new Set(),
    ownedBundleKeys: new Set(),
    attemptsByTestKey: new Map(),
    recentAttempts: [],
    enrolledBundles: [],
  });

  useEffect(() => {
    if (initialTests !== undefined) {
      setTests(initialTests);
    }

    // Refresh from Firestore upon mount to guarantee live freshness
    import("@/lib/data/testService").then(({ fetchCanonicalFeaturedTests }) => {
      fetchCanonicalFeaturedTests().then((fresh) => {
        if (Array.isArray(fresh)) {
          setTests(fresh);
        }
      });
    });
  }, [initialTests]);

  useEffect(() => {
    if (!user?.id) {
      setOwnershipData({
        ownedTestKeys: new Set(),
        ownedBundleKeys: new Set(),
        attemptsByTestKey: new Map(),
        recentAttempts: [],
        enrolledBundles: [],
      });
      return;
    }

    let isMounted = true;
    const loadOwnership = () => {
      getUserOwnershipData(user.id).then((data) => {
        if (isMounted) setOwnershipData(data);
      });
    };

    loadOwnership();
    window.addEventListener("testorbit_entitlements_updated", loadOwnership);
    return () => {
      isMounted = false;
      window.removeEventListener("testorbit_entitlements_updated", loadOwnership);
    };
  }, [user?.id]);

  if (tests.length === 0) {
    return (
      <div className="text-center py-12 px-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/50">
        <p className="text-sm font-medium text-slate-600">No mock tests currently published</p>
        <p className="text-xs text-slate-400 mt-1">Check back soon or explore our curated test series bundles below.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {tests.map((test) => {
        const isOwned =
          ownershipData.ownedTestKeys.has(test.id) ||
          ownershipData.ownedTestKeys.has(test.slug.toLowerCase());
        const latestAttempt =
          ownershipData.attemptsByTestKey.get(test.id) ||
          ownershipData.attemptsByTestKey.get(test.slug.toLowerCase()) ||
          null;
        return (
          <TestCard
            key={test.id}
            test={test}
            isOwned={isOwned}
            latestAttempt={latestAttempt}
          />
        );
      })}
    </div>
  );
}
