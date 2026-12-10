import { Injectable } from '@nestjs/common';
import {
  DEFAULT_FEATURE_FLAGS,
  FeatureFlagsMap,
  FeatureSwitchKey,
  PublicPlatformConfig,
} from '@nca/shared';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async isFeatureEnabled(key: FeatureSwitchKey): Promise<boolean> {
    const setting = await this.prisma.setting.findUnique({ where: { key } });
    if (!setting) {
      return DEFAULT_FEATURE_FLAGS[key] ?? false;
    }
    return Boolean(setting.valueJson);
  }

  async getAllFeatureFlags(): Promise<FeatureFlagsMap> {
    const keys = Object.values(FeatureSwitchKey);
    const rows = await this.prisma.setting.findMany({
      where: { key: { in: keys } },
    });

    const flags: FeatureFlagsMap = { ...DEFAULT_FEATURE_FLAGS };
    for (const row of rows) {
      flags[row.key as FeatureSwitchKey] = Boolean(row.valueJson);
    }
    return flags;
  }

  async setFeatureFlag(
    key: FeatureSwitchKey,
    enabled: boolean,
    adminId: string,
  ): Promise<{ key: FeatureSwitchKey; enabled: boolean }> {
    const existing = await this.prisma.setting.findUnique({ where: { key } });

    await this.prisma.setting.upsert({
      where: { key },
      update: { valueJson: enabled, lastChangedBy: adminId },
      create: { key, valueJson: enabled, lastChangedBy: adminId },
    });

    await this.prisma.auditLog.create({
      data: {
        adminId,
        action: 'TOGGLE_FEATURE_SWITCH',
        entityType: 'Setting',
        entityId: key,
        oldValue: existing ? (existing.valueJson as object) : undefined,
        newValue: { enabled },
      },
    });

    return { key, enabled };
  }

  async getPublicConfig(): Promise<PublicPlatformConfig> {
    const features = await this.getAllFeatureFlags();
    return {
      currency: 'NGN',
      currencySymbol: '₦',
      freeMaxActiveAdverts: 5,
      freeMaxPhotosPerAdvert: 5,
      advertTtlDays: 30,
      features,
    };
  }
}
