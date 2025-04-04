import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('total_balance')
export class TotalBalance {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalCharges: number; // This will store the total of all charges
}
