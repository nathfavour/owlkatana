import { Injectable, Inject } from '@nestjs/common';
import { CHAIN_GRPC_CLIENT } from '../../core/constants/injective.constants';
import * as InjectiveClients from '../../core/interfaces/injective-clients.interface';

@Injectable()
export class InjectiveContractProvider {
  constructor(
    @Inject(CHAIN_GRPC_CLIENT)
    private readonly chainClients: InjectiveClients.InjectiveChainGrpcClient,
  ) {}

  async getContractState(address: string, query?: any): Promise<any> {
    const queryData = query
      ? Buffer.from(JSON.stringify(query)).toString('base64')
      : '';
    return await this.chainClients.wasm.fetchSmartContractState(
      address,
      queryData,
    );
  }

  // Helper to decode contract state
  decodeState(state: any) {
    if (state && state.data) {
      return JSON.parse(Buffer.from(state.data as string, 'base64').toString());
    }
    return state;
  }
}
