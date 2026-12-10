import { SetMetadata } from '@nestjs/common';
import { FeatureSwitchKey } from '@nca/shared';

export const FEATURE_SWITCH_KEY = 'feature_switch';
export const RequireFeature = (feature: FeatureSwitchKey) =>
  SetMetadata(FEATURE_SWITCH_KEY, feature);
