import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvVariablesDTO } from './dto/env-variables.dto';

@Injectable()
export class MyConfigService {
  private DATABASE_URL: string;

  constructor(private configService: ConfigService) {
    const dbUrl = this.configService.get<string>('DATABASE_URL');
    if (!dbUrl) throw new Error('DATABASE_URL is missing');
    this.DATABASE_URL = dbUrl;
  }

  envVariables(): EnvVariablesDTO {
    return {
      DATABASE_URL: this.DATABASE_URL,
    };
  }
}
