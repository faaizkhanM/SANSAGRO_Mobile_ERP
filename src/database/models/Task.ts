import { Model, Query } from '@nozbe/watermelondb';
import { field, date, readonly, children } from '@nozbe/watermelondb/decorators';
import { associations } from '@nozbe/watermelondb/Model';
import type Checklist from './Checklist';

export default class Task extends Model {
  static table = 'tasks';

  static associations = {
    checklists: { type: 'has_many' as const, foreignKey: 'task_id' },
  };

  @field('title') title!: string;
  @field('status') status!: string;
  @field('local_image_path') localImagePath!: string;
  @field('remote_image_url') remoteImageUrl!: string;
  @field('is_synced') isSynced!: boolean;
  @field('last_modified_by') lastModifiedBy!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children('checklists') checklists!: Query<Checklist>;
}
