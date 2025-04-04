// transaction-volume.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity("transaction_volume")
export class TransactionVolume {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  totalTransactionVolume: number;
}
