import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { CreateTransactionDTO } from './dto/create-transaction.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class TransactionController {
  constructor(private transactionService: TransactionService) {}

  // @Post('create')
  // @HttpCode(201)
  // async create(@Body() createTransactionDto: CreateTransactionDTO) {
  //   return await this.transactionService.create(createTransactionDto);
  // }

  @MessagePattern({ cmd: 'transaction.create' })
  create(@Payload() data: any) {
    console.log('mensaje recibido: ', data);
    return {status: 'created'}
  }

  @Get('')
  async getAll() {
    return await this.transactionService.findAll();
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return await this.transactionService.findById(id);
  }
}
