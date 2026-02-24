import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Controller()
export class AppController {
  constructor(
    @Inject('TRANSACTION_SERVICE')
    private readonly transactionClient: ClientProxy,
  ) {}

  @Post('transactions/create')
  async createTransaction(@Body() body: any) {
    const response = await lastValueFrom(
      this.transactionClient.send({ cmd: 'transaction.create' }, body),
    );

    return response;
  }
}
