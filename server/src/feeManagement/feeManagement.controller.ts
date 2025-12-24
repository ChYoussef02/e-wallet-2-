import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { FeeManagementService } from './feeManagement.service';
import { FeeStructure } from './entity/feeStructure.entity';
//import { RolesGuard } from 'src/auth/guard/roles.guard';
import { JwtGuard } from 'src/auth/guard';
import { Roles } from 'src/auth/decorator/roles.decorator';
import { Role } from 'src/auth/enums/roles.enum';
import { Public } from 'src/auth/decorator/public.decorator';

@Controller('fee-management')
export class FeeManagementController {
  constructor(private readonly feeManagementService: FeeManagementService) {}

@Public()
  @Get("all-fees")
  findAll(): Promise<FeeStructure[]> {
   const result =  this.feeManagementService.findAll();
   console.log(result )
   return result

  }


  @Public()

  @Get('getone/:id')
  findOne(@Param('id') id: number): Promise<FeeStructure> {
    return this.feeManagementService.findOne(id);
  }
  @Public()

  @Put('/:id')
  update(
    @Param('id') id: number,
    @Body() updateFeeDto: Partial<FeeStructure>,
  ): Promise<FeeStructure> {
    return this.feeManagementService.update(id, updateFeeDto);
  }


  @Public()

  @Put('status/:id')
  toggleStatus(@Param('id') id: number, @Body('currentStatus') currentStatus: boolean): Promise<FeeStructure> {
    return this.feeManagementService.toggleStatus(id, currentStatus);
  }
}
