import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { TransactionProducer } from 'src/producer/transaction.producer';

@Controller('transactions')
export class TransactionController {
  constructor(private transactionProducer: TransactionProducer) {}

  @Post('create')
  @HttpCode(201)
  async create(@Body() body) {
    const payload = body;
    await this.transactionProducer.publishGenMessage(payload);

    return 'mensaje enviado exitosamente';
  }
}
