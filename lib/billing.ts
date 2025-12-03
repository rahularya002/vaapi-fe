export const USER_RATE_PER_MINUTE = 0.2; // USD
export const USD_PER_CREDIT = 1; // 1 credit per $1 by default
export const BASE_CREDITS_PER_DOLLAR = 1;
export const MINUTES_PER_CREDIT = 1 / USER_RATE_PER_MINUTE; // 5 minutes per credit

export function usdToCredits(amount: number) {
  return Math.max(0, amount) * BASE_CREDITS_PER_DOLLAR;
}

export function creditsToMinutes(credits: number) {
  return credits * MINUTES_PER_CREDIT;
}

export function usdToMinutes(amount: number) {
  return creditsToMinutes(usdToCredits(amount));
}

export function applyBonusCredits(baseCredits: number, bonusCredits = 0) {
  return Math.max(0, baseCredits) + Math.max(0, bonusCredits);
}

