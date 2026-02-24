import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTransactionDTO } from './dto/create-transaction.dto';
import { HttpService } from '@nestjs/axios';
import { AccountDTO, GetAccountResponse, Status } from './dto/account.dto';

@Injectable()
export class TransactionService {
  constructor(
    private readonly prisma: PrismaService,
    private httpService: HttpService,
  ) {}

  async findAll() {
    return await this.prisma.transaction.findMany();
  }

  async findById(id: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      throw new NotFoundException();
    }

    return transaction;
  }

  async create(createTransactionDto: CreateTransactionDTO) {
    const { accountId, description } = createTransactionDto;
    let account: AccountDTO;
    try {
      const { data } = await this.httpService.axiosRef.get<GetAccountResponse>(
        `http://localhost:3001/v1/getAccount/${accountId}`,
      );

      const { account: fetchedAccount } = data;
      account = fetchedAccount;
    } catch {
      throw new NotFoundException('Could not find account');
    }

    if (account.status == Status.NEW || account.status == Status.ACTIVE) {
      return await this.prisma.transaction.create({
        data: {
          description: description,
          accountId: accountId,
          status: 'CREATED',
        },
      });
    }

    return await this.prisma.transaction.create({
      data: {
        description: description,
        accountId: accountId,
        status: 'FAILED',
      },
    });
  }
}
