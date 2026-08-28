import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import { LoansService } from './loans.service.js';

@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  findAll(@Query('status') status?: string) {
    return this.loansService.findAll(status);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.loansService.findOne(Number(id));
  }

  @Post()
  create(@Body() createLoanDto: CreateLoanDto) {
    return this.loansService.create(createLoanDto);
  }
}