import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  canTransitionPayment,
  PaymentStatus,
  RevenuePurpose,
} from '@nca/shared';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  async approveManualPayment(paymentId: string, adminId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
    });

    if (!payment) {
      throw new NotFoundException('Payment record not found.');
    }

    const currentStatus = payment.status as unknown as PaymentStatus;
    if (!canTransitionPayment(currentStatus, PaymentStatus.APPROVED)) {
      throw new BadRequestException(
        `Cannot approve payment from status ${payment.status}.`,
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.payment.update({
        where: { id: paymentId },
        data: {
          status: PaymentStatus.APPROVED,
          approvedBy: adminId,
          approvedAt: new Date(),
        },
      });

      await tx.revenueLedger.create({
        data: {
          paymentId: payment.id,
          category: payment.purpose as unknown as RevenuePurpose,
          amountNgn: payment.amountNgn,
          entryType: 'CREDIT',
        },
      });

      await tx.auditLog.create({
        data: {
          adminId,
          action: 'APPROVE_PAYMENT',
          entityType: 'Payment',
          entityId: payment.id,
          oldValue: { status: payment.status },
          newValue: { status: PaymentStatus.APPROVED },
        },
      });

      return updated;
    });
  }

  async listVerificationQueue() {
    return this.prisma.payment.findMany({
      where: { status: PaymentStatus.AWAITING_VERIFICATION },
      orderBy: { createdAt: 'asc' },
      include: {
        payer: { select: { id: true, fullName: true, email: true, phone: true } },
      },
    });
  }
}
