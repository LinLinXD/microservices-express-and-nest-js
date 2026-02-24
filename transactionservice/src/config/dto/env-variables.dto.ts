import { IsString } from 'class-validator';

export class EnvVariablesDTO {
  @IsString()
  DATABASE_URL: string;
}
