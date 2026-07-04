import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export default class ProductionLog extends Model {
  static table = 'production_logs';

  @field('item_type') itemType!: string;
  @field('quantity') quantity!: number;
  @field('unit') unit!: string;
  @date('log_date') logDate!: Date;
  @field('is_synced') isSynced!: boolean;
  @field('last_modified_by') lastModifiedBy!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
