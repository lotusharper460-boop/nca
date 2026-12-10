import { Controller, Get, UseGuards } from '@nestjs/common';
import { FeatureSwitchKey } from '@nca/shared';
import { RequireFeature } from '../../common/decorators/require-feature.decorator';
import { FeatureSwitchGuard } from '../../common/guards/feature-switch.guard';
import { MonetizationService } from './monetization.service';

@Controller('monetization')
@UseGuards(FeatureSwitchGuard)
export class MonetizationController {
  constructor(private readonly monetizationService: MonetizationService) {}

  @Get('plans')
  @RequireFeature(FeatureSwitchKey.PREMIUM_ACCOUNTS)
  getPlans() {
    return this.monetizationService.listPlans();
  }

  @Get('promotions')
  @RequireFeature(FeatureSwitchKey.PAID_PROMOTIONS)
  getPromotionTypes() {
    return this.monetizationService.listPromotionTypes();
  }
}
