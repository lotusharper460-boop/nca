import {
  AdvertSummaryDto,
  ApiResponse,
  DEFAULT_FEATURE_FLAGS,
  PaginationMeta,
  PublicPlatformConfig,
} from '@nca/shared';
import { MOCK_ADVERTS, MockAdvertDetail } from './mock-data';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

async function fetchApi<T>(path: string, init?: RequestInit): Promise<T> {
  const method = init?.method?.toUpperCase() ?? 'GET';
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...(method === 'GET' ? { next: { revalidate: 30 } } : { cache: 'no-store' as RequestCache }),
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status} on ${path}`);
  }

  const json = (await res.json()) as ApiResponse<T>;
  return json.data;
}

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
  try {
    return await fetchApi<PublicPlatformConfig>('/settings/public');
  } catch {
    return {
      currency: 'NGN',
      currencySymbol: '₦',
      freeMaxActiveAdverts: 5,
      freeMaxPhotosPerAdvert: 5,
      advertTtlDays: 30,
      features: DEFAULT_FEATURE_FLAGS,
    };
  }
}

export async function searchAdverts(
  params: AdvertSearchParams,
): Promise<AdvertSearchResult> {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  try {
    // A successful empty response is meaningful: it means genuinely no
    // listings match. Only a network/API failure falls back to local fixtures.
    return await fetchApi<AdvertSearchResult>(`/adverts?${query.toString()}`);
  } catch {
    // Prototype/demo fallback while the backend is offline.
  }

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
  try {
    const raw = await fetchApi<MockAdvertDetail & {
      images?: { url: string }[];
      category?: { name: string };
      campus?: { name: string };
      institution?: { name: string; state?: { name: string } };
      seller?: { id?: string; fullName?: string; avatarUrl?: string; isVerifiedStudent?: boolean; createdAt?: string };
      viewsCount?: number;
      contactClicks?: number;
    }>(`/adverts/${encodeURIComponent(slug)}`);
    const imageUrls = raw.images?.map((image) => image.url).filter(Boolean) ?? raw.imageUrls ?? [];
    return {
      ...raw,
      priceNgn: Number(raw.priceNgn),
      thumbnailUrl: imageUrls[0] ?? raw.thumbnailUrl ?? null,
      imageUrls,
      categoryName: raw.category?.name ?? raw.categoryName ?? "General",
      campusName: raw.campus?.name ?? raw.campusName ?? "",
      institutionName: raw.institution?.name ?? raw.institutionName ?? "",
      stateName: raw.institution?.state?.name ?? raw.stateName ?? "",
      sellerName: raw.seller?.fullName ?? raw.sellerName ?? "Seller",
      sellerVerified: raw.seller?.isVerifiedStudent ?? raw.sellerVerified ?? false,
      whatsappPhone: "",
      sellerAvatarUrl: raw.seller?.avatarUrl ?? raw.sellerAvatarUrl,
      sellerId: raw.seller?.id ?? raw.sellerId,
      sellerSince: raw.seller?.createdAt ?? raw.sellerSince,
      views: raw.viewsCount ?? raw.views ?? 0,
      clicks: raw.contactClicks ?? raw.clicks ?? 0,
    };
  } catch {
    const example = MOCK_ADVERTS.find((item) => item.slug === slug || item.id === slug);
    return example ? { ...example, isDemo: true } : null;
  }
}

export async function submitAdvertReport(input: {
  advertId: string;
  reason: string;
  details?: string;
}) {
  return fetchApi<{ id?: string }>('/moderation/reports', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function recordContactClick(advertId: string) {
  try {
    await fetchApi<{ id?: string }>(`/adverts/${advertId}/contact-click`, {
      method: 'POST',
    });
  } catch {
    // Contact tracking is best-effort; the WhatsApp/call action must never
    // be blocked by analytics being unavailable.
  }
}
