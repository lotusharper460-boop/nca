import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { PaymentMethod } from '@nca/shared';
import {
  InitiatePaymentInput,
  InitiatePaymentResult,
  PaymentProviderPort,
} from './payment-provider.port';

@Injectable()
export class PaystackAdapter implements PaymentProviderPort {
  readonly method = PaymentMethod.PAYSTACK;

  async initiate(_input: InitiatePaymentInput): Promise<InitiatePaymentResult> {
    if (!process.env.PAYSTACK_SECRET_KEY) {
      throw new ServiceUnavailableException(
        'Paystack gateway is not configured yet. Use manual transfer.',
      );
    }
    // Phase 2: Call Paystack /transaction/initialize and return authorization_url
    return {
      method: this.method,
      reference: _input.reference,
      checkoutUrl: `https://checkout.paystack.com/${_input.reference}`,
    };
  }
}
