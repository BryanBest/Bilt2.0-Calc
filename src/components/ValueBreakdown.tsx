import { useState } from 'react';
import { CalculationResult } from '../utils/types';

interface ValueBreakdownProps {
  result: CalculationResult;
}

export default function ValueBreakdown({ result }: ValueBreakdownProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { pointsBreakdown, biltCashBreakdown, pointsValue, biltCashValue, biltCashMultiplier, annualCredits, signUpBonuses, benefitValues, annualFee, netValue, rentPaymentDetails } = result;

  return (
    <div className="border-t border-gray-300 pt-4 mt-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left flex items-center justify-between text-sm font-medium text-gray-700 hover:text-blue-600"
      >
        <span>{isExpanded ? '▼' : '▶'} Detailed Breakdown</span>
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-4 text-sm">
          {/* Rent Payment Details */}
          {rentPaymentDetails && (
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Rent/Mortgage Payment Details</h4>
              <div className="bg-gray-50 p-3 rounded space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Option:</span>
                  <span className="font-medium text-gray-800">
                    {rentPaymentDetails.option === 'no-fee' ? 'No Transaction Fees' : 'Max Points'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Annual Rent/Mortgage:</span>
                  <span className="font-medium text-gray-800">${rentPaymentDetails.annualRent.toLocaleString()}</span>
                </div>
                {rentPaymentDetails.option === 'max-points' && rentPaymentDetails.transactionFee !== undefined && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Transaction Fee (3%):</span>
                      <span className="font-medium text-gray-800">${rentPaymentDetails.transactionFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bilt Cash Used for Fee:</span>
                      <span className="font-medium text-gray-800">${biltCashBreakdown.rentPaymentUsed.toFixed(2)}</span>
                    </div>
                    {rentPaymentDetails.transactionFeeNotCovered !== undefined && rentPaymentDetails.transactionFeeNotCovered > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fee Not Covered:</span>
                        <span className="font-medium text-red-600">${rentPaymentDetails.transactionFeeNotCovered.toFixed(2)}</span>
                      </div>
                    )}
                  </>
                )}
                {rentPaymentDetails.option === 'no-fee' && biltCashBreakdown.rentPaymentUsed > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bilt Cash Redeemed:</span>
                    <span className="font-medium text-gray-800">${biltCashBreakdown.rentPaymentUsed.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Points Breakdown */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Points Earned (Annual)</h4>
            <div className="bg-gray-50 p-3 rounded space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-600">Rent/Mortgage:</span>
                <span className="font-medium text-gray-800">{pointsBreakdown.rent.toLocaleString()} pts</span>
              </div>
              {pointsBreakdown.dining > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Dining:</span>
                  <span className="font-medium text-gray-800">{pointsBreakdown.dining.toLocaleString()} pts</span>
                </div>
              )}
              {pointsBreakdown.grocery > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Grocery:</span>
                  <span className="font-medium text-gray-800">{pointsBreakdown.grocery.toLocaleString()} pts</span>
                </div>
              )}
              {pointsBreakdown.travel > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Travel:</span>
                  <span className="font-medium text-gray-800">{pointsBreakdown.travel.toLocaleString()} pts</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Everyday:</span>
                <span className="font-medium text-gray-800">{pointsBreakdown.everyday.toLocaleString()} pts</span>
              </div>
              {pointsBreakdown.partnerRestaurants > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Partner Restaurants:</span>
                  <span className="font-medium text-gray-800">{pointsBreakdown.partnerRestaurants.toLocaleString()} pts</span>
                </div>
              )}
              {pointsBreakdown.partnerFitness > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Partner Fitness:</span>
                  <span className="font-medium text-gray-800">{pointsBreakdown.partnerFitness.toLocaleString()} pts</span>
                </div>
              )}
              {pointsBreakdown.lyft > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Lyft:</span>
                  <span className="font-medium text-gray-800">{pointsBreakdown.lyft.toLocaleString()} pts</span>
                </div>
              )}
              {pointsBreakdown.walgreens > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Walgreens:</span>
                  <span className="font-medium text-gray-800">{pointsBreakdown.walgreens.toLocaleString()} pts</span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-300 pt-1 mt-1 font-semibold">
                <span className="text-gray-800">Total Points:</span>
                <span className="text-gray-800">{pointsBreakdown.total.toLocaleString()} pts</span>
              </div>
            </div>
          </div>

          {/* Bilt Cash Breakdown */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Bilt Cash Breakdown</h4>
            <div className="bg-gray-50 p-3 rounded space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-600">Purchase-Based (4% on non-rent):</span>
                <span className="font-medium text-gray-800">${biltCashBreakdown.purchaseBased.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Milestone-Based ($50 per 25K pts):</span>
                <span className="font-medium text-gray-800">${biltCashBreakdown.milestoneBased.toFixed(2)}</span>
              </div>
              {biltCashBreakdown.annualCredits > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Annual Credits:</span>
                  <span className="font-medium text-gray-800">${biltCashBreakdown.annualCredits.toFixed(2)}</span>
                </div>
              )}
              {biltCashBreakdown.signUpBonus > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Sign-Up Bonus:</span>
                  <span className="font-medium text-gray-800">${biltCashBreakdown.signUpBonus.toFixed(2)}</span>
                </div>
              )}
              {biltCashBreakdown.rentPaymentUsed > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Used for Rent Payment:</span>
                  <span className="font-medium text-red-600">-${biltCashBreakdown.rentPaymentUsed.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-300 pt-1 mt-1 font-semibold">
                <span className="text-gray-800">Net Bilt Cash:</span>
                <span className="text-gray-800">${biltCashBreakdown.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-300 pt-2 mt-2">
                <span className="text-gray-600">Bilt Cash Value Multiplier:</span>
                <span className="font-medium text-gray-800">${biltCashMultiplier.toFixed(2)} per $1</span>
              </div>
              <div className="flex justify-between border-t-2 border-blue-400 pt-1 mt-1 font-semibold text-blue-700">
                <span>Bilt Cash Value:</span>
                <span>${biltCashValue.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Value Summary */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Value Summary</h4>
            <div className="bg-blue-50 p-3 rounded space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-700">Points Value:</span>
                <span className="font-medium text-gray-800">${pointsValue.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Bilt Cash Value:</span>
                <span className="font-medium text-gray-800">${biltCashValue.toFixed(2)}</span>
              </div>
              {annualCredits > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-700">Travel Hotel Credits:</span>
                  <span className="font-medium text-gray-800">${annualCredits.toFixed(2)}</span>
                </div>
              )}
              {signUpBonuses > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-700">Sign-Up Bonuses:</span>
                  <span className="font-medium text-gray-800">${signUpBonuses.toFixed(2)}</span>
                </div>
              )}
              {benefitValues > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-700">Benefit Values:</span>
                  <span className="font-medium text-gray-800">${benefitValues.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-blue-200 pt-1 mt-1">
                <span className="text-gray-700">Subtotal:</span>
                <span className="font-medium text-gray-800">
                  ${(pointsValue + biltCashValue + annualCredits + signUpBonuses + benefitValues).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Annual Fee:</span>
                <span className="font-medium text-red-600">-${annualFee.toFixed(2)}</span>
              </div>
              {rentPaymentDetails && rentPaymentDetails.transactionFeeNotCovered !== undefined && rentPaymentDetails.transactionFeeNotCovered > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-700">Transaction Fee (Not Covered):</span>
                  <span className="font-medium text-red-600">-${rentPaymentDetails.transactionFeeNotCovered.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between border-t-2 border-blue-500 pt-1 mt-1 font-bold text-lg">
                <span className="text-gray-800">Net Annual Value:</span>
                <span className="text-blue-600">${netValue.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
