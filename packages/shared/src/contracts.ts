import { FeatureFlagsMap, PaymentStatus, UserRole } from "./enums";

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: PaginationMeta;
  timestamp: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PublicPlatformConfig {
  currency: "NGN";
  currencySymbol: "\u20A6";
  freeMaxActiveAdverts: number;
  freeMaxPhotosPerAdvert: number;
  advertTtlDays: number;
  features: FeatureFlagsMap;
}

export interface AdvertSummaryDto {
  id: string;
  slug: string;
  title: string;
  priceNgn: number;
  thumbnailUrl: string | null;
  categoryName: string;
  institutionName: string;
  campusName: string;
  stateName: string;
  isFeatured: boolean;
  isSponsored?: boolean;
  createdAt: string;
  condition?: string;
  isNegotiable?: boolean;
  listingDetails?: {
    listingType?: "For sale" | "Rent" | "Service";
    pricePeriod?: string;
    summary?: string;
  };
}

export interface AuthUserDto {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  role: UserRole;
  isVerifiedStudent: boolean;
  isPremium: boolean;
}

/**
 * Valid transitions for the payment state machine (Section 9.4.3).
 */
export const ALLOWED_PAYMENT_TRANSITIONS: Record<PaymentStatus, PaymentStatus[]> = {
  [PaymentStatus.PENDING]: [
    PaymentStatus.AWAITING_VERIFICATION,
    PaymentStatus.APPROVED, // automatic gateway confirmation
    PaymentStatus.CANCELLED,
  ],
  [PaymentStatus.AWAITING_VERIFICATION]: [
    PaymentStatus.APPROVED,
    PaymentStatus.REJECTED,
    PaymentStatus.CANCELLED,
  ],
  [PaymentStatus.APPROVED]: [PaymentStatus.ACTIVE, PaymentStatus.REFUNDED],
  [PaymentStatus.ACTIVE]: [PaymentStatus.EXPIRED, PaymentStatus.REFUNDED],
  [PaymentStatus.EXPIRED]: [],
  [PaymentStatus.REJECTED]: [],
  [PaymentStatus.REFUNDED]: [],
  [PaymentStatus.CANCELLED]: [],
};

export function canTransitionPayment(
  from: PaymentStatus,
  to: PaymentStatus,
): boolean {
  return ALLOWED_PAYMENT_TRANSITIONS[from]?.includes(to) ?? false;
}
