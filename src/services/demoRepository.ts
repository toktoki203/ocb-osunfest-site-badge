import type { BadgeStatus } from "../domain/status";

export const DEMO_SALE_CODE = "OSF-PLUS-FULL-1111";

export interface DemoProfile {
  saleCode: string;
  displayName: string;
  productTier: "START" | "PLUS";
  miniBadgeStatuses: Record<string, BadgeStatus>;
  unlockedPuzzlePieceIds: string[];
  monthlyBadgeIds: string[];
  challengeStatuses: Record<string, BadgeStatus>;
}

const demoProfile: DemoProfile = {
  saleCode: DEMO_SALE_CODE,
  displayName: "OSUNFEST Demo Member",
  productTier: "PLUS",
  miniBadgeStatuses: {
    casa: "ACHIEVED",
    omni: "ACHIEVED",
    card: "ACHIEVED",
    savings: "ACHIEVED",
  },
  unlockedPuzzlePieceIds: ["piece-1", "piece-2", "piece-3", "piece-4"],
  monthlyBadgeIds: ["month-11"],
  challengeStatuses: {
    "account-1": "ACHIEVED",
    "omni-1": "ACHIEVED",
    "debit-1": "IN_PROGRESS",
    "savings-1": "PENDING",
  },
};

/**
 * Demo-only lookup. Replace this adapter with an authorized backend API
 * only after SSO, data governance and business rules are approved.
 */
export function lookupSaleCode(value: string): DemoProfile | null {
  const normalized = value.trim().toUpperCase();
  if (normalized !== DEMO_SALE_CODE) return null;
  return demoProfile;
}

export function getChallengeStatus(profile: DemoProfile, badgeId: string): BadgeStatus {
  return profile.challengeStatuses[badgeId] ?? "LOCKED";
}