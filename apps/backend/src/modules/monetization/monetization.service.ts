import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { AdvertStatus, PaymentStatus, SubscriptionStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MonetizationService {
  private readonly logger = new Logger(MonetizationService.name);

  constructor(private readonly prisma: PrismaService) {}

  listPlans() {
    return this.prisma.plan.findMany({
      where: { isActive: true },
      orderBy: { priceNgn: 'asc' },
    });
  }

  listPromotionTypes() {
    return this.prisma.promotionType.findMany({
      where: { isActive: true },
    });
  }

  /**
   * Automatic Expiry Job (Section 9.4.1 Rule 4 & Section 9.8 Q10):
   * - Expires featured adverts past featuredUntil
   * - Expires active promotions past endsAt
   * - Expires subscriptions past endsAt and pauses storefronts
   */
  @Cron(CronExpression.EVERY_10_MINUTES)
  async runAutoExpiryJob(): Promise<void> {
    const now = new Date();

    const expiredFeatured = await this.prisma.advert.updateMany({
      where: { isFeatured: true, featuredUntil: { lt: now } },
      data: { isFeatured: false },
    });

    const expiredPromotions = await this.prisma.promotion.updateMany({
      where: { status: PaymentStatus.ACTIVE, endsAt: { lt: now } },
      data: { status: PaymentStatus.EXPIRED },
    });

    const expiredSubs = await this.prisma.subscription.findMany({
      where: { status: SubscriptionStatus.ACTIVE, endsAt: { lt: now } },
      select: { id: true, userId: true },
    });

    if (expiredSubs.length > 0) {
      const userIds = expiredSubs.map((s) => s.userId);
      await this.prisma.$transaction([
        this.prisma.subscription.updateMany({
          where: { id: { in: expiredSubs.map((s) => s.id) } },
          data: { status: SubscriptionStatus.EXPIRED },
        }),
        this.prisma.user.updateMany({
          where: { id: { in: userIds } },
          data: { isPremium: false },
        }),
        // Q10: Storefront is paused until renewal, not deleted
        this.prisma.storefront.updateMany({
          where: { ownerId: { in: userIds } },
          data: { isPaused: true },
        }),
      ]);
    }

    // Expire regular adverts past 30-day TTL
    await this.prisma.advert.updateMany({
      where: { status: AdvertStatus.ACTIVE, expiresAt: { lt: now } },
      data: { status: AdvertStatus.EXPIRED },
    });

    if (
      expiredFeatured.count > 0 ||
      expiredPromotions.count > 0 ||
      expiredSubs.length > 0
    ) {
      this.logger.log(
        `Auto-expiry completed: featured=${expiredFeatured.count}, promotions=${expiredPromotions.count}, subscriptions=${expiredSubs.length}`,
      );
    }
  }
}
