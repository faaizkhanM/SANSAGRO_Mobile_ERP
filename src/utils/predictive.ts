// predictive.ts

/**
 * Calculates a simple linear regression over an array of numbers.
 * y = mx + b
 * Returns the forecasted value for the next index.
 */
export const forecastNextMonth = (historicalData: number[]): number => {
  if (historicalData.length === 0) return 0;
  if (historicalData.length === 1) return historicalData[0];

  const n = historicalData.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  for (let i = 0; i < n; i++) {
    const x = i + 1; // months 1, 2, 3...
    const y = historicalData[i];
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumXX += x * x;
  }

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // Forecast for next month (n + 1)
  const nextX = n + 1;
  const prediction = slope * nextX + intercept;
  
  return prediction > 0 ? prediction : 0; // Overhead shouldn't be negative
};

/**
 * Calculates feed runtime threshold.
 * Checks if current feed inventory is below the 5-day utilization threshold.
 */
export const checkBioSecurityThreat = (
  currentFeedKg: number, 
  dailyFeedConsumptionRate: number
): boolean => {
  const runtimeDays = currentFeedKg / dailyFeedConsumptionRate;
  return runtimeDays < 5;
};
