// src/transaction/transaction.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';

@Injectable()
export class TransactionService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
  ) {}

  async create(createTransactionDto: CreateTransactionDto): Promise<Transaction> {

    const startTime = Date.now();
    const baseFee = 3.50;
    const percentageFee = createTransactionDto.value * 0.0399;
    const totalFee = baseFee + percentageFee;
    const totalCharged = createTransactionDto.value + totalFee;

    // Criando a nova entidade
    const newTransaction = this.transactionRepository.create({
      ...createTransactionDto,
      fee: totalFee,
      totalCharged: totalCharged,
    });

    // Salvando no banco
    const savedTransaction = await this.transactionRepository.save(newTransaction);

    const endTime = Date.now();
    const durationMs = endTime - startTime;

    savedTransaction.durationMs = durationMs;
    return this.transactionRepository.save(savedTransaction);
  }

  findAll(): Promise<Transaction[]> {
    return this.transactionRepository.find();
  }

  async findOne(id: string): Promise<Transaction> {
    const transaction = await this.transactionRepository.findOneBy({ id });
    if (!transaction) {
      throw new NotFoundException(`Transaction with ID "${id}" not found`);
    }
    return transaction;
  }

  async update(id: string, updateTransactionDto: UpdateTransactionDto): Promise<Transaction> {
    const transaction = await this.transactionRepository.preload({
      id,
      ...updateTransactionDto,
    });
    if (!transaction) {
      throw new NotFoundException(`Transaction with ID "${id}" not found`);
    }
    return this.transactionRepository.save(transaction);
  }

  async remove(id: string): Promise<void> {
    const result = await this.transactionRepository.softDelete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Transaction with ID "${id}" not found`);
    }
  }
}