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
import { INDEXER_STREAM_CLIENT } from '../../core/constants/injective.constants';
import type { InjectiveIndexerStreamClient } from '../../core/interfaces/injective-clients.interface';

@Injectable()
export class InjectiveStreamService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(InjectiveStreamService.name);
  private readonly streams: any[] = [];

  constructor(
    private readonly discoveryService: DiscoveryService,
    private readonly metadataScanner: MetadataScanner,
    private readonly reflector: Reflector,
    @Inject(INDEXER_STREAM_CLIENT)
    private readonly streamClients: InjectiveIndexerStreamClient,
  ) {}

  onModuleInit() {
    this.explore();
  }

  onModuleDestroy() {
    this.streams.forEach((stream) => {
      if (stream && typeof stream.unsubscribe === 'function') {
        stream.unsubscribe();
      } else if (stream && typeof stream.cancel === 'function') {
        stream.cancel();
      }
    });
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
          const methodRef = (instance as Record<string, any>)[methodName];
          const metadata = this.reflector.get<InjectiveSubscribeOptions>(
            INJECTIVE_SUBSCRIBE_METADATA,
            methodRef,
          );

          if (metadata) {
            this.setupStream(
              metadata,
              (methodRef as (...args: any[]) => any).bind(instance),
            );
          }
        });
    });
  }

  private setupStream(options: InjectiveSubscribeOptions, handler: Function) {
    this.logger.log(`Setting up stream for topic: ${options.topic}`);

    switch (options.topic) {
      case 'spot_orderbook_updates':
        this.subscribeToSpotOrderbook(options, handler);
        break;
      case 'spot_trades':
        this.subscribeToSpotTrades(options, handler);
        break;
      case 'derivative_orderbook_updates':
        this.subscribeToDerivativeOrderbook(options, handler);
        break;
      default:
        this.logger.warn(`Unsupported stream topic: ${options.topic}`);
    }
  }

  private subscribeToSpotOrderbook(
    options: InjectiveSubscribeOptions,
    handler: Function,
  ) {
    const stream = this.streamClients.spot.streamOrderbook({
      marketIds: options.marketIds || (options.marketId ? [options.marketId] : []),
      callback: (data: any) => handler(data),
      onEndCallback: (err: any) => this.logger.error('Spot Orderbook Stream ended', err),
    });

    this.streams.push(stream);
  }

  private subscribeToSpotTrades(
    options: InjectiveSubscribeOptions,
    handler: Function,
  ) {
    const stream = this.streamClients.spot.streamTrades({
      marketIds: options.marketIds || (options.marketId ? [options.marketId] : []),
      callback: (data: any) => handler(data),
      onEndCallback: (err: any) => this.logger.error('Spot Trades Stream ended', err),
    });

    this.streams.push(stream);
  }

  private subscribeToDerivativeOrderbook(
    options: InjectiveSubscribeOptions,
    handler: Function,
  ) {
    const stream = this.streamClients.derivatives.streamOrderbooksV2({
      marketIds: options.marketIds || (options.marketId ? [options.marketId] : []),
      callback: (data: any) => handler(data),
      onEndCallback: (err: any) => this.logger.error('Derivative Orderbook Stream ended', err),
    });

    this.streams.push(stream);
  }
}
