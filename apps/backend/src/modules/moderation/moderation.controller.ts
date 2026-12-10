import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { UserRole } from '@nca/shared';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PrismaService } from '../../prisma/prisma.service';

@Controller('moderation')
export class ModerationController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('reports')
  createReport(
    @Body() body: { advertId: string; reason: string; details?: string },
  ) {
    return this.prisma.report.create({
      data: {
        advertId: body.advertId,
        reason: body.reason,
        details: body.details,
      },
    });
  }

  @Get('reports')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  listOpenReports() {
    return this.prisma.report.findMany({
      where: { status: 'OPEN' },
      include: {
        advert: { select: { id: true, title: true, slug: true, sellerId: true } },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  @Post('block-phone/:phone')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  blockPhone(@Param('phone') phone: string, @Body('reason') reason: string) {
    return this.prisma.blockedPhone.upsert({
      where: { phone },
      update: { reason },
      create: { phone, reason, blockedBy: 'admin' },
    });
  }
}
