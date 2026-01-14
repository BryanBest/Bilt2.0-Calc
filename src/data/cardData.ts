import { Card } from '../utils/types';

export const cards: Card[] = [
  {
    id: 'blue',
    name: 'Bilt Blue Card',
    tagline: 'No annual fee card!',
    annualFee: 0,
    signUpBonus: {
      biltCash: 100,
    },
    pointRates: {
      rent: 1,
      everyday: 1,
      partnerRestaurants: 3, // 3X+
      partnerFitness: 3, // 3X+
      lyft: 3,
      walgreens: 2, // 2X+
    },
    biltCashRate: 0.04, // 4%
    annualCredits: {},
    benefits: {},
  },
  {
    id: 'obsidian',
    name: 'Bilt Obsidian Card',
    tagline: 'For dining or grocery maximizers',
    annualFee: 95,
    signUpBonus: {
      biltCash: 200,
    },
    pointRates: {
      rent: 1,
      everyday: 1,
      dining: 3, // User chooses dining OR grocery
      grocery: 3, // Capped at $25K/year
      travel: 2,
      partnerRestaurants: 5, // 5X+ if dining selected, 3X+ if grocery
      partnerFitness: 3, // 3X+
      lyft: 3,
      walgreens: 2, // 2X+
    },
    biltCashRate: 0.04, // 4%
    annualCredits: {
      travelHotel: 100, // 2 × $50
    },
    benefits: {},
  },
  {
    id: 'palladium',
    name: 'Bilt Palladium Card',
    tagline: 'Our most rewarding premium card',
    annualFee: 495,
    signUpBonus: {
      biltCash: 300,
      points: 50000,
      pointsSpendRequirement: 4000,
      goldStatus: true,
    },
    pointRates: {
      rent: 1,
      everyday: 2,
      partnerRestaurants: 4, // 4X+
      partnerFitness: 4, // 4X+
      lyft: 4,
      walgreens: 3, // 3X+
    },
    biltCashRate: 0.04, // 4%
    annualCredits: {
      biltCash: 200, // Up to $100 rolls over
      travelHotel: 400, // 2 × $200
    },
    benefits: {
      priorityPass: 469,
    },
  },
];

export const getCardById = (id: string): Card | undefined => {
  return cards.find(card => card.id === id);
};
