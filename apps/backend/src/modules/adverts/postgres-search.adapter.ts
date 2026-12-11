import { Injectable } from '@nestjs/common';
import { AdvertStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import {
  AdvertSearchQuery,
  AdvertSearchResult,
  SearchEnginePort,
} from './search.port';

@Injectable()
export class PostgresSearchAdapter implements SearchEnginePort {
  constructor(private readonly prisma: PrismaService) {}

  async search(query: AdvertSearchQuery): Promise<AdvertSearchResult> {
    const page = Math.max(1, query.page ?? 1);
    const limit = Math.min(50, Math.max(1, query.limit ?? 20));
    const skip = (page - 1) * limit;

    const where = {
      status: AdvertStatus.ACTIVE,
      ...(query.categoryId ? { categoryId: query.categoryId } : {}),
      ...(query.category ? { category: { name: { equals: query.category, mode: 'insensitive' as const } } } : {}),
      ...(query.campus ? { AND: [{ OR: [
        { campus: { name: { equals: query.campus, mode: 'insensitive' as const } } },
        { institution: { name: { equals: query.campus, mode: 'insensitive' as const } } },
      ] }] } : {}),
      ...(query.sellerId ? { sellerId: query.sellerId } : {}),
      ...(query.institutionId ? { institutionId: query.institutionId } : {}),
      ...(query.campusId ? { campusId: query.campusId } : {}),
      ...(query.stateId ? { institution: { stateId: query.stateId } } : {}),
      ...(query.minPrice !== undefined || query.maxPrice !== undefined
        ? {
            priceNgn: {
              ...(query.minPrice !== undefined ? { gte: query.minPrice } : {}),
              ...(query.maxPrice !== undefined ? { lte: query.maxPrice } : {}),
            },
          }
        : {}),
      ...(query.q
        ? {
            OR: [
              { title: { contains: query.q, mode: 'insensitive' as const } },
              {
                description: {
                  contains: query.q,
                  mode: 'insensitive' as const,
                },
              },
            ],
          }
        : {}),
    };

    const [rows, total] = await Promise.all([
      this.prisma.advert.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        include: {
          category: { select: { name: true } },
          institution: {
            select: { name: true, state: { select: { name: true } } },
          },
          campus: { select: { name: true } },
          images: {
            orderBy: { sortOrder: 'asc' },
            take: 1,
            select: { url: true },
          },
        },
      }),
      this.prisma.advert.count({ where }),
    ]);

    return {
      items: rows.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        priceNgn: Number(row.priceNgn),
        isNegotiable: row.isNegotiable,
        thumbnailUrl: row.images[0]?.url ?? null,
        categoryName: row.category.name,
        institutionName: row.institution.name,
        campusName: row.campus.name,
        stateName: row.institution.state.name,
        isFeatured: row.isFeatured,
        createdAt: row.createdAt.toISOString(),
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
