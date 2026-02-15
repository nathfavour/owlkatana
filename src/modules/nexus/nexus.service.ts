import { Injectable, Inject } from '@nestjs/common';
import {
  CHAIN_GRPC_CLIENT,
  INDEXER_GRPC_CLIENT,
} from '../core/constants/injective.constants';
import * as InjectiveClients from '../core/interfaces/injective-clients.interface';

@Injectable()
export class NexusService {
  constructor(
    @Inject(CHAIN_GRPC_CLIENT)
    private readonly chainClients: InjectiveClients.InjectiveChainGrpcClient,
    @Inject(INDEXER_GRPC_CLIENT)
    private readonly indexerClients: InjectiveClients.InjectiveIndexerGrpcClient,
  ) {}

  async getInjectiveStatus() {
    try {
      // Get some basic info from the chain
      const moduleParams = await this.chainClients.bank.fetchModuleParams();
      const totalSupply = await this.chainClients.bank.fetchTotalSupply();

      return {
        bankParams: moduleParams,
        totalSupply: totalSupply.supply.slice(0, 5), // Just show first 5 for brevity
      };
    } catch (error) {
      return {
        error: error.message,
      };
    }
  }

  async getMarkets() {
    const spotMarkets = await this.indexerClients.spot.fetchMarkets();
    return spotMarkets.map((m) => ({
      marketId: m.marketId,
      ticker: m.ticker,
      baseToken: m.baseToken?.symbol,
      quoteToken: m.quoteToken?.symbol,
    }));
  }

  async getBalance(address: string) {
    return await this.chainClients.bank.fetchBalances(address);
  }
}
