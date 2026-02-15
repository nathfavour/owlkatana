import { Module } from '@nestjs/common';
import { InjectiveContractProvider } from './providers/contract.provider';

@Module({
  providers: [InjectiveContractProvider],
  exports: [InjectiveContractProvider],
})
export class ContractModule {}
