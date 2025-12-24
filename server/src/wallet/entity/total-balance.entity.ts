import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('total_balance')
export class TotalBalance {
  @PrimaryGeneratedColumn()
  id: number;

   @Column({ type: 'decimal', precision: 10, scale: 2, default: 0, transformer: {
    to: (value: number) => value,  // Stores as is
    from: (value: string) => parseFloat(value)  // Converts from string to number
} } )
  totalCharges: number;
}
