import { IsNumber, IsString } from 'class-validator';

export class EnvVariablesDTO {
  @IsString()
  RABBITMQ_URL: string;

  @IsNumber()
  PORT: number;
}
