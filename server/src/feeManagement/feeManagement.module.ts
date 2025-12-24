import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeeStructure } from './entity/feeStructure.entity';
import {FeeManagementController} from './feeManagement.controller';
import { FeeManagementService } from './feeManagement.service';

@Module({
  imports: [TypeOrmModule.forFeature([FeeStructure])],
  providers: [FeeManagementService],
  controllers: [FeeManagementController],
})
export class FeeStructureModule {}
