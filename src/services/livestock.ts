import { database } from '../database';
import Livestock from '../database/models/Livestock';
import WeightLog from '../database/models/WeightLog';
import ProductionLog from '../database/models/ProductionLog';

/**
 * Logs a new weight for a specific animal, automatically appending to history 
 * and updating the primary profile current_weight flag instantly.
 */
export const logWeight = async (livestockId: string, weightKg: number, loggedBy: string): Promise<WeightLog> => {
  return await database.write(async () => {
    const animal = await database.collections.get<Livestock>('livestock').find(livestockId);
    
    // Create atomic weight log entry
    const weightLog = await database.collections.get<WeightLog>('weight_logs').create(record => {
      record.livestock.set(animal);
      record.weightKg = weightKg;
      record.logDate = new Date();
      record.isSynced = false;
      record.lastModifiedBy = loggedBy;
    });

    // Update current weight tracker on animal profile
    await animal.update(record => {
      record.currentWeight = weightKg;
      record.isSynced = false;
      record.lastModifiedBy = loggedBy;
    });

    return weightLog;
  });
};

/**
 * Tracks batch or individual production yields (e.g. daily milk or egg harvest).
 */
export const logProduction = async (
  itemType: 'milk' | 'eggs' | 'crops',
  quantity: number,
  unit: string,
  loggedBy: string
): Promise<ProductionLog> => {
  return await database.write(async () => {
    return await database.collections.get<ProductionLog>('production_logs').create(record => {
      record.itemType = itemType;
      record.quantity = quantity;
      record.unit = unit;
      record.logDate = new Date();
      record.isSynced = false;
      record.lastModifiedBy = loggedBy;
    });
  });
};
