import { CalculationResult } from '../utils/types';
import ValueBreakdown from './ValueBreakdown';

interface CardCardProps {
  result: CalculationResult;
  isWinner: boolean;
  rank: number;
}

export default function CardCard({ result, isWinner }: CardCardProps) {
  const { card, netValue } = result;

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${isWinner ? 'ring-4 ring-green-500 border-2 border-green-500' : ''}`}>
      {isWinner && (
        <div className="bg-green-500 text-white text-center py-2 rounded-t-lg -mx-6 -mt-6 mb-4">
          <span className="font-bold">🏆 Best Value</span>
        </div>
      )}
      
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-800">{card.name}</h3>
          <p className="text-sm text-gray-600 italic">{card.tagline}</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-blue-600">
            ${netValue.toFixed(2)}
          </div>
          <div className="text-sm text-gray-500">Net Annual Value</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <span className="text-gray-600">Annual Fee:</span>
          <span className="font-semibold ml-2 text-gray-800">${card.annualFee}</span>
        </div>
        <div>
          <span className="text-gray-600">Points Value:</span>
          <span className="font-semibold ml-2 text-gray-800">${result.pointsValue.toFixed(2)}</span>
        </div>
        <div>
          <span className="text-gray-600">Bilt Cash:</span>
          <span className="font-semibold ml-2 text-gray-800">${result.biltCashValue.toFixed(2)}</span>
        </div>
        <div>
          <span className="text-gray-600">Credits:</span>
          <span className="font-semibold ml-2 text-gray-800">${result.annualCredits.toFixed(2)}</span>
        </div>
      </div>

      <ValueBreakdown result={result} />
    </div>
  );
}
