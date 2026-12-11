import { AdvertSummaryDto, PaginationMeta } from '@nca/shared';

export interface AdvertSearchQuery {
  q?: string;
  categoryId?: string;
  category?: string;
  campus?: string;
  sellerId?: string;
  stateId?: string;
  institutionId?: string;
  campusId?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export interface AdvertSearchResult {
  items: AdvertSummaryDto[];
  meta: PaginationMeta;
}

export const SEARCH_ENGINE_PORT = Symbol('SEARCH_ENGINE_PORT');

/**
 * Search Engine Port (Section 8.1):
 * Keeps V1 simple with PostgreSQL Full-Text Search,
 * and allows swapping to Meilisearch later without changing AdvertsService.
 */
export interface SearchEnginePort {
  search(query: AdvertSearchQuery): Promise<AdvertSearchResult>;
}
