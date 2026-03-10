import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AccountProducer {
  constructor(private readonly amqp: AmqpConnection) {}

  async verifyAccount(accountId: string) {
    const data = {
      accountId,
    };
    await this.amqp.publish('account.exchange', 'account.getId', data);
  }
}
