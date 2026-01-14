import { useState, useEffect } from 'react';
import { UserInputs, CalculationResult } from './utils/types';
import { cards } from './data/cardData';
import { compareCards } from './utils/calculations';
import InputForm from './components/InputForm';
import CardComparison from './components/CardComparison';

const defaultInputs: UserInputs = {
  monthlyRent: 0,
  monthlyDining: 0,
  monthlyGrocery: 0,
  monthlyTravel: 0,
  monthlyEveryday: 0,
  monthlyLyft: 0,
  lyftLinked: false,
  monthlyWalgreens: 0,
  monthlyPartnerRestaurants: 0,
  monthlyPartnerFitness: 0,
  obsidianCategory: 'dining',
  palladiumSignUpEligible: false,
  rentPaymentOption: 'no-fee',
  monthlyBiltCashForRent: 0,
  pointsValueCents: 1.5,
  biltCashValue: 1.0,
  includeBenefitValues: false,
  hotelSpendAmount: 0,
  calculationMode: 'first-year',
};

function App() {
  const [inputs, setInputs] = useState<UserInputs>(defaultInputs);
  const [results, setResults] = useState<CalculationResult[]>([]);

  // Calculate initial results on mount
  useEffect(() => {
    const initialResults = compareCards(inputs, cards);
    setResults(initialResults);
  }, []);

  const handleInputChange = (field: keyof UserInputs, value: any) => {
    const newInputs = { ...inputs, [field]: value };
    setInputs(newInputs);
    
    // Recalculate results in real-time
    const newResults = compareCards(newInputs, cards);
    setResults(newResults);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Bilt 2.0 Card Comparison Calculator
          </h1>
          <p className="text-gray-600">
            Compare the Blue, Obsidian, and Palladium cards to find the best value for your spending
          </p>
        </header>

        <InputForm inputs={inputs} onInputChange={handleInputChange} />
        
        <CardComparison results={results} />

        <footer className="mt-8 text-center text-sm text-gray-500">
          <p>
            This calculator is for estimation purposes only. Actual rewards and benefits may vary.
          </p>
          <p className="mt-2">
            Bilt Cash expires annually (except up to $100 rollover for Palladium).
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
