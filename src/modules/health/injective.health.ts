import { Injectable, Inject } from '@nestjs/common';
import {
  HealthIndicator,
  HealthIndicatorResult,
  HealthCheckError,
} from '@nestjs/terminus';
import { CHAIN_GRPC_CLIENT } from '../core/constants/injective.constants';
import * as InjectiveClients from '../core/interfaces/injective-clients.interface';

@Injectable()
export class InjectiveHealthIndicator extends HealthIndicator {
  constructor(
    @Inject(CHAIN_GRPC_CLIENT)
    private readonly chainClients: InjectiveClients.InjectiveChainGrpcClient,
  ) {
    super();
  }

  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    try {
      const start = Date.now();
      // Try to fetch the latest block to check connectivity and latency
      await this.chainClients.bank.fetchTotalSupply();
      const latency = Date.now() - start;

      return this.getStatus(key, true, { latency: `${latency}ms` });
    } catch (error) {
      throw new HealthCheckError(
        'Injective gRPC connection failed',
        this.getStatus(key, false, { message: error.message }),
      );
    }
  }
}
