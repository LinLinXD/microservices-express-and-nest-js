import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { Injectable } from '@nestjs/common';
import { AccountProducer } from './transaction.producer';

@Injectable()
export class TransactionConsumer {
  constructor(private accountProducer: AccountProducer) {}

  @RabbitSubscribe({
    exchange: 'transaction.exchange',
    routingKey: 'account.getId',
    queue: 'transaction.create.queue',
  })
  async create(msg: any) {
    await this.accountProducer.verifyAccount('12kjlsdadyiwqw0823');
    console.log(msg);
  }
}
