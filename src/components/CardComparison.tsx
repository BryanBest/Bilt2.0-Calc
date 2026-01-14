import { CalculationResult } from '../utils/types';
import CardCard from './CardCard';

interface CardComparisonProps {
  results: CalculationResult[];
}

export default function CardComparison({ results }: CardComparisonProps) {
  if (results.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center text-gray-500">
        Enter your spending information above to see card comparisons.
      </div>
    );
  }

  const winner = results[0]; // Results are sorted by net value

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Card Comparison</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {results.map((result, index) => (
          <CardCard
            key={result.card.id}
            result={result}
            isWinner={result.card.id === winner.card.id}
            rank={index + 1}
          />
        ))}
      </div>
    </div>
  );
}
