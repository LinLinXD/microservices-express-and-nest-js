import { Module } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { TransactionController } from './transaction.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { MyConfigService } from 'src/config/myConfig.service';
import { MyConfigModule } from 'src/config/myConfig.module';
import { TransactionConsumer } from './transaction.consumer';
import { AccountProducer } from './transaction.producer';
@Module({
  imports: [
    RabbitMQModule.forRootAsync({
      useFactory: (myConfigService: MyConfigService) => {
        return {
          uri: myConfigService.envVariables().RABBITMQ_URL,
          exchanges: [
            {
              name: 'transaction.exchange',
              type: 'topic',
            },
          ],
          connectionInitOptions: { wait: false },
        };
      },
      inject: [MyConfigService],
      imports: [MyConfigModule],
    }),
    PrismaModule,
  ],
  controllers: [TransactionController],
  providers: [TransactionService, TransactionConsumer, AccountProducer],
})
export class TransactionModule {}
