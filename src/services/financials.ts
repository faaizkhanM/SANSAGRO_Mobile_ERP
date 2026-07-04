import { database } from '../database';
import FinancialLedger from '../database/models/FinancialLedger';
import User from '../database/models/User';

/**
 * Logs a new cash transaction with instant offline handling.
 */
export const addTransaction = async (
  type: 'inflow' | 'outflow',
  category: string,
  amount: number,
  currency: string,
  description: string,
  loggedBy: string
): Promise<FinancialLedger> => {
  return await database.write(async () => {
    return await database.collections.get<FinancialLedger>('financial_ledger').create(record => {
      record.type = type;
      record.category = category;
      record.amount = amount;
      record.currency = currency;
      record.description = description;
      record.timestamp = new Date();
      record.loggedBy = loggedBy;
      record.isSynced = false;
      record.lastModifiedBy = loggedBy;
    });
  });
};

/**
 * Synchronously (locally) computes the current cash balance by aggregating all financial ledger records.
 */
export const getBalance = async (): Promise<number> => {
  const transactions = await database.collections.get<FinancialLedger>('financial_ledger').query().fetch();
  return transactions.reduce((acc, tx) => {
    return tx.type === 'inflow' ? acc + tx.amount : acc - tx.amount;
  }, 0);
};

/**
 * Calculates a worker's wage and creates a corresponding outflow ledger entry.
 */
export const calculateAndPayWage = async (
  userId: string,
  wageType: 'daily' | 'fixed',
  rate: number,
  daysWorked: number = 1,
  loggedBy: string
): Promise<FinancialLedger> => {
  const user = await database.collections.get<User>('users').find(userId);
  if (!user) throw new Error('User not found');

  const payoutAmount = wageType === 'daily' ? rate * daysWorked : rate;
  
  return await addTransaction(
    'outflow',
    'wage_payout',
    payoutAmount,
    'USD', // Standardizing on USD, but could be dynamic
    `Wage payout for ${user.name} (${wageType} rate)`,
    loggedBy
  );
};
