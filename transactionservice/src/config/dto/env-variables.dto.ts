import { IsNumber, IsString } from 'class-validator';

export class EnvVariablesDTO {
  @IsString()
  DATABASE_URL: string;

  @IsString()
  RABBITMQ_URL: string;

  @IsNumber()
  PORT: number;
}
