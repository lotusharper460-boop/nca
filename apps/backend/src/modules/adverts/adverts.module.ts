import { Module } from '@nestjs/common';
import { AdvertsController } from './adverts.controller';
import { AdvertsService } from './adverts.service';
import { PostgresSearchAdapter } from './postgres-search.adapter';
import { SEARCH_ENGINE_PORT } from './search.port';

@Module({
  controllers: [AdvertsController],
  providers: [
    AdvertsService,
    {
      provide: SEARCH_ENGINE_PORT,
      useClass: PostgresSearchAdapter,
    },
  ],
  exports: [AdvertsService],
})
export class AdvertsModule {}
