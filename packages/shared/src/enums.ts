/**
 * User and Admin roles aligned with Section 9.4.2 & 9.8 (Q19).
 */
export enum UserRole {
  STUDENT = 'STUDENT',
  SELLER = 'SELLER',
  BUSINESS = 'BUSINESS',
  MODERATOR = 'MODERATOR',
  FINANCE = 'FINANCE',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

export enum UserStatus {
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  BLOCKED = 'BLOCKED',
}

export enum AdvertStatus {
  PENDING_REVIEW = 'PENDING_REVIEW',
  ACTIVE = 'ACTIVE',
  SOLD = 'SOLD',
  EXPIRED = 'EXPIRED',
  HIDDEN = 'HIDDEN', // e.g., when a premium subscription expires (Q10)
  REJECTED = 'REJECTED',
  REMOVED = 'REMOVED',
}

/**
 * Payment Status Flow (Section 9.4.3):
 * Pending -> Awaiting Verification -> Approved -> Active -> Expired
 * Alternate endings: Rejected, Refunded, Cancelled
 */
export enum PaymentStatus {
  PENDING = 'PENDING',
  AWAITING_VERIFICATION = 'AWAITING_VERIFICATION',
  APPROVED = 'APPROVED',
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  REJECTED = 'REJECTED',
  REFUNDED = 'REFUNDED',
  CANCELLED = 'CANCELLED',
}

export enum PaymentMethod {
  MANUAL_TRANSFER = 'MANUAL_TRANSFER',
  PAYSTACK = 'PAYSTACK',
  FLUTTERWAVE = 'FLUTTERWAVE',
}

export enum RevenuePurpose {
  FEATURED_ADVERT = 'FEATURED_ADVERT',
  PAID_PROMOTION = 'PAID_PROMOTION',
  PREMIUM_SUBSCRIPTION = 'PREMIUM_SUBSCRIPTION',
  SPONSORED_AD = 'SPONSORED_AD',
  STOREFRONT = 'STOREFRONT',
}

/**
 * Feature switches controlled from Admin Dashboard (Section 9.5.2).
 * All revenue switches default to false at Phase 0 launch.
 */
export enum FeatureSwitchKey {
  FEATURED_ADVERTS = 'feature.featured_adverts',
  PAID_PROMOTIONS = 'feature.paid_promotions',
  PREMIUM_ACCOUNTS = 'feature.premium_accounts',
  SPONSORED_ADS = 'feature.sponsored_ads',
  STOREFRONTS = 'feature.storefronts',
  ONLINE_PAYMENTS = 'feature.online_payments',
  REQUIRE_LOGIN_TO_CONTACT = 'policy.require_login_to_contact',
  PRE_MODERATE_NEW_SELLERS = 'policy.pre_moderate_new_sellers',
}

export type FeatureFlagsMap = Record<FeatureSwitchKey, boolean>;

export const DEFAULT_FEATURE_FLAGS: FeatureFlagsMap = {
  [FeatureSwitchKey.FEATURED_ADVERTS]: false,
  [FeatureSwitchKey.PAID_PROMOTIONS]: false,
  [FeatureSwitchKey.PREMIUM_ACCOUNTS]: false,
  [FeatureSwitchKey.SPONSORED_ADS]: false,
  [FeatureSwitchKey.STOREFRONTS]: false,
  [FeatureSwitchKey.ONLINE_PAYMENTS]: false,
  [FeatureSwitchKey.REQUIRE_LOGIN_TO_CONTACT]: false,
  [FeatureSwitchKey.PRE_MODERATE_NEW_SELLERS]: true,
};
