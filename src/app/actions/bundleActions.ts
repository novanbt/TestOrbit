"use server";

import { revalidatePath } from "next/cache";
import { getCanonicalBundleById } from "@/lib/data/bundleService";
import { getCanonicalTestBySlug } from "@/lib/data/testService";
import { getTestBySlug } from "@/data/tests";
import {
  enrollUserInBundle,
  enrollUserInTest,
  isUserEntitledToBundle,
  isUserEntitledToTest,
} from "@/lib/data/entitlementService";

export interface BundleActionResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Server action to securely fulfill a bundle purchase and grant access to all included tests.
 */
export async function enrollInBundleServerAction(
  userId: string,
  bundleId: string
): Promise<BundleActionResponse<{ orderId: string; message: string }>> {
  try {
    if (!userId || !bundleId) {
      return { success: false, error: "User ID and Bundle ID are required." };
    }

    const bundle = getCanonicalBundleById(bundleId);
    if (!bundle) {
      return { success: false, error: "Test bundle not found." };
    }

    if (!bundle.published && bundle.status !== "published") {
      return {
        success: false,
        error: "This test bundle is currently unpublished and not available for enrollment.",
      };
    }

    const alreadyEnrolled = await isUserEntitledToBundle(userId, bundle.id);
    if (alreadyEnrolled) {
      return {
        success: true,
        data: {
          orderId: "existing_entitlement",
          message: `You already own ${bundle.title}. Full access is already unlocked!`,
        },
      };
    }

    const result = await enrollUserInBundle(userId, bundle);
    if (!result.success) {
      return { success: false, error: result.message };
    }

    try {
      revalidatePath("/dashboard");
      revalidatePath("/explore");
      revalidatePath(`/series/${bundle.slug}`);
      revalidatePath(`/test-series/${bundle.slug}`);
    } catch {}

    return {
      success: true,
      data: {
        orderId: result.orderId,
        message: result.message,
      },
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return { success: false, error: message };
  }
}

/**
 * Server action to securely fulfill an individual test enrollment/purchase.
 */
export async function enrollInTestServerAction(
  userId: string,
  testSlugOrId: string
): Promise<BundleActionResponse<{ orderId: string; message: string }>> {
  try {
    if (!userId || !testSlugOrId) {
      return { success: false, error: "User ID and Test ID are required." };
    }

    const test =
      getCanonicalTestBySlug(testSlugOrId, false) ||
      getTestBySlug(testSlugOrId);

    if (!test) {
      return { success: false, error: "Mock test not found." };
    }

    const alreadyEntitled = await isUserEntitledToTest(userId, test.id || test.slug);
    if (alreadyEntitled) {
      return {
        success: true,
        data: {
          orderId: "existing_entitlement",
          message: `You already own ${test.title}. Full access is already unlocked!`,
        },
      };
    }

    const result = await enrollUserInTest(userId, {
      id: test.id,
      slug: test.slug,
      title: test.title,
      priceInPaise: test.priceInPaise,
    });

    if (!result.success) {
      return { success: false, error: result.message };
    }

    try {
      revalidatePath("/dashboard");
      revalidatePath("/explore");
      revalidatePath(`/tests/${test.slug}`);
    } catch {}

    return {
      success: true,
      data: {
        orderId: result.orderId,
        message: result.message,
      },
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return { success: false, error: message };
  }
}
