import { Model, Query } from '@nozbe/watermelondb';
import { field, date, readonly, children } from '@nozbe/watermelondb/decorators';
import { associations } from '@nozbe/watermelondb/Model';
import type WeightLog from './WeightLog';

export default class Livestock extends Model {
  static table = 'livestock';

  static associations = {
    weight_logs: { type: 'has_many' as const, foreignKey: 'livestock_id' },
  };

  @field('tag_number') tagNumber!: string;
  @field('status') status!: string;
  @date('birth_date') birthDate!: Date;
  @field('current_weight') currentWeight!: number;
  @field('is_synced') isSynced!: boolean;
  @field('last_modified_by') lastModifiedBy!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children('weight_logs') weightLogs!: Query<WeightLog>;
}
