import { Injectable } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { MyConfigService } from 'src/config/myConfig.service';
import { PrismaClient } from 'src/generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor(configService: MyConfigService) {
    const url = configService.envVariables().DATABASE_URL;

    const adapter = new PrismaPg({
      connectionString: url,
    });
    super({ adapter });
  }
}
