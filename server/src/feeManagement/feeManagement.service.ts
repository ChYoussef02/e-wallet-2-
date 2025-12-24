import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FeeStructure } from './entity/feeStructure.entity';

@Injectable()
export class FeeManagementService {
  constructor(
    @InjectRepository(FeeStructure)
    private feeRepository: Repository<FeeStructure>,
  ) {}



  // Find a fee structure by ID
  async findOne(id: number): Promise<FeeStructure> {
    return this.feeRepository.findOne({
        where: { id },
      });
  }

  // Update a fee structure by ID
  async update(id: number, updateFeeDto: Partial<FeeStructure>): Promise<FeeStructure> {
    await this.feeRepository.update(id, updateFeeDto);
    return this.findOne(id);
  }

  // Delete a fee structure by ID
  async remove(id: number): Promise<void> {
    await this.feeRepository.delete(id);
  }

  // Find all fee structures
  async findAll(): Promise<FeeStructure[]> {
    return this.feeRepository.find();
  }

  // Toggle fee structure status
  async toggleStatus(id: number, currentStatus: boolean): Promise<FeeStructure> {
    return this.update(id, { active: !currentStatus });
  }


}
