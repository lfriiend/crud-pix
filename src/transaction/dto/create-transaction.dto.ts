import { IsNotEmpty, IsNumber, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateTransactionDto {
  @IsNumber()
  @IsPositive()
  value: number;

  @IsString()
  @IsNotEmpty()
  senderName: string;

  @IsString()
  @MinLength(11) // Ex: CPF
  senderDocument: string;

  @IsString()
  @IsNotEmpty()
  senderAccountNumber: string;

  @IsString()
  @IsNotEmpty()
  receiverName: string;
}