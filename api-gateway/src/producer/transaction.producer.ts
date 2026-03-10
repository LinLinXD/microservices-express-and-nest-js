import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TransactionProducer {
  constructor(private readonly amqp: AmqpConnection) {}

  async publishGenMessage(payload: any) {
    await this.amqp.publish('transaction.exchange', 'account.getId', payload);
  }
}
