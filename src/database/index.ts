import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schema';
import User from './models/User';
import FinancialLedger from './models/FinancialLedger';
import Livestock from './models/Livestock';
import WeightLog from './models/WeightLog';
import ProductionLog from './models/ProductionLog';
import Task from './models/Task';
import Checklist from './models/Checklist';
import AuditSheet from './models/AuditSheet';

const adapter = new SQLiteAdapter({
  schema,
  // Temporarily disabled to prevent Android JSI hangs on React Native 0.86
  jsi: false, 
  onSetUpError: error => {
    // Handle database setup error, typically means falling back to a clean state or alerting the user
    console.error('WatermelonDB Setup Error', error);
  }
});

export const database = new Database({
  adapter,
  modelClasses: [
    User,
    FinancialLedger,
    Livestock,
    WeightLog,
    ProductionLog,
    Task,
    Checklist,
    AuditSheet,
  ],
});

/**
 * Pre-flight Seed Logic
 * Validates the users collection. If totally empty (fresh install), 
 * it seeds the foundation security profiles for testing.
 */
const seedInitialData = async () => {
  try {
    const usersCollection = database.collections.get<User>('users');
    const count = await usersCollection.query().fetchCount();

    if (count === 0) {
      console.log('[DB] Seeding foundational security profiles...');
      await database.write(async () => {
        // Owner Profile
        await usersCollection.create(user => {
          user.name = 'Farm Owner';
          user.role = 'owner';
          user.pinHash = '1111'; // Mock hash for testing
          user.active = true;
          user.isSynced = false;
          user.lastModifiedBy = 'system_seed';
        });

        // Worker Profile
        await usersCollection.create(user => {
          user.name = 'Field Operator';
          user.role = 'worker';
          user.pinHash = '2222';
          user.active = true;
          user.isSynced = false;
          user.lastModifiedBy = 'system_seed';
        });
      });
      console.log('[DB] Seed successful.');
    }
  } catch (error) {
    console.error('[DB] Seeding failed:', error);
  }
};

// Fire the seed logic off the main thread safely during app initialization
seedInitialData();
