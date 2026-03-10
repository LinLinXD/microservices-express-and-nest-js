import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvVariablesDTO } from './dto/env-variables.dto';

@Injectable()
export class MyConfigService {
  private DATABASE_URL: string;
  private PORT: number;
  private RABBITMQ_URL: string;

  constructor(private configService: ConfigService) {
    const dbUrl = this.configService.get<string>('DATABASE_URL');
    if (!dbUrl) throw new Error('DATABASE_URL is missing');

    this.DATABASE_URL = dbUrl;

    const rabbitmq_url = this.configService.get<string>('RABBITMQ_URL');
    if (!rabbitmq_url) throw new Error('RABBITMQ_URL does not exist');

    this.RABBITMQ_URL = rabbitmq_url;

    const rawPort = this.configService.get<string>('PORT');
    if (!rawPort) throw new Error('PORT is missing');

    const port = rawPort ? Number(rawPort) : 3001;
    this.PORT = port;
  }

  envVariables(): EnvVariablesDTO {
    return {
      DATABASE_URL: this.DATABASE_URL,
      PORT: this.PORT,
      RABBITMQ_URL: this.RABBITMQ_URL,
    };
  }
}
