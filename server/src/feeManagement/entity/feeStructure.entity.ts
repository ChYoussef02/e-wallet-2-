import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("fee_structure")
export class FeeStructure {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  type: 'percentage' | 'fixed';

  @Column('float' , {nullable : true} )
  value: number;

  @Column({ default: true })
  active: boolean;

  @Column()
  appliesTo: string; // 'transfers', 'withdrawals',

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
