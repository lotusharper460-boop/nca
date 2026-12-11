import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AdvertsService } from './adverts.service';

@Controller('adverts')
export class AdvertsController {
  constructor(private readonly advertsService: AdvertsService) {}

  @Get()
  search(
    @Query('q') q?: string,
    @Query('categoryId') categoryId?: string,
    @Query('category') category?: string,
    @Query('campus') campus?: string,
    @Query('sellerId') sellerId?: string,
    @Query('stateId') stateId?: string,
    @Query('institutionId') institutionId?: string,
    @Query('campusId') campusId?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.advertsService.searchAdverts({
      q,
      categoryId,
      category,
      campus,
      sellerId,
      stateId,
      institutionId,
      campusId,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get(':slug')
  getOne(@Param('slug') slug: string) {
    return this.advertsService.getBySlug(slug);
  }

  @Post(':id/contact-click')
  recordContactClick(@Param('id') id: string) {
    return this.advertsService.recordContactClick(id);
  }
}
