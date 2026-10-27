"use client";

import React, { useState, useEffect } from "react";
import { TestBundle } from "@/types";
import { TestSeriesCard } from "./TestSeriesCard";
import { useAuth } from "@/context/AuthContext";
import { getUserOwnershipData, UserOwnershipData } from "@/lib/data/entitlementService";

interface FeaturedSeriesClientProps {
  initialSeries: TestBundle[];
}

export function FeaturedSeriesClient({ initialSeries }: FeaturedSeriesClientProps) {
  const { user } = useAuth();
  const [seriesList, setSeriesList] = useState<TestBundle[]>(
    initialSeries !== undefined ? initialSeries : []
  );
  const [ownershipData, setOwnershipData] = useState<UserOwnershipData>({
    ownedTestKeys: new Set(),
    ownedBundleKeys: new Set(),
    attemptsByTestKey: new Map(),
    recentAttempts: [],
    enrolledBundles: [],
  });

  useEffect(() => {
    if (initialSeries !== undefined) {
      setSeriesList(initialSeries);
    }

    // Refresh from Firestore upon mount to guarantee live freshness
    import("@/lib/data/bundleService").then(({ fetchCanonicalFeaturedBundles }) => {
      fetchCanonicalFeaturedBundles().then((fresh) => {
        if (Array.isArray(fresh)) {
          setSeriesList(fresh);
        }
      });
    });
  }, [initialSeries]);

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

  if (seriesList.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl">
        <p className="text-xs text-slate-500">
          New test series packages are being prepared by curriculum experts.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {seriesList.map((series) => {
        const isOwned =
          ownershipData.ownedBundleKeys.has(series.id) ||
          ownershipData.ownedBundleKeys.has(series.slug.toLowerCase());
        return (
          <TestSeriesCard
            key={series.id}
            series={series}
            isOwned={isOwned}
          />
        );
      })}
    </div>
  );
}
