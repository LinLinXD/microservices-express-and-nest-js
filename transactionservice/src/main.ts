import { NestFactory } from '@nestjs/core';
import { TransactionModule } from './transactions/transaction.module';
import { MyConfigService } from './config/myConfig.service';

async function bootstrap() {
  const app = await NestFactory.create(TransactionModule);

  const configService = app.get(MyConfigService);
  const port = configService.envVariables().PORT;

  await app.listen(port);
}

bootstrap();
