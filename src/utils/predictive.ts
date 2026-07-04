import { database } from '../database';
import FinancialLedger from '../database/models/FinancialLedger';
import { Q } from '@nozbe/watermelondb';

/**
 * Highly optimized, lightweight Linear Regression calculation running directly on the device.
 * Takes an array of points [x (time), y (value)] and mathematically predicts the next 'n' value.
 */
export const calculateLinearRegression = (data: [number, number][], predictX: number): number => {
  const n = data.length;
  if (n === 0) return 0;
  if (n === 1) return data[0][1];

  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
  
  for (const [x, y] of data) {
    sumX += x;
    sumY += y;
    sumXY += (x * y);
    sumXX += (x * x);
  }

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return slope * predictX + intercept;
};

/**
 * Forecasts Next Month's Operational Expenses (Burn Rate)
 * Analyzes raw historical financial ledger outlays to project future burn rate using local predictive algorithms.
 */
export const forecastNextMonthExpenses = async (): Promise<number> => {
  // Extract all pure historical outlays
  const outlays = await database.collections.get<FinancialLedger>('financial_ledger').query(
    Q.where('type', 'outflow'),
    Q.sortBy('timestamp', Q.asc)
  ).fetch();

  if (outlays.length === 0) return 0;

  const timeSeries: Record<number, number> = {};
  const DAY_MS = 1000 * 60 * 60 * 24;
  const baseTime = outlays[0].timestamp.getTime();

  // Compress and aggregate data points per day
  outlays.forEach(tx => {
    const dayIndex = Math.floor((tx.timestamp.getTime() - baseTime) / DAY_MS);
    timeSeries[dayIndex] = (timeSeries[dayIndex] || 0) + tx.amount;
  });

  const dataPoints: [number, number][] = Object.entries(timeSeries).map(([day, amt]) => [parseInt(day, 10), amt]);
  dataPoints.sort((a, b) => a[0] - b[0]);

  const lastDay = dataPoints.length > 0 ? dataPoints[dataPoints.length - 1][0] : 0;
  let nextMonthForecast = 0;

  // Project out values for the upcoming 30 days based on established trajectory lines
  for (let i = 1; i <= 30; i++) {
    const prediction = calculateLinearRegression(dataPoints, lastDay + i);
    nextMonthForecast += Math.max(0, prediction); // Floor at 0, no negative expenses
  }

  return nextMonthForecast;
};
