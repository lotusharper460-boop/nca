import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  AdvertSearchQuery,
  SEARCH_ENGINE_PORT,
  SearchEnginePort,
} from './search.port';

@Injectable()
export class AdvertsService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(SEARCH_ENGINE_PORT)
    private readonly searchEngine: SearchEnginePort,
  ) {}

  searchAdverts(query: AdvertSearchQuery) {
    return this.searchEngine.search(query);
  }

  async getBySlug(slug: string) {
    const advert = await this.prisma.advert.findUnique({
      where: { slug },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        category: true,
        institution: { include: { state: true } },
        campus: true,
        seller: {
          select: {
            id: true,
            fullName: true,
            avatarUrl: true,
            phone: true,
            whatsappNumber: true,
            isVerifiedStudent: true,
            isPremium: true,
            createdAt: true,
          },
        },
      },
    });

    if (!advert) {
      throw new NotFoundException('Advert not found.');
    }

    await this.prisma.advert.update({
      where: { id: advert.id },
      data: { viewsCount: { increment: 1 } },
    });

    return advert;
  }

  async recordContactClick(advertId: string) {
    await this.prisma.advert.update({
      where: { id: advertId },
      data: { contactClicks: { increment: 1 } },
    });
    return { recorded: true };
  }
}
