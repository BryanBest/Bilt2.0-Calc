import { UserInputs } from '../utils/types';

interface InputFormProps {
  inputs: UserInputs;
  onInputChange: (field: keyof UserInputs, value: any) => void;
}

export default function InputForm({ inputs, onInputChange }: InputFormProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Spending Profile</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Core Spending Section */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Core Spending</h3>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Rent/Mortgage ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyRent || ''}
            onChange={(e) => onInputChange('monthlyRent', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {inputs.monthlyRent > 0 && (
          <>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rent/Mortgage Payment Option
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="rentPaymentOption"
                    value="no-fee"
                    checked={inputs.rentPaymentOption === 'no-fee'}
                    onChange={(e) => onInputChange('rentPaymentOption', e.target.value as 'no-fee' | 'max-points')}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">No Transaction Fees</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="rentPaymentOption"
                    value="max-points"
                    checked={inputs.rentPaymentOption === 'max-points'}
                    onChange={(e) => onInputChange('rentPaymentOption', e.target.value as 'no-fee' | 'max-points')}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">Max Points</span>
                </label>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {inputs.rentPaymentOption === 'no-fee' 
                  ? 'Redeem Bilt Cash to unlock points (no transaction fee)'
                  : 'Earn 1X points with 3% transaction fee (auto-covered by Bilt Cash)'}
              </p>
            </div>

            {inputs.rentPaymentOption === 'no-fee' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Monthly Bilt Cash to Redeem for Rent ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={inputs.monthlyBiltCashForRent || ''}
                  onChange={(e) => onInputChange('monthlyBiltCashForRent', parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Every $3 of Bilt Cash unlocks 100 points, up to your full rent amount
                </p>
              </div>
            )}
          </>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Dining ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyDining || ''}
            onChange={(e) => onInputChange('monthlyDining', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Grocery ($)
            {inputs.monthlyGrocery * 12 > 25000 && (
              <span className="text-orange-600 text-xs ml-2">⚠️ Over $25K/year cap for Obsidian</span>
            )}
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyGrocery || ''}
            onChange={(e) => onInputChange('monthlyGrocery', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Travel ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyTravel || ''}
            onChange={(e) => onInputChange('monthlyTravel', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Everyday/Other ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyEveryday || ''}
            onChange={(e) => onInputChange('monthlyEveryday', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Partner Usage Section */}
        <div className="md:col-span-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Partner Usage</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Lyft ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyLyft || ''}
            onChange={(e) => onInputChange('monthlyLyft', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <label className="flex items-center mt-2">
            <input
              type="checkbox"
              checked={inputs.lyftLinked}
              onChange={(e) => onInputChange('lyftLinked', e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm text-gray-600">Linked to Bilt account</span>
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Walgreens ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyWalgreens || ''}
            onChange={(e) => onInputChange('monthlyWalgreens', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Partner Restaurants ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyPartnerRestaurants || ''}
            onChange={(e) => onInputChange('monthlyPartnerRestaurants', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Bilt Neighborhood Partners</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Partner Fitness ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.monthlyPartnerFitness || ''}
            onChange={(e) => onInputChange('monthlyPartnerFitness', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Bilt Neighborhood Partners</p>
        </div>

        {/* Card-Specific Choices */}
        <div className="md:col-span-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Card-Specific Choices</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Obsidian Card Category (for 3X points)
          </label>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="obsidianCategory"
                value="dining"
                checked={inputs.obsidianCategory === 'dining'}
                onChange={(e) => onInputChange('obsidianCategory', e.target.value as 'dining' | 'grocery')}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Dining</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="obsidianCategory"
                value="grocery"
                checked={inputs.obsidianCategory === 'grocery'}
                onChange={(e) => onInputChange('obsidianCategory', e.target.value as 'dining' | 'grocery')}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Grocery</span>
            </label>
          </div>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={inputs.palladiumSignUpEligible}
              onChange={(e) => onInputChange('palladiumSignUpEligible', e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">
              Will spend $4,000 in first 3 months (Palladium 50K points bonus)
            </span>
          </label>
        </div>

        {/* Valuation Preferences */}
        <div className="md:col-span-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Valuation Preferences</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bilt Points Value (cents per point)
          </label>
          <input
            type="number"
            min="0"
            step="0.1"
            value={inputs.pointsValueCents || ''}
            onChange={(e) => onInputChange('pointsValueCents', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Default: 1.5 cpp (typical travel transfer value)</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
            Bilt Cash Value ($ per $1 Bilt Cash)
            <div className="relative group">
              <svg className="w-4 h-4 text-gray-400 cursor-help" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-64 bg-white border border-gray-300 rounded-lg shadow-lg p-3 z-10">
                <p className="text-xs font-semibold text-gray-800 mb-2">Spend your Bilt Cash</p>
                <p className="text-xs text-gray-600 mb-2">Starting in February, use your Bilt Cash toward what matters most to you—as dollar-for-dollar value or one-time access to status upgrades.</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Hotel credits</li>
                  <li>• Dining credits</li>
                  <li>• Fitness credits</li>
                  <li>• Lyft credits</li>
                  <li>• Home Delivery credits</li>
                  <li>• Bilt Collection credits</li>
                  <li>• Unlock higher transfer bonuses</li>
                  <li>• Unlock access to Home Away from Home hotels</li>
                  <li>• Unlock early access to Experiences</li>
                </ul>
              </div>
            </div>
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.biltCashValue || ''}
            onChange={(e) => onInputChange('biltCashValue', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Default: $1.00 per $1 Bilt Cash (1:1 ratio)</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Priority Pass Value ($/year)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.priorityPassValue || ''}
            onChange={(e) => onInputChange('priorityPassValue', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Enter what you value Priority Pass at (default: $200/year)</p>
        </div>

        {/* Optional Advanced */}
        <div className="md:col-span-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Optional Advanced</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
            Annual Hotel Spend via Bilt Travel Portal ($)
            <div className="relative group">
              <svg className="w-4 h-4 text-gray-400 cursor-help" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-72 bg-white border border-gray-300 rounded-lg shadow-lg p-3 z-10">
                <p className="text-xs font-semibold text-gray-800 mb-2">Annual Hotel Credits</p>
                <p className="text-xs text-gray-600 mb-2">Statement credits applied to qualifying Bilt Travel Portal hotel bookings:</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li><span className="font-medium">Bilt Blue:</span> No hotel credit</li>
                  <li><span className="font-medium">Bilt Obsidian:</span> $100/year (2 × $50 credits)</li>
                  <li><span className="font-medium">Bilt Palladium:</span> $400/year (2 × $200 credits)</li>
                </ul>
                <p className="text-xs text-gray-500 mt-2 italic">Enter your expected annual hotel spend to include credits in calculations</p>
              </div>
            </div>
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={inputs.hotelSpendAmount || ''}
            onChange={(e) => onInputChange('hotelSpendAmount', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Annual amount you plan to spend on hotel bookings through Bilt Travel Portal</p>
        </div>

        {/* Calculation Mode */}
        <div className="md:col-span-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Calculation Mode</h3>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="calculationMode"
                value="first-year"
                checked={inputs.calculationMode === 'first-year'}
                onChange={(e) => onInputChange('calculationMode', e.target.value as 'first-year' | 'ongoing')}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">First Year (includes sign-up bonuses)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="calculationMode"
                value="ongoing"
                checked={inputs.calculationMode === 'ongoing'}
                onChange={(e) => onInputChange('calculationMode', e.target.value as 'first-year' | 'ongoing')}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Ongoing (annual)</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
