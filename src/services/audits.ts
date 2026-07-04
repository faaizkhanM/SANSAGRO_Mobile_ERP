import { database } from '../database';
import AuditSheet from '../database/models/AuditSheet';
import Livestock from '../database/models/Livestock';
import { Q } from '@nozbe/watermelondb';

/**
 * Executes a local database query to get the baseline expected count of animals.
 */
export const getExpectedLivestockCount = async (statusFilter?: string): Promise<number> => {
  const query = statusFilter 
    ? [Q.where('status', statusFilter)]
    : [Q.where('status', Q.notEq('sold'))]; // exclude sold animals by default
    
  return await database.collections.get<Livestock>('livestock').query(...query).fetchCount();
};

/**
 * Writes an Audit Sheet, instantly checking for discrepancies securely and silently.
 */
export const performAudit = async (
  type: string,
  expectedCount: number,
  actualCount: number,
  verifiedBy: string
): Promise<AuditSheet> => {
  // Pure local logic discrepancy detection
  const discrepancyFlag = expectedCount !== actualCount;

  return await database.write(async () => {
    return await database.collections.get<AuditSheet>('audit_sheets').create(record => {
      record.date = new Date();
      record.type = type;
      record.expectedCount = expectedCount;
      record.actualCount = actualCount;
      record.discrepancyFlag = discrepancyFlag;
      // Escalate immediately if figures conflict by shifting into "pending" state.
      record.status = discrepancyFlag ? 'pending' : 'approved';
      record.verifiedBy = verifiedBy;
      record.isSynced = false;
      record.lastModifiedBy = verifiedBy;
    });
  });
};
