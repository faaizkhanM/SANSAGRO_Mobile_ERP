import { database } from '../database';
import Livestock from '../database/models/Livestock';
import FinancialLedger from '../database/models/FinancialLedger';
import { Q } from '@nozbe/watermelondb';

/**
 * Live Valuation Calculator
 * Computes estimated asset values on the fly locally by processing historical animal weight fields 
 * multiplied by an owner-defined market price per kg coefficient.
 */
export const calculateLiveValuation = async (livestockId: string, pricePerKg: number): Promise<number> => {
  const animal = await database.collections.get<Livestock>('livestock').find(livestockId);
  if (!animal || !animal.currentWeight) return 0;
  return animal.currentWeight * pricePerKg;
};

/**
 * Historical Margin Tracker
 * Calculates net margin by parsing and summing historical feed/medicine outflows tagged 
 * to a specific cohort or animal ID locally and subtracting it from the current estimated sale price.
 */
export const calculateHistoricalMargin = async (livestockId: string, currentEstimatedPrice: number): Promise<number> => {
  const animal = await database.collections.get<Livestock>('livestock').find(livestockId);
  if (!animal) return 0;

  // Query all local outflow ledgers where description matches animal tags
  const taggedOutflows = await database.collections.get<FinancialLedger>('financial_ledger').query(
    Q.where('type', 'outflow'),
    Q.or(
      Q.where('description', Q.like(`%${livestockId}%`)),
      Q.where('description', Q.like(`%${animal.tagNumber}%`))
    )
  ).fetch();

  // Pure JavaScript sum aggregation running instantly on main thread
  const totalCost = taggedOutflows.reduce((acc, tx) => acc + tx.amount, 0);
  
  return currentEstimatedPrice - totalCost;
};

/**
 * Calculates aggregate live valuation for the entire active herd instantly locally.
 */
export const calculateHerdValuation = async (pricePerKg: number): Promise<number> => {
  const allLivestock = await database.collections.get<Livestock>('livestock').query(
    Q.where('status', Q.notEq('sold'))
  ).fetch();
  
  return allLivestock.reduce((acc, animal) => acc + ((animal.currentWeight || 0) * pricePerKg), 0);
};
