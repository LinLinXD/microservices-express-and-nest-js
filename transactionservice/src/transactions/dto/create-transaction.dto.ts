import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateTransactionDTO {
  @IsString()
  @IsUUID()
  accountId: string;

  @IsString()
  @IsOptional()
  description: string;
}
