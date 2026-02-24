import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { ConfigModule } from '@nestjs/config';
import { MyConfigModule } from 'src/config/myConfig.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MyConfigModule,
  ],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
