import {
  AdvertSummaryDto,
  DEFAULT_FEATURE_FLAGS,
  PaginationMeta,
  PublicPlatformConfig,
} from '@nca/shared';
import { MOCK_ADVERTS, MockAdvertDetail } from './mock-data';

export interface AdvertSearchParams {
  q?: string;
  categoryId?: string;
  category?: string;
  campus?: string;
  sellerId?: string;
  institutionId?: string;
  campusId?: string;
  stateId?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export interface AdvertSearchResult {
  items: AdvertSummaryDto[];
  meta: PaginationMeta;
  isDemo?: boolean;
}

export async function getPublicPlatformConfig(): Promise<PublicPlatformConfig> {
  return {
    currency: 'NGN',
    currencySymbol: '₦',
    freeMaxActiveAdverts: 5,
    freeMaxPhotosPerAdvert: 5,
    advertTtlDays: 30,
    features: DEFAULT_FEATURE_FLAGS,
  };
}

export async function searchAdverts(
  params: AdvertSearchParams,
): Promise<AdvertSearchResult> {
  const filtered = MOCK_ADVERTS.filter((item) => {
    if (params.sellerId && item.sellerId !== params.sellerId) return false;
    if (
      (params.category || params.categoryId) &&
      item.categoryName.toLowerCase() !== (params.category || params.categoryId)?.toLowerCase()
    ) {
      return false;
    }
    if (
      (params.campus || params.campusId) &&
      item.campusName.toLowerCase() !== (params.campus || params.campusId)?.toLowerCase() &&
      item.institutionName.toLowerCase() !== (params.campus || params.campusId)?.toLowerCase()
    ) {
      return false;
    }
    if (params.minPrice !== undefined && item.priceNgn < params.minPrice) {
      return false;
    }
    if (params.maxPrice !== undefined && item.priceNgn > params.maxPrice) {
      return false;
    }
    if (params.q) {
      const q = params.q.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.campusName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(50, Math.max(1, params.limit ?? 20));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;

  return {
    items: filtered.slice(start, start + limit),
    meta: { page, limit, total, totalPages },
    isDemo: true,
  };
}

export async function getAdvertBySlug(
  slug: string,
): Promise<MockAdvertDetail | null> {
  const example = MOCK_ADVERTS.find((item) => item.slug === slug || item.id === slug);
  return example ? { ...example, isDemo: true } : null;
}

// The preview never sends analytics to a server.
export async function recordContactClick(_advertId: string) {
  // Demo only.
}
