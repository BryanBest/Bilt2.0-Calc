import { Card, UserInputs, PointsBreakdown, BiltCashBreakdown, CalculationResult } from './types';

export function calculateAnnualPoints(card: Card, inputs: UserInputs): PointsBreakdown {
  const annualRent = inputs.monthlyRent * 12;
  const annualDining = inputs.monthlyDining * 12;
  const annualGrocery = inputs.monthlyGrocery * 12;
  const annualTravel = inputs.monthlyTravel * 12;
  const annualEveryday = inputs.monthlyEveryday * 12;
  const annualLyft = inputs.monthlyLyft * 12;
  const annualWalgreens = inputs.monthlyWalgreens * 12;
  const annualPartnerRestaurants = inputs.monthlyPartnerRestaurants * 12;
  const annualPartnerFitness = inputs.monthlyPartnerFitness * 12;

  // Rent points - depends on payment option
  let rentPoints = 0;
  if (inputs.monthlyRent > 0) {
    if (inputs.rentPaymentOption === 'no-fee') {
      // No Transaction Fees: Redeem Bilt Cash to unlock points
      // Every $3 of Bilt Cash unlocks 100 points, max 1 point per $1
      const annualBiltCashForRent = inputs.monthlyBiltCashForRent * 12;
      const pointsFromBiltCash = (annualBiltCashForRent / 3) * 100;
      rentPoints = Math.min(pointsFromBiltCash, annualRent);
    } else {
      // Max Points: Earn 1X points (with 3% transaction fee)
      rentPoints = annualRent * card.pointRates.rent;
    }
  }

  // Everyday points
  const everydayPoints = annualEveryday * card.pointRates.everyday;

  // Dining points (Obsidian: 3X if selected, Palladium: 2X, others: 1X via everyday)
  let diningPoints = 0;
  if (card.id === 'obsidian' && inputs.obsidianCategory === 'dining') {
    diningPoints = annualDining * (card.pointRates.dining || 1);
  } else if (card.id === 'palladium') {
    // Palladium: 2X on all spending including dining
    diningPoints = annualDining * card.pointRates.everyday;
  } else if (card.id !== 'obsidian') {
    // For other non-Obsidian cards, dining goes to everyday category
    diningPoints = 0; // Already counted in everyday
  }

  // Grocery points (Obsidian: 3X if selected capped at $25K/year, Palladium: 2X, others: 1X via everyday)
  let groceryPoints = 0;
  if (card.id === 'obsidian' && inputs.obsidianCategory === 'grocery') {
    const groceryCap = 25000;
    const cappedGrocery = Math.min(annualGrocery, groceryCap);
    groceryPoints = cappedGrocery * (card.pointRates.grocery || 1);
  } else if (card.id === 'palladium') {
    // Palladium: 2X on all spending including grocery
    groceryPoints = annualGrocery * card.pointRates.everyday;
  } else if (card.id !== 'obsidian') {
    // For other non-Obsidian cards, grocery goes to everyday category
    groceryPoints = 0; // Already counted in everyday
  }

  // Travel points (Obsidian: 2X, Palladium: 2X, others: 1X via everyday)
  let travelPoints = 0;
  if (card.pointRates.travel) {
    travelPoints = annualTravel * card.pointRates.travel;
  } else if (card.id === 'palladium') {
    // Palladium: 2X on all spending including travel
    travelPoints = annualTravel * card.pointRates.everyday;
  }

  // Partner restaurants (varies by card and Obsidian category choice)
  let partnerRestaurantRate = card.pointRates.partnerRestaurants;
  if (card.id === 'obsidian' && inputs.obsidianCategory === 'grocery') {
    partnerRestaurantRate = 3; // 3X+ if grocery selected
  }
  const partnerRestaurantPoints = annualPartnerRestaurants * partnerRestaurantRate;

  // Partner fitness
  const partnerFitnessPoints = annualPartnerFitness * card.pointRates.partnerFitness;

  // Lyft (only if linked)
  const lyftPoints = inputs.lyftLinked ? annualLyft * card.pointRates.lyft : 0;

  // Walgreens
  const walgreensPoints = annualWalgreens * card.pointRates.walgreens;

  // For non-Obsidian cards, add dining and grocery to everyday if not already counted
  let adjustedEverydayPoints = everydayPoints;
  if (card.id === 'palladium') {
    // Palladium: dining, grocery, and travel are calculated separately at 2X
    // Only everyday spending goes to everyday category
    adjustedEverydayPoints = everydayPoints;
  } else if (card.id !== 'obsidian') {
    adjustedEverydayPoints += annualDining + annualGrocery;
  } else if (inputs.obsidianCategory === 'dining') {
    adjustedEverydayPoints += annualGrocery; // Grocery not selected, goes to everyday
  } else if (inputs.obsidianCategory === 'grocery') {
    adjustedEverydayPoints += annualDining; // Dining not selected, goes to everyday
  }

  // For non-Obsidian cards, add travel to everyday if not already counted
  if (card.id === 'palladium') {
    // Palladium: travel is calculated separately at 2X
    // Do nothing, travelPoints already calculated above
  } else if (!card.pointRates.travel) {
    adjustedEverydayPoints += annualTravel;
  }

  const total = rentPoints + adjustedEverydayPoints + diningPoints + groceryPoints + 
                travelPoints + partnerRestaurantPoints + partnerFitnessPoints + 
                lyftPoints + walgreensPoints;

  return {
    rent: rentPoints,
    dining: diningPoints,
    grocery: groceryPoints,
    travel: travelPoints,
    everyday: adjustedEverydayPoints,
    partnerRestaurants: partnerRestaurantPoints,
    partnerFitness: partnerFitnessPoints,
    lyft: lyftPoints,
    walgreens: walgreensPoints,
    total,
  };
}

