import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Param,
  Post,
} from '@nestjs/common';
import { TransactionService } from './transaction.service';
@Controller()
export class TransactionController {
  constructor(private transactionService: TransactionService) {}

  // @Post('create')
  // @HttpCode(201)
  // async create(@Body() createTransactionDto: CreateTransactionDTO) {
  //   return await this.transactionService.create(createTransactionDto);
  // }

  @Get('')
  async getAll() {
    return await this.transactionService.findAll();
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return await this.transactionService.findById(id);
  }
}
