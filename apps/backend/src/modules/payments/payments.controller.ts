import { Controller, Get, Param, Patch, Req, UseGuards } from '@nestjs/common';
import { UserRole } from '@nca/shared';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get('queue')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.FINANCE)
  getVerificationQueue() {
    return this.paymentsService.listVerificationQueue();
  }

  @Patch(':id/approve')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.FINANCE)
  approvePayment(
    @Param('id') id: string,
    @Req() req: { user?: { id: string } },
  ) {
    return this.paymentsService.approveManualPayment(
      id,
      req.user?.id ?? 'system',
    );
  }
}
