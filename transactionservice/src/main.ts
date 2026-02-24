import { NestFactory } from '@nestjs/core';
import { TransactionModule } from './transactions/transaction.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    TransactionModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://liang:LCAT2006@localhost:5672'],
        queue: 'transaction_queue',
        queueOptions: {
          durable: true,
        },
      },
    },
  );

  await app.listen();
}
bootstrap();
