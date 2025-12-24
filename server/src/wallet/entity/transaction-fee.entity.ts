import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity("transaction_fee")
export class TransactionFee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalFeesCollected: number;

}
