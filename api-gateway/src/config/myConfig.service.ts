import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvVariablesDTO } from './dto/env-variables.dto';

@Injectable()
export class MyConfigService {
  private PORT: number;
  private RABBITMQ_URL: string;

  constructor(private configService: ConfigService) {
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
      PORT: this.PORT,
      RABBITMQ_URL: this.RABBITMQ_URL,
    };
  }
}
