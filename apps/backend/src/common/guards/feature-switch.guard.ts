import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { FeatureSwitchKey } from '@nca/shared';
import { FEATURE_SWITCH_KEY } from '../decorators/require-feature.decorator';
import { SettingsService } from '../../modules/settings/settings.service';

@Injectable()
export class FeatureSwitchGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly settingsService: SettingsService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredFeature = this.reflector.getAllAndOverride<FeatureSwitchKey>(
      FEATURE_SWITCH_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredFeature) {
      return true;
    }

    const enabled = await this.settingsService.isFeatureEnabled(requiredFeature);
    if (!enabled) {
      throw new ForbiddenException(
        `Feature "${requiredFeature}" is currently disabled by administrator.`,
      );
    }

    return true;
  }
}
