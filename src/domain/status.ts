export type BadgeStatus =
  | "ACHIEVED"
  | "LOCKED"
  | "IN_PROGRESS"
  | "PENDING"
  | "UPGRADED"
  | "EXPIRED"
  | "NOT_APPLICABLE"
  | "PERIOD_CLOSED";

export const STATUS_LABELS: Record<BadgeStatus, string> = {
  ACHIEVED: "Đã đạt",
  LOCKED: "Chưa mở",
  IN_PROGRESS: "Đang thực hiện",
  PENDING: "Chờ xác nhận",
  UPGRADED: "Đã nâng hạng",
  EXPIRED: "Đã hết hạn",
  NOT_APPLICABLE: "Không áp dụng",
  PERIOD_CLOSED: "Đã đóng kỳ",
};

export function statusLabel(status: BadgeStatus): string {
  return STATUS_LABELS[status];
}

export function statusClass(status: BadgeStatus): string {
  return status.toLowerCase().replaceAll("_", "-");
}

export function isUnlocked(status: BadgeStatus): boolean {
  return status === "ACHIEVED" || status === "UPGRADED";
}