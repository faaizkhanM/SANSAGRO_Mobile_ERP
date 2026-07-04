import { Model, Relation } from '@nozbe/watermelondb';
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators';
import { associations } from '@nozbe/watermelondb/Model';
import type Livestock from './Livestock';

export default class WeightLog extends Model {
  static table = 'weight_logs';

  static associations = {
    livestock: { type: 'belongs_to' as const, key: 'livestock_id' },
  };

  @relation('livestock', 'livestock_id') livestock!: Relation<Livestock>;
  @field('weight_kg') weightKg!: number;
  @date('log_date') logDate!: Date;
  @field('is_synced') isSynced!: boolean;
  @field('last_modified_by') lastModifiedBy!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
