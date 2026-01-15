export interface Card {
  id: string;
  name: string;
  tagline: string;
  annualFee: number;
  signUpBonus: {
    biltCash: number;
    points?: number;
    pointsSpendRequirement?: number;
    goldStatus?: boolean;
  };
  pointRates: {
    rent: number;
    everyday: number;
    dining?: number;
    grocery?: number;
    travel?: number;
    partnerRestaurants: number;
    partnerFitness: number;
    lyft: number;
    walgreens: number;
  };
  biltCashRate: number; // 4% for all cards
  annualCredits: {
    biltCash?: number;
    travelHotel?: number;
  };
  benefits: {
    priorityPass?: number;
    [key: string]: number | undefined;
  };
  obsidianCategoryChoice?: 'dining' | 'grocery'; // Only for Obsidian
}

export interface UserInputs {
  // Core spending
  monthlyRent: number;
  monthlyDining: number;
  monthlyGrocery: number;
  monthlyTravel: number;
  monthlyEveryday: number;
  
  // Partner usage
  monthlyLyft: number;
  lyftLinked: boolean;
  monthlyWalgreens: number;
  monthlyPartnerRestaurants: number;
  monthlyPartnerFitness: number;
  
  // Card-specific choices
  obsidianCategory: 'dining' | 'grocery';
  palladiumSignUpEligible: boolean;
  
  // Rent payment options
  rentPaymentOption: 'no-fee' | 'max-points';
  monthlyBiltCashForRent: number;
  
  // Valuation preferences
  pointsValueCents: number; // cents per point
  biltCashValue: number; // dollar value per $1 of Bilt Cash (default 1.0)
  priorityPassValue: number; // user's valuation of Priority Pass benefit ($/year)
  
  // Optional advanced
  hotelSpendAmount: number; // Annual amount spent on hotel bookings through Bilt Travel Portal
  
  // Calculation mode
  calculationMode: 'first-year' | 'ongoing';
}

export interface PointsBreakdown {
  rent: number;
  dining: number;
  grocery: number;
  travel: number;
  everyday: number;
  partnerRestaurants: number;
  partnerFitness: number;
  lyft: number;
  walgreens: number;
  total: number;
}

export interface BiltCashBreakdown {
  purchaseBased: number;
  milestoneBased: number;
  annualCredits: number;
  signUpBonus: number;
  rentPaymentUsed: number;
  total: number;
}

export interface CalculationResult {
  card: Card;
  pointsBreakdown: PointsBreakdown;
  pointsValue: number;
  biltCashBreakdown: BiltCashBreakdown;
  biltCashValue: number; // Adjusted Bilt Cash value (after user's multiplier)
  biltCashMultiplier: number; // User's Bilt Cash value multiplier
  annualCredits: number;
  signUpBonuses: number;
  benefitValues: number;
  annualFee: number;
  netValue: number;
  rentPaymentDetails?: {
    option: 'no-fee' | 'max-points';
    annualRent: number;
    transactionFee?: number;
    transactionFeeNotCovered?: number;
  };
}
