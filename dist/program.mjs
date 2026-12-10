// Proposed programme configuration. No awarding or redemption is activated.
export const program = {
  version: '7.0-review',
  approvalStatus: 'PENDING_APPROVAL',
  awardingEnabled: false,
  redemptionEnabled: false,
  packages: {
    START: ['CASA', 'OMNI', 'DEBIT'],
    PLUS: ['CASA', 'OMNI', 'CARD', 'SAVINGS']
  },
  plusCardRule: {approvalStatus: 'PENDING_APPROVAL', rule: null},
  points: [
    {id: 'product_piece', points: 10, frequency: 'once_per_piece'},
    {id: 'package', points: 30, frequency: 'once_per_package'},
    {id: 'plus_month', points: 100, frequency: 'once_per_qualified_month'},
    {id: 'challenge_bronze', points: 10, frequency: 'first_award'},
    {id: 'challenge_silver', points: 10, frequency: 'first_upgrade'},
    {id: 'challenge_gold', points: 10, frequency: 'first_upgrade'},
    {id: 'challenge_diamond', points: 20, frequency: 'first_upgrade'}
  ],
  unresolvedPolicies: ['START_500', 'TOP_RANKING', 'LONG_TERM_BONUS', 'TWELVE_MEDAL_GIFT', 'POINT_EXPIRY'],
  rewardTiers: [
    {points: 100, name: 'Quà nhỏ thương hiệu OCB'},
    {points: 250, name: 'Vật dụng cá nhân / voucher'},
    {points: 500, name: 'Bộ quà OCB'},
    {points: 1000, name: 'Quà giá trị cao'},
    {points: null, name: 'Quà thành tích đặc biệt'}
  ]
};
