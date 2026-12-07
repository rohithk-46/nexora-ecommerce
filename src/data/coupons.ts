import { Coupon } from '../types';

export const SAMPLE_COUPONS: Coupon[] = [
  {
    code: 'NEXORA10',
    discountType: 'percentage',
    value: 10,
    description: '10% off your entire order',
  },
  {
    code: 'WELCOME20',
    discountType: 'percentage',
    value: 20,
    minOrder: 150,
    description: '20% off orders over $150',
  },
  {
    code: 'SAVE25',
    discountType: 'fixed',
    value: 25,
    minOrder: 100,
    description: '$25 off orders over $100',
  },
];
