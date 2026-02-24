import { IsDate, IsString, IsUUID } from 'class-validator';

export enum Type {
  ROOT = 'root',
  SUB = 'sub',
}

export enum Status {
  NEW = 'new',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  BLOCKED = 'blocked',
}

export class AccountDTO {
  @IsString()
  @IsUUID()
  id: string;

  @IsString()
  name: string;

  @IsString()
  number: string;

  @IsString()
  type: Type;

  @IsString()
  status: Status;

  @IsDate()
  createdAt: Date;

  @IsDate()
  updatedAt: Date;
}

export interface GetAccountResponse {
  success: boolean;
  account: AccountDTO;
}
