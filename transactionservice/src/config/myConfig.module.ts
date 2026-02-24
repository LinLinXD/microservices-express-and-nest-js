import { Module } from '@nestjs/common';
import { MyConfigService } from './myConfig.service';

@Module({
  providers: [MyConfigService],
  exports: [MyConfigService],
})
export class MyConfigModule {}