export function calculateBiltCash(
  card: Card,
  inputs: UserInputs,
  annualPoints: number
): BiltCashBreakdown {
  // Purchase-based: 4% of all non-rent/mortgage spending
  const totalMonthlySpend = inputs.monthlyDining + inputs.monthlyGrocery + 
                            inputs.monthlyTravel + inputs.monthlyEveryday +
                            inputs.monthlyLyft + inputs.monthlyWalgreens +
                            inputs.monthlyPartnerRestaurants + inputs.monthlyPartnerFitness;
  const purchaseBased = totalMonthlySpend * 12 * card.biltCashRate;

  // Milestone-based: $50 per 25,000 points
  const milestoneBased = Math.floor(annualPoints / 25000) * 50;

  // Annual credits (Palladium: $200 Bilt Cash)
  const annualCredits = (card.annualCredits.biltCash || 0);

  // Sign-up bonus (only in first year)
  let signUpBonus = 0;
  if (inputs.calculationMode === 'first-year') {
    signUpBonus = card.signUpBonus.biltCash;
  }

  // Base total before rent payment deductions
  const baseTotal = purchaseBased + milestoneBased + annualCredits + signUpBonus;

  // Calculate Bilt Cash used for rent payment option
  let rentPaymentUsed = 0;
  const annualRent = inputs.monthlyRent * 12;
  
  if (inputs.monthlyRent > 0) {
    if (inputs.rentPaymentOption === 'no-fee') {
      // No Transaction Fees: User redeems Bilt Cash to unlock points
      rentPaymentUsed = inputs.monthlyBiltCashForRent * 12;
    } else {
      // Max Points: Bilt Cash automatically covers 3% transaction fee
      const transactionFee = annualRent * 0.03;
      rentPaymentUsed = Math.min(baseTotal, transactionFee);
    }
  }

  const total = baseTotal - rentPaymentUsed;

  return {
    purchaseBased,
    milestoneBased,
    annualCredits,
    signUpBonus,
    rentPaymentUsed,
    total,
  };
}

export function calculateNetValue(
  card: Card,
  inputs: UserInputs,
  pointsBreakdown: PointsBreakdown,
  biltCashBreakdown: BiltCashBreakdown
): CalculationResult {
  // Points value
  const pointsValue = pointsBreakdown.total * (inputs.pointsValueCents / 100);

  // Bilt Cash value (multiplied by user's valuation)
  const biltCashValue = biltCashBreakdown.total * inputs.biltCashValue;

  // Annual credits (hotel credits)
  let annualCredits = 0;
  if (card.annualCredits.travelHotel && inputs.hotelSpendAmount > 0) {
    annualCredits = Math.min(inputs.hotelSpendAmount, card.annualCredits.travelHotel);
  }

  // Sign-up bonuses (points and status)
  let signUpBonuses = 0;
  if (inputs.calculationMode === 'first-year') {
    if (card.signUpBonus.points && 
        card.id === 'palladium' && 
        inputs.palladiumSignUpEligible) {
      signUpBonuses += card.signUpBonus.points * (inputs.pointsValueCents / 100);
    }
    // Bilt Cash sign-up bonus already included in biltCashBreakdown
  }

  // Benefit values (optional)
  let benefitValues = 0;
  if (inputs.includeBenefitValues) {
    if (card.benefits.priorityPass) {
      benefitValues += card.benefits.priorityPass;
    }
    // Add other benefit values if needed
  }

  // Transaction fee for Max Points option (if not fully covered by Bilt Cash)
  let transactionFeeNotCovered = 0;
  let rentPaymentDetails: { option: 'no-fee' | 'max-points'; annualRent: number; transactionFee?: number; transactionFeeNotCovered?: number } | undefined = undefined;
  if (inputs.monthlyRent > 0) {
    const annualRent = inputs.monthlyRent * 12;
    if (inputs.rentPaymentOption === 'max-points') {
      const transactionFee = annualRent * 0.03;
      transactionFeeNotCovered = Math.max(0, transactionFee - biltCashBreakdown.rentPaymentUsed);
      rentPaymentDetails = {
        option: 'max-points' as const,
        annualRent,
        transactionFee,
        transactionFeeNotCovered,
      };
    } else {
      rentPaymentDetails = {
        option: 'no-fee' as const,
        annualRent,
      };
    }
  }

  // Net value calculation
  const netValue = pointsValue + biltCashValue + annualCredits + signUpBonuses + 
                   benefitValues - card.annualFee - transactionFeeNotCovered;

  return {
    card,
    pointsBreakdown,
    pointsValue,
    biltCashBreakdown,
    biltCashValue,
    biltCashMultiplier: inputs.biltCashValue,
    annualCredits,
    signUpBonuses,
    benefitValues,
    annualFee: card.annualFee,
    netValue,
    rentPaymentDetails,
  };
}

export function compareCards(inputs: UserInputs, cards: Card[]): CalculationResult[] {
  const results = cards.map(card => {
    const pointsBreakdown = calculateAnnualPoints(card, inputs);
    const biltCashBreakdown = calculateBiltCash(card, inputs, pointsBreakdown.total);
    return calculateNetValue(card, inputs, pointsBreakdown, biltCashBreakdown);
  });

  // Sort by net value (highest first)
  return results.sort((a, b) => b.netValue - a.netValue);
}
