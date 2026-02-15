import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
  Inject,
} from '@nestjs/common';
import { DiscoveryService, MetadataScanner, Reflector } from '@nestjs/core';
import {
  INJECTIVE_SUBSCRIBE_METADATA,
  InjectiveSubscribeOptions,
} from '../decorators/injective-subscribe.decorator';
import { INDEXER_GRPC_CLIENT } from '../../core/constants/injective.constants';
import {
  IndexerGrpcDerivativesStream,
  IndexerGrpcSpotStream,
  IndexerGrpcAccountStream,
  IndexerGrpcOracleStream,
} from '@injectivelabs/sdk-ts';

@Injectable()
export class InjectiveStreamService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(InjectiveStreamService.name);
  private readonly streams: any[] = [];

  constructor(
    private readonly discoveryService: DiscoveryService,
    private readonly metadataScanner: MetadataScanner,
    private readonly reflector: Reflector,
    @Inject(INDEXER_GRPC_CLIENT) private readonly indexerClients: any,
  ) {}

  onModuleInit() {
    this.explore();
  }

  onModuleDestroy() {
    // Logic to close all streams
  }

  private explore() {
    const providers = this.discoveryService.getProviders();
    providers.forEach((wrapper) => {
      const { instance } = wrapper;
      if (!instance || !Object.getPrototypeOf(instance)) {
        return;
      }

      this.metadataScanner
        .getAllMethodNames(Object.getPrototypeOf(instance))
        .forEach((methodName) => {
          const methodRef = instance[methodName];
          const metadata = this.reflector.get<InjectiveSubscribeOptions>(
            INJECTIVE_SUBSCRIBE_METADATA,
            methodRef,
          );

          if (metadata) {
            this.setupStream(metadata, methodRef.bind(instance));
          }
        });
    });
  }

  private setupStream(options: InjectiveSubscribeOptions, handler: Function) {
    this.logger.log(`Setting up stream for topic: ${options.topic}`);

    // This is a simplified implementation.
    // In a real scenario, we would map topics to specific Injective stream clients.

    // Example for Spot Orderbook Updates
    if (options.topic === 'spot_orderbook_updates') {
      // Logic to initialize IndexerGrpcSpotStream and subscribe
    }

    // We'll implement a more robust mapping later.
  }
}
