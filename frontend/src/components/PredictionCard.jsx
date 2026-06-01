export default function PredictionCard({ prediction }) {
  if (!prediction) {
    return null;
  }

  const {
    disease,
    confidence_percentage,
    recommendation,
    top_predictions = []
  } = prediction;

  const isHealthy = disease.toLowerCase().includes('healthy');
  const bgColor = isHealthy ? 'bg-green-50 dark:bg-green-900' : 'bg-orange-50 dark:bg-orange-900';
  const borderColor = isHealthy ? 'border-green-200 dark:border-green-700' : 'border-orange-200 dark:border-orange-700';
  const textColor = isHealthy ? 'text-green-800 dark:text-green-100' : 'text-orange-800 dark:text-orange-100';

  return (
    <div className="space-y-4">
      {/* Disease Result Card */}
      <div className={`${bgColor} ${borderColor} border rounded-lg p-6`}>
        <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-2 uppercase tracking-wide">
          Disease Detected
        </h3>
        <p className={`text-3xl font-bold ${textColor}`}>
          {disease}
        </p>
      </div>

      {/* Confidence Score Card */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-4 uppercase tracking-wide">
          Confidence Score
        </h3>

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {confidence_percentage}%
          </span>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Accuracy
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              confidence_percentage >= 80
                ? 'bg-green-500'
                : confidence_percentage >= 60
                  ? 'bg-yellow-500'
                  : 'bg-orange-500'
            }`}
            style={{ width: `${confidence_percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Recommendation Card */}
      <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-6">
        <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-100 mb-3 uppercase tracking-wide">
          Recommendation
        </h3>
        <p className="text-blue-700 dark:text-blue-200 leading-relaxed">
          {recommendation}
        </p>
      </div>

      {/* Top Predictions */}
      {top_predictions.length > 0 && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-4 uppercase tracking-wide">
            Other Predictions
          </h3>
          <div className="space-y-3">
            {top_predictions.slice(1, 4).map((pred, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300 text-sm">
                  {pred.disease}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gray-400 dark:bg-gray-500 h-2 rounded-full"
                      style={{ width: `${pred.confidence * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 w-10 text-right">
                    {(pred.confidence * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
