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
  private readonly streams = new Map<string, any>();
  private readonly retryAttempts = new Map<string, number>();
  private readonly INITIAL_RECONNECT_INTERVAL = 1000;
  private readonly MAX_RECONNECT_INTERVAL = 30000;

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
      this.closeStream(stream);
    });
    this.streams.clear();
    this.retryAttempts.clear();
  }

  private closeStream(stream: any) {
    if (stream && typeof stream.unsubscribe === 'function') {
      stream.unsubscribe();
    } else if (stream && typeof stream.cancel === 'function') {
      stream.cancel();
    }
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
            const streamKey = `${instance.constructor.name}.${methodName}`;
            this.setupStream(
              streamKey,
              metadata,
              (methodRef as (...args: any[]) => any).bind(instance),
            );
          }
        });
    });
  }

  private setupStream(
    key: string,
    options: InjectiveSubscribeOptions,
    handler: Function,
  ) {
    this.logger.log(`Setting up stream [${key}] for topic: ${options.topic}`);

    const onEndCallback = (err: any) => {
      const attempts = this.retryAttempts.get(key) || 0;
      const nextDelay = Math.min(
        this.INITIAL_RECONNECT_INTERVAL * Math.pow(2, attempts),
        this.MAX_RECONNECT_INTERVAL,
      );

      this.logger.warn(
        `Stream [${key}] ended. Reconnecting in ${nextDelay}ms... (Attempt ${attempts + 1})`,
        err,
      );

      this.retryAttempts.set(key, attempts + 1);
      setTimeout(() => this.setupStream(key, options, handler), nextDelay);
    };

    let stream: any;
    try {
      switch (options.topic) {
        case 'spot_orderbook_updates':
          stream = this.subscribeToSpotOrderbook(
            options,
            handler,
            onEndCallback,
          );
          break;
        case 'spot_trades':
          stream = this.subscribeToSpotTrades(options, handler, onEndCallback);
          break;
        case 'derivative_orderbook_updates':
          stream = this.subscribeToDerivativeOrderbook(
            options,
            handler,
            onEndCallback,
          );
          break;
        case 'derivative_trades':
          stream = this.subscribeToDerivativeTrades(
            options,
            handler,
            onEndCallback,
          );
          break;
        case 'account_portfolio':
          stream = this.subscribeToAccountPortfolio(
            options,
            handler,
            onEndCallback,
          );
          break;
        default:
          this.logger.warn(`Unsupported stream topic: ${options.topic}`);
          return;
      }

      if (stream) {
        this.retryAttempts.set(key, 0); // Reset attempts on success
        const oldStream = this.streams.get(key);
        if (oldStream) this.closeStream(oldStream);
        this.streams.set(key, stream);
      }
    } catch (error) {
      this.logger.error(`Failed to initialize stream [${key}]:`, error);
      onEndCallback(error);
    }
  }

  private subscribeToSpotOrderbook(
    options: InjectiveSubscribeOptions,
    handler: Function,
    onEndCallback: (err: any) => void,
  ) {
    return this.streamClients.spot.streamOrderbook({
      marketIds:
        options.marketIds || (options.marketId ? [options.marketId] : []),
      callback: (data: any) => handler(data),
      onEndCallback,
    });
  }

  private subscribeToSpotTrades(
    options: InjectiveSubscribeOptions,
    handler: Function,
    onEndCallback: (err: any) => void,
  ) {
    return this.streamClients.spot.streamTrades({
      marketIds:
        options.marketIds || (options.marketId ? [options.marketId] : []),
      callback: (data: any) => handler(data),
      onEndCallback,
    });
  }

  private subscribeToDerivativeOrderbook(
    options: InjectiveSubscribeOptions,
    handler: Function,
    onEndCallback: (err: any) => void,
  ) {
    return this.streamClients.derivatives.streamOrderbooksV2({
      marketIds:
        options.marketIds || (options.marketId ? [options.marketId] : []),
      callback: (data: any) => handler(data),
      onEndCallback,
    });
  }

  private subscribeToDerivativeTrades(
    options: InjectiveSubscribeOptions,
    handler: Function,
    onEndCallback: (err: any) => void,
  ) {
    return this.streamClients.derivatives.streamTrades({
      marketIds:
        options.marketIds || (options.marketId ? [options.marketId] : []),
      callback: (data: any) => handler(data),
      onEndCallback,
    });
  }

  private subscribeToAccountPortfolio(
    options: InjectiveSubscribeOptions,
    handler: Function,
    onEndCallback: (err: any) => void,
  ) {
    if (!options.subaccountId) {
      this.logger.error('subaccountId is required for account_portfolio topic');
      return null;
    }
    return this.streamClients.account.streamSubaccountBalance({
      subaccountId: options.subaccountId,
      callback: (data: any) => handler(data),
      onEndCallback,
    });
  }
}
