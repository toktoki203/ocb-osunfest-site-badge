import type { BadgeStatus } from "../domain/status";

export interface BadgeDefinition {
  id: string;
  title: string;
  category: string;
  description: string;
  requirement: string;
  icon: string;
}

export interface PuzzlePiece {
  id: string;
  title: string;
  subtitle: string;
}

export const miniBadges: BadgeDefinition[] = [
  {
    id: "casa",
    title: "Tài khoản vững vàng",
    category: "CASA",
    description: "Duy trì số dư tài khoản thanh toán đủ điều kiện.",
    requirement: "CASA không nhận lương, số dư từ 100.000 VND.",
    icon: "◉",
  },
  {
    id: "omni",
    title: "Chủ động trên OMNI",
    category: "OMNI",
    description: "Phát sinh giao dịch trên kênh ngân hàng số.",
    requirement: "Tối thiểu 1 giao dịch chuyển tiền, nạp tiền hoặc thanh toán hóa đơn.",
    icon: "⌁",
  },
  {
    id: "card",
    title: "Chi tiêu qua thẻ",
    category: "CARD",
    description: "Sử dụng thẻ thanh toán theo điều kiện chương trình.",
    requirement: "START: Debit. PLUS: Debit/Credit.",
    icon: "▤",
  },
  {
    id: "savings",
    title: "Tích lũy tương lai",
    category: "SAVINGS",
    description: "Bắt đầu tích lũy với sản phẩm tiết kiệm phù hợp.",
    requirement: "E-Savings/Flexi Savings từ 1.000.000 VND; theo rule PLUS.",
    icon: "✧",
  },
];

export const puzzlePieces: PuzzlePiece[] = [
  { id: "piece-1", title: "Nền tảng", subtitle: "Tài khoản" },
  { id: "piece-2", title: "Chủ động", subtitle: "OMNI" },
  { id: "piece-3", title: "Chi tiêu", subtitle: "Thẻ" },
  { id: "piece-4", title: "Tích lũy", subtitle: "Savings" },
  { id: "piece-5", title: "Bứt phá", subtitle: "Thử thách" },
];

export const monthlyBadges: BadgeDefinition[] = Array.from({ length: 12 }, (_, index) => {
  const month = index + 1;
  return {
    id: "month-" + String(month).padStart(2, "0"),
    title: "Tháng " + String(month).padStart(2, "0"),
    category: "MONTHLY",
    description: "Huy hiệu ghi nhận hành trình Product Holding trong tháng.",
    requirement: "Điều kiện và kỳ ghi nhận cần theo rule được phê duyệt.",
    icon: month === 11 ? "✦" : String(month).padStart(2, "0"),
  };
});

const challengeGroups = [
  {
    key: "account",
    category: "TÀI KHOẢN",
    icon: "◉",
    titles: ["Khởi đầu vững vàng", "Duy trì số dư", "Tài khoản chủ động", "Nền tảng bền vững", "Tài khoản đa tiện ích"],
  },
  {
    key: "omni",
    category: "OMNI",
    icon: "⌁",
    titles: ["Giao dịch đầu tiên", "Thanh toán tiện lợi", "Kết nối mỗi ngày", "Ngân hàng số chủ động", "Thành thạo OMNI"],
  },
  {
    key: "debit",
    category: "DEBIT",
    icon: "▤",
    titles: ["Chạm thẻ đầu tiên", "Chi tiêu thông minh", "Bạn đồng hành Debit", "Thanh toán không tiền mặt", "Debit Explorer"],
  },
  {
    key: "credit",
    category: "CREDIT",
    icon: "◇",
    titles: ["Làm chủ chi tiêu", "Thanh toán đúng hạn", "Credit Companion", "Chi tiêu có kế hoạch", "Credit Explorer"],
  },
  {
    key: "savings",
    category: "SAVINGS",
    icon: "✧",
    titles: ["Bắt đầu tích lũy", "Mục tiêu đầu tiên", "Kiên trì tiết kiệm", "Tương lai vững vàng", "Savings Explorer"],
  },
];

export const challengeBadges: BadgeDefinition[] = challengeGroups.flatMap((group) =>
  group.titles.map((title, index) => ({
    id: group.key + "-" + (index + 1),
    title,
    category: group.category,
    description: "Huy hiệu thử thách thuộc nhóm " + group.category + ".",
    requirement: "Điều kiện chi tiết chờ xác nhận từ bộ quy tắc nghiệp vụ chính thức.",
    icon: group.icon,
  })),
);

export interface TierFrame {
  id: string;
  title: string;
  subtitle: string;
  status: BadgeStatus;
  tone: "silver" | "gold" | "diamond";
}

export const tierFrames: TierFrame[] = [
  { id: "silver", title: "Silver", subtitle: "Khung ghi nhận cấp Silver", status: "LOCKED", tone: "silver" },
  { id: "gold", title: "Gold", subtitle: "Khung ghi nhận cấp Gold", status: "LOCKED", tone: "gold" },
  { id: "diamond", title: "Diamond", subtitle: "Khung ghi nhận cấp Diamond", status: "LOCKED", tone: "diamond" },
];