import { Body, Controller, Get, Param, Patch, Req, UseGuards } from '@nestjs/common';
import { FeatureSwitchKey, UserRole } from '@nca/shared';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { SettingsService } from './settings.service';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('public')
  getPublicConfig() {
    return this.settingsService.getPublicConfig();
  }

  @Patch('features/:key')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  toggleFeature(
    @Param('key') key: FeatureSwitchKey,
    @Body('enabled') enabled: boolean,
    @Req() req: { user?: { id: string } },
  ) {
    return this.settingsService.setFeatureFlag(
      key,
      Boolean(enabled),
      req.user?.id ?? 'system',
    );
  }
}
