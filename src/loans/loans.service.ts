import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import type { Loan } from './loan.interface.js';

@Injectable()
export class LoansService {
  private loans: Loan[] = [
    { id: 1, student: 'Camila Torres', equipment: 'Tablet Samsung', status: 'borrowed' },
    { id: 2, student: 'Andrés Gómez', equipment: 'Proyector Epson', status: 'returned' },
  ];

  findAll(status?: string): Loan[] {
    if (!status) {
      return this.loans;
    }

    return this.loans.filter((loan) => loan.status === status);
  }

  findOne(id: number): Loan {
    const loan = this.loans.find((currentLoan) => currentLoan.id === id);

    if (!loan) {
      throw new NotFoundException(`Loan with id ${id} was not found`);
    }

    return loan;
  }

  create(createLoanDto: CreateLoanDto): Loan {
    const newLoan: Loan = {
      id: this.loans.length + 1,
      student: createLoanDto.student,
      equipment: createLoanDto.equipment,
      status: 'borrowed',
    };

    this.loans.push(newLoan);
    return newLoan;
  }
}
