import { Model, Relation } from '@nozbe/watermelondb';
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators';
import { associations } from '@nozbe/watermelondb/Model';
import type Task from './Task';

export default class Checklist extends Model {
  static table = 'checklists';

  static associations = {
    tasks: { type: 'belongs_to' as const, key: 'task_id' },
  };

  @relation('tasks', 'task_id') task!: Relation<Task>;
  @field('item_text') itemText!: string;
  @field('is_done') isDone!: boolean;
  @field('is_synced') isSynced!: boolean;
  @field('last_modified_by') lastModifiedBy!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
