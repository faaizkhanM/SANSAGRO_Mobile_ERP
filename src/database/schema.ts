import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'users',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'pin_hash', type: 'string' },
        { name: 'role', type: 'string' },
        { name: 'active', type: 'boolean' },
        { name: 'is_synced', type: 'boolean' },
        { name: 'updated_at', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'last_modified_by', type: 'string' },
      ]
    }),
    tableSchema({
      name: 'financial_ledger',
      columns: [
        { name: 'type', type: 'string' },
        { name: 'category', type: 'string' },
        { name: 'amount', type: 'number' },
        { name: 'currency', type: 'string' },
        { name: 'description', type: 'string', isOptional: true },
        { name: 'timestamp', type: 'number' },
        { name: 'logged_by', type: 'string' },
        { name: 'is_synced', type: 'boolean' },
        { name: 'updated_at', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'last_modified_by', type: 'string' },
      ]
    }),
    tableSchema({
      name: 'livestock',
      columns: [
        { name: 'tag_number', type: 'string' },
        { name: 'status', type: 'string' },
        { name: 'birth_date', type: 'number' },
        { name: 'current_weight', type: 'number' },
        { name: 'is_synced', type: 'boolean' },
        { name: 'updated_at', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'last_modified_by', type: 'string' },
      ]
    }),
    tableSchema({
      name: 'weight_logs',
      columns: [
        { name: 'livestock_id', type: 'string', isIndexed: true },
        { name: 'weight_kg', type: 'number' },
        { name: 'log_date', type: 'number' },
        { name: 'is_synced', type: 'boolean' },
        { name: 'updated_at', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'last_modified_by', type: 'string' },
      ]
    }),
    tableSchema({
      name: 'production_logs',
      columns: [
        { name: 'item_type', type: 'string' },
        { name: 'quantity', type: 'number' },
        { name: 'unit', type: 'string' },
        { name: 'log_date', type: 'number' },
        { name: 'is_synced', type: 'boolean' },
        { name: 'updated_at', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'last_modified_by', type: 'string' },
      ]
    }),
    tableSchema({
      name: 'tasks',
      columns: [
        { name: 'title', type: 'string' },
        { name: 'status', type: 'string' },
        { name: 'local_image_path', type: 'string', isOptional: true },
        { name: 'remote_image_url', type: 'string', isOptional: true },
        { name: 'is_synced', type: 'boolean' },
        { name: 'updated_at', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'last_modified_by', type: 'string' },
      ]
    }),
    tableSchema({
      name: 'checklists',
      columns: [
        { name: 'task_id', type: 'string', isIndexed: true },
        { name: 'item_text', type: 'string' },
        { name: 'is_done', type: 'boolean' },
        { name: 'is_synced', type: 'boolean' },
        { name: 'updated_at', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'last_modified_by', type: 'string' },
      ]
    }),
    tableSchema({
      name: 'audit_sheets',
      columns: [
        { name: 'date', type: 'number' },
        { name: 'type', type: 'string' },
        { name: 'expected_count', type: 'number' },
        { name: 'actual_count', type: 'number' },
        { name: 'discrepancy_flag', type: 'boolean' },
        { name: 'status', type: 'string' },
        { name: 'verified_by', type: 'string', isOptional: true },
        { name: 'is_synced', type: 'boolean' },
        { name: 'updated_at', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'last_modified_by', type: 'string' },
      ]
    }),
  ]
});
