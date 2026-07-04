import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export default class FinancialLedger extends Model {
  static table = 'financial_ledger';

  @field('type') type!: string;
  @field('category') category!: string;
  @field('amount') amount!: number;
  @field('currency') currency!: string;
  @field('description') description!: string;
  @date('timestamp') timestamp!: Date;
  @field('logged_by') loggedBy!: string;
  @field('is_synced') isSynced!: boolean;
  @field('last_modified_by') lastModifiedBy!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
