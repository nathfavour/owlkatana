import { InjectiveContractProvider } from '../providers/contract.provider';
import { BaseContract } from './contract-base.interface';

export class CosmWasmContract extends BaseContract {
  constructor(
    address: string,
    protected readonly provider: InjectiveContractProvider,
  ) {
    super(address, provider);
  }

  getAddress(): string {
    return this.address;
  }

  protected async query<T = any>(query: any): Promise<T> {
    return this.provider.query<T>(this.address, query);
  }
}
