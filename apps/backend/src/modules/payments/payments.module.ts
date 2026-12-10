import { Module } from '@nestjs/common';
import { ManualTransferAdapter } from './manual-transfer.adapter';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { PaystackAdapter } from './paystack.adapter';

@Module({
  controllers: [PaymentsController],
  providers: [PaymentsService, ManualTransferAdapter, PaystackAdapter],
  exports: [PaymentsService],
})
export class PaymentsModule {}
