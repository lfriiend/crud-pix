import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { CacheInterceptor, CacheTTL } from '@nestjs/cache-manager'; 
import { TransactionService } from './transaction.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';

// Define o interceptor de formatação para TODAS as rotas neste controller
@UseInterceptors(ClassSerializerInterceptor)
@Controller('transactions')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post()
  create(@Body() createTransactionDto: CreateTransactionDto) {

    return this.transactionService.create(createTransactionDto);
  }

  @UseInterceptors(CacheInterceptor) // Usa o Redis
  @CacheTTL(120)
  @Get()
  findAll() {
    return this.transactionService.findAll();
  }

  @UseInterceptors(CacheInterceptor)
  @CacheTTL(120)
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.transactionService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateTransactionDto: UpdateTransactionDto,
  ) {
    return this.transactionService.update(id, updateTransactionDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // Retorna 204 
  remove(@Param('id', ParseUUIDPipe) id: string) {
    // soft delete
    return this.transactionService.remove(id);
  }
}