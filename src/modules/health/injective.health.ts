import { Injectable, Inject } from '@nestjs/common';
import {
  HealthIndicator,
  HealthIndicatorResult,
  HealthCheckError,
} from '@nestjs/terminus';
import {
  CHAIN_GRPC_CLIENT,
  INDEXER_GRPC_CLIENT,
} from '../core/constants/injective.constants';
import * as InjectiveClients from '../core/interfaces/injective-clients.interface';

@Injectable()
export class InjectiveHealthIndicator extends HealthIndicator {
  constructor(
    @Inject(CHAIN_GRPC_CLIENT)
    private readonly chainClients: InjectiveClients.InjectiveChainGrpcClient,
    @Inject(INDEXER_GRPC_CLIENT)
    private readonly indexerClients: InjectiveClients.InjectiveIndexerGrpcClient,
  ) {
    super();
  }

  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    const details: any = {};
    let isHealthy = true;

    try {
      const chainStart = Date.now();
      await this.chainClients.bank.fetchTotalSupply();
      details.chain = {
        status: 'up',
        latency: `${Date.now() - chainStart}ms`,
      };
    } catch (error) {
      isHealthy = false;
      details.chain = {
        status: 'down',
        error: error.message,
      };
    }

    try {
      const indexerStart = Date.now();
      await this.indexerClients.meta.fetchPing();
      details.indexer = {
        status: 'up',
        latency: `${Date.now() - indexerStart}ms`,
      };
    } catch (error) {
      isHealthy = false;
      details.indexer = {
        status: 'down',
        error: error.message,
      };
    }

    const result = this.getStatus(key, isHealthy, details);

    if (isHealthy) {
      return result;
    }

    throw new HealthCheckError('Injective health check failed', result);
  }
}
