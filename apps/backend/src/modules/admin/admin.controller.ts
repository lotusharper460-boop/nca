import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserRole } from '@nca/shared';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PrismaService } from '../../prisma/prisma.service';

@Controller('admin')
@UseGuards(RolesGuard)
export class AdminController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('overview')
  @Roles(UserRole.SUPER_ADMIN, UserRole.MODERATOR, UserRole.FINANCE)
  async getOverview() {
    const [usersCount, activeAdvertsCount, openReportsCount, pendingPaymentsCount] =
      await Promise.all([
        this.prisma.user.count(),
        this.prisma.advert.count({ where: { status: 'ACTIVE' } }),
        this.prisma.report.count({ where: { status: 'OPEN' } }),
        this.prisma.payment.count({ where: { status: 'AWAITING_VERIFICATION' } }),
      ]);

    return {
      usersCount,
      activeAdvertsCount,
      openReportsCount,
      pendingPaymentsCount,
    };
  }

  @Get('audit-logs')
  @Roles(UserRole.SUPER_ADMIN)
  getAuditLogs() {
    return this.prisma.auditLog.findMany({
      take: 100,
      orderBy: { createdAt: 'desc' },
      include: { admin: { select: { id: true, fullName: true, role: true } } },
    });
  }
}
