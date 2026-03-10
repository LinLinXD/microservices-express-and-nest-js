import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { ConfigModule } from '@nestjs/config';
import { MyConfigService } from './config/myConfig.service';
import { MyConfigModule } from './config/myConfig.module';
import { TransactionProducer } from './producer/transaction.producer';
import { TransactionController } from './controllers/transaction.controller';

@Module({
  imports: [
    RabbitMQModule.forRootAsync({
      useFactory: (myConfigModule: MyConfigService) => {
        const rabbitmq_url = myConfigModule.envVariables().RABBITMQ_URL;

        return {
          uri: rabbitmq_url,
        };
      },
      imports: [MyConfigModule],
      inject: [MyConfigService],
    }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [TransactionController],
  providers: [AppService, TransactionProducer],
})
export class AppModule {}
