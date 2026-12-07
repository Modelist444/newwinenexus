/** One way to give. Every account is in the name ACCOUNT_NAME (src/data/churchData.ts). */
export interface GivingAccount {
  id: string;
  group: 'naira' | 'international';
  /** Shown as the card heading */
  bankName: string;
  /** Currency or method, e.g. "Naira (NGN)" */
  label: string;
  /** What the value is, e.g. "Account number" or "PayPal email" */
  detailLabel: string;
  /** The account number or email, typed exactly */
  value: string;
}
