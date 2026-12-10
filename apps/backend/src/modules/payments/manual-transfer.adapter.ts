import { Injectable } from '@nestjs/common';
import { PaymentMethod } from '@nca/shared';
import {
  InitiatePaymentInput,
  InitiatePaymentResult,
  PaymentProviderPort,
} from './payment-provider.port';

@Injectable()
export class ManualTransferAdapter implements PaymentProviderPort {
  readonly method = PaymentMethod.MANUAL_TRANSFER;

  async initiate(input: InitiatePaymentInput): Promise<InitiatePaymentResult> {
    return {
      method: this.method,
      reference: input.reference,
      instructions:
        'Transfer to NCA Campus Market bank account and upload payment proof for admin verification.',
    };
  }
}
