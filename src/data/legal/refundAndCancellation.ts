import {
  LEGAL_ROUTES,
  MEVVI_LEGAL_CONFIG,
  type LegalPageDocument,
} from '../../config/mevviLegalConfig';

const routeMeta = LEGAL_ROUTES.find((r) => r.slug === 'refund-and-cancellation')!;
const C = MEVVI_LEGAL_CONFIG;

export const REFUND_AND_CANCELLATION_DOCUMENT: LegalPageDocument = {
  meta: routeMeta,
  title: 'Refund & Cancellation Policy',
  introduction: `This Refund & Cancellation Policy explains how optional paid features, subscriptions, cancellations, billing issues, and refund requests are handled on ${C.appName} (${C.platforms}), operated by ${C.legalCompanyName}.`,
  sections: [
    {
      id: 'introduction',
      number: 1,
      title: 'Introduction',
      paragraphs: [
        `This policy applies whenever paid features, add-ons, or subscription plans are offered and purchased on ${C.appName}. If ${C.appName} is currently offered exclusively free of charge, no payment or subscription billing occurs until paid features are formally launched and clearly disclosed before purchase.`,
        `Please read this policy carefully before completing any purchase. Because ${C.appName} may operate across both Android (Google Play) and the website, cancellation and refund steps differ depending on the channel through which you made your purchase.`,
      ],
    },
    {
      id: 'free-and-paid-features',
      number: 2,
      title: 'Free and Paid Features',
      paragraphs: [
        `Core functionality on ${C.appName} may be accessible without payment. Optional premium features, boosts, or recurring membership plans—if and when enabled—are clearly marked with their applicable price, billing cycle, and taxes (including GST where applicable) prior to checkout.`,
        `Purchasing a paid feature does not guarantee specific match outcomes, replies, or relationships, and remains subject to our Terms & Conditions and Content & Community Guidelines.`,
      ],
    },
    {
      id: 'subscription-plans',
      number: 3,
      title: 'Subscription Plans',
      paragraphs: [
        `Where subscription plans or paid features are offered on ${C.appName}, the exact plan duration, included benefits, pricing, and applicable taxes are displayed clearly on the checkout screen before you confirm payment.`,
        `Please review your selected plan and amount carefully before paying, because completed payments are final and cannot be cancelled or refunded.`,
      ],
    },
    {
      id: 'payment-methods',
      number: 4,
      title: 'Payment Methods',
      paragraphs: [
        `Accepted payment methods depend on where you complete your transaction:`,
      ],
      bullets: [
        'Android App Purchases (Google Play Billing): Processed via the payment methods supported by your Google Play account (such as UPI, debit/credit cards, net banking, or Google Play balance, as enabled by Google Play in your region).',
        `Website Purchases (if enabled): Processed through our verified website payment partner (${C.paymentGatewayName}), supporting payment methods made available on the official checkout screen.`,
      ],
    },
    {
      id: 'automatic-subscription-renewal',
      number: 5,
      title: 'Automatic Subscription Renewal',
      paragraphs: [
        `If you purchase an auto-renewing subscription, it will renew automatically at the end of each billing cycle for the same duration unless you cancel it before the renewal date (and in compliance with applicable RBI e-mandate / recurring payment rules in India where applicable).`,
        `Important: Deleting the ${C.appName} app from your phone or deleting your ${C.appName} account does NOT automatically cancel an active subscription billed through Google Play or an external payment provider. You must cancel the subscription directly through your billing platform.`,
      ],
    },
    {
      id: 'how-to-cancel-a-subscription',
      number: 6,
      title: 'Cancellation Policy (No Cancellation After Payment)',
      paragraphs: [
        `Once a payment is completed on ${C.appName}, the purchase cannot be cancelled. All completed orders and paid activations are final.`,
        `Please verify your plan details, account information, and total amount before confirming payment. If you have an auto-renewing billing mandate set up externally through Google Play, you may disable future upcoming renewals in Google Play before the next billing date, but any payment already completed cannot be cancelled.`,
      ],
      callout: {
        title: 'All Completed Payments Are Final',
        body: 'Once a payment is successfully completed on Mevvi, it cannot be cancelled or refunded.',
      },
    },
    {
      id: 'refund-eligibility',
      number: 7,
      title: 'Refund Policy (No Refunds After Payment)',
      paragraphs: [
        `Once a payment is made on ${C.appName}, it is strictly non-refundable. We do not offer refunds for completed payments, change of mind, unused time, or partial usage of any paid feature or plan.`,
        `Before making any payment, please carefully review the feature description and pricing. The only exception is where a mandatory refund or reversal is required by applicable law or directly handled by your bank/payment partner for an uncompleted failed debit.`,
      ],
    },
    {
      id: 'non-refundable-purchases',
      number: 8,
      title: 'Non-Refundable Purchases',
      paragraphs: [
        `Except where required by applicable law or determined otherwise by Google Play Billing or our verified review process, the following purchases are generally non-refundable:`,
      ],
      bullets: [
        'Partially used subscription billing periods after benefits have been made available.',
        'One-time digital consumables or add-on features once redeemed, activated, or used.',
        'Subscriptions that renewed because the user did not cancel before the renewal date.',
        'Purchases associated with accounts suspended or permanently terminated due to verified violations of our Terms & Conditions or Content & Community Guidelines.',
      ],
    },
    {
      id: 'duplicate-payments',
      number: 9,
      title: 'Duplicate Payments',
      paragraphs: [
        `If you were accidentally charged more than once for the exact same order or billing cycle due to a technical or payment processing error, please contact us (or Google Play, if billed via Google Play) with both transaction IDs and payment receipts.`,
        `Once a verified duplicate charge is confirmed in our payment records, the duplicate amount will be reversed or refunded back to the original payment source in accordance with the applicable payment partner's settlement procedure.`,
      ],
    },
    {
      id: 'failed-transactions',
      number: 10,
      title: 'Failed Transactions',
      paragraphs: [
        `Occasionally, a bank, UPI app, or card issuer may debit an amount even when a transaction fails to complete on ${C.appName}. In most cases, failed transactions are automatically reversed by the payment gateway or your bank.`,
        `If your amount was debited, the feature was not activated, and your bank has not automatically reversed the debit, please contact ${C.refundSupportEmail} with your transaction reference number (UTR/RRN/Order ID), payment date, and screenshot so we can verify the settlement status with our payment partner.`,
      ],
    },
    {
      id: 'unauthorized-payments',
      number: 11,
      title: 'Unauthorized Payments',
      paragraphs: [
        `If you believe an unauthorized purchase was made using your account or payment instrument, report it immediately to your bank/card issuer and to the applicable billing platform:`,
      ],
      bullets: [
        'For Google Play Billing charges: Report unauthorized charges directly through Google Play’s official unauthorized charge reporting portal.',
        `For website charges (if enabled): Contact ${C.refundSupportEmail} promptly with the transaction date, amount, masked payment details, and relevant reference ID so we can investigate and assist.`,
      ],
    },
    {
      id: 'refund-request-process',
      number: 12,
      title: 'Refund Request Process',
      paragraphs: [
        `To submit a refund inquiry for an eligible direct website purchase—or if you need assistance locating billing records—please email ${C.refundSupportEmail} from your registered email address and include:`,
      ],
      bullets: [
        'Your registered Mevvi email address, username, and registered mobile number.',
        'Purchase channel (Google Play Store or Mevvi Website).',
        'Order ID / Google Play GPA transaction number / payment gateway transaction reference ID.',
        'Date and exact amount of the transaction.',
        'Clear reason for the refund request along with supporting screenshots (if reporting a duplicate charge, failed delivery, or technical error).',
      ],
    },
    {
      id: 'refund-processing-time',
      number: 13,
      title: 'Refund Processing Time',
      paragraphs: [
        `Review and processing timelines depend on the billing channel and your bank or card issuer. For direct website refund requests reviewed by ${C.legalCompanyName}, our target review timeline is: ${C.refundReviewTimeline}.`,
        `Once a refund is approved, the time taken for funds to reflect in your bank account, UPI account, or card statement depends on your payment partner (${C.paymentGatewayName} or Google Play) and financial institution. We do not guarantee exact bank settlement dates outside our control.`,
      ],
    },
    {
      id: 'payment-partner-rules',
      number: 14,
      title: 'Payment Partner Rules',
      paragraphs: [
        `All purchases made through the Google Play Store on Android are subject to Google Play's Terms of Service and Google Play Billing refund rules. ${C.legalCompanyName} cannot override billing decisions made solely within Google Play's payment infrastructure where Google acts as the merchant or billing processor.`,
        `All purchases made through the ${C.appName} website (if enabled) are additionally subject to the transaction verification, dispute, and settlement rules of ${C.paymentGatewayName} and applicable Reserve Bank of India (RBI) payment regulations.`,
      ],
    },
    {
      id: 'contact-support',
      number: 15,
      title: 'Contact Support',
      paragraphs: [
        `If you have billing questions, need help cancelling a website subscription, or wish to follow up on a payment issue, please reach out using the channels below:`,
      ],
      bullets: [
        `Refund & Billing Support Email: ${C.refundSupportEmail}`,
        `General Support Email: ${C.supportEmail}`,
        `Grievance Officer: ${C.grievanceOfficerName} (${C.grievanceOfficerEmail})`,
        `Business Entity: ${C.legalCompanyName}, ${C.registeredBusinessAddress}`,
      ],
    },
  ],
};
