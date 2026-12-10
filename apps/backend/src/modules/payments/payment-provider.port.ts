import { PaymentMethod } from '@nca/shared';

export interface InitiatePaymentInput {
  paymentId: string;
  amountNgn: number;
  payerEmail: string;
  reference: string;
  proofUrl?: string;
}

export interface InitiatePaymentResult {
  method: PaymentMethod;
  reference: string;
  checkoutUrl?: string;
  instructions?: string;
}

export const PAYMENT_PROVIDER_REGISTRY = Symbol('PAYMENT_PROVIDER_REGISTRY');

/**
 * Provider-Independent Payment Port (Section 9.3.6):
 * Manual transfer works at launch; Paystack/Flutterwave plug in without
 * rewriting monetization business logic.
 */
export interface PaymentProviderPort {
  readonly method: PaymentMethod;
  initiate(input: InitiatePaymentInput): Promise<InitiatePaymentResult>;
  verifyWebhook?(signature: string, payload: unknown): Promise<{ reference: string; paid: boolean }>;
}
