import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export default class AuditSheet extends Model {
  static table = 'audit_sheets';

  @date('date') date!: Date;
  @field('type') type!: string;
  @field('expected_count') expectedCount!: number;
  @field('actual_count') actualCount!: number;
  @field('discrepancy_flag') discrepancyFlag!: boolean;
  @field('status') status!: string;
  @field('verified_by') verifiedBy!: string;
  @field('is_synced') isSynced!: boolean;
  @field('last_modified_by') lastModifiedBy!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
