import { DynamicModule, Global, Module, Provider } from '@nestjs/common';
import { getNetworkEndpoints } from '@injectivelabs/networks';
import {
  ChainGrpcAuctionApi,
  ChainGrpcAuthApi,
  ChainGrpcBankApi,
  ChainGrpcDistributionApi,
  ChainGrpcExchangeApi,
  ChainGrpcGovApi,
  ChainGrpcIbcApi,
  ChainGrpcInsuranceFundApi,
  ChainGrpcMintApi,
  ChainGrpcOracleApi,
  ChainGrpcPeggyApi,
  ChainGrpcStakingApi,
  ChainGrpcWasmApi,
  IndexerGrpcDerivativesApi,
  IndexerGrpcExplorerApi,
  IndexerGrpcInsuranceFundApi as IndexerInsuranceFundApi,
  IndexerGrpcMetaApi,
  IndexerGrpcOracleApi as IndexerOracleApi,
  IndexerGrpcSpotApi,
  IndexerGrpcTransactionApi,
  IndexerGrpcAccountApi,
  IndexerGrpcSpotStream,
  IndexerGrpcDerivativesStream,
  IndexerGrpcAccountStream,
  IndexerGrpcOracleStream,
  IndexerGrpcExplorerStream,
  MsgBroadcasterWithPk,
} from '@injectivelabs/sdk-ts';
import {
  INJECTIVE_MODULE_OPTIONS,
  CHAIN_GRPC_CLIENT,
  INDEXER_GRPC_CLIENT,
  INDEXER_STREAM_CLIENT,
  MSG_BROADCASTER,
} from './constants/injective.constants';
import {
  InjectiveModuleOptions,
  InjectiveModuleAsyncOptions,
} from './interfaces/injective-options.interface';
import {
  InjectiveChainGrpcClient,
  InjectiveIndexerGrpcClient,
  InjectiveIndexerStreamClient,
} from './interfaces/injective-clients.interface';

@Global()
@Module({})
export class InjectiveCoreModule {
  static forRoot(options: InjectiveModuleOptions): DynamicModule {
    const optionsProvider: Provider = {
      provide: INJECTIVE_MODULE_OPTIONS,
      useValue: options,
    };

    const coreProviders = this.createCoreProviders(options);

    return {
      module: InjectiveCoreModule,
      providers: [optionsProvider, ...coreProviders],
      exports: [optionsProvider, ...coreProviders],
    };
  }

  static forRootAsync(options: InjectiveModuleAsyncOptions): DynamicModule {
    const optionsProvider: Provider = {
      provide: INJECTIVE_MODULE_OPTIONS,
      useFactory: options.useFactory,
      inject: options.inject || [],
    };

    const coreProviders = this.createAsyncCoreProviders();

    return {
      module: InjectiveCoreModule,
      imports: options.imports || [],
      providers: [optionsProvider, ...coreProviders],
      exports: [optionsProvider, ...coreProviders],
    };
  }

  private static createCoreProviders(
    options: InjectiveModuleOptions,
  ): Provider[] {
    const endpoints = options.endpoints || getNetworkEndpoints(options.network);

    return [
      {
        provide: CHAIN_GRPC_CLIENT,
        useValue: {
          auction: new ChainGrpcAuctionApi(endpoints.grpc),
          auth: new ChainGrpcAuthApi(endpoints.grpc),
          bank: new ChainGrpcBankApi(endpoints.grpc),
          distribution: new ChainGrpcDistributionApi(endpoints.grpc),
          exchange: new ChainGrpcExchangeApi(endpoints.grpc),
          gov: new ChainGrpcGovApi(endpoints.grpc),
          ibc: new ChainGrpcIbcApi(endpoints.grpc),
          insuranceFund: new ChainGrpcInsuranceFundApi(endpoints.grpc),
          mint: new ChainGrpcMintApi(endpoints.grpc),
          oracle: new ChainGrpcOracleApi(endpoints.grpc),
          peggy: new ChainGrpcPeggyApi(endpoints.grpc),
          staking: new ChainGrpcStakingApi(endpoints.grpc),
          wasm: new ChainGrpcWasmApi(endpoints.grpc),
        } as InjectiveChainGrpcClient,
      },
      {
        provide: INDEXER_GRPC_CLIENT,
        useValue: {
          account: new IndexerGrpcAccountApi(endpoints.indexer),
          derivatives: new IndexerGrpcDerivativesApi(endpoints.indexer),
          explorer: new IndexerGrpcExplorerApi(endpoints.indexer),
          insuranceFund: new IndexerInsuranceFundApi(endpoints.indexer),
          meta: new IndexerGrpcMetaApi(endpoints.indexer),
          oracle: new IndexerOracleApi(endpoints.indexer),
          spot: new IndexerGrpcSpotApi(endpoints.indexer),
          transaction: new IndexerGrpcTransactionApi(endpoints.indexer),
        } as InjectiveIndexerGrpcClient,
      },
      {
        provide: INDEXER_STREAM_CLIENT,
        useValue: {
          spot: new IndexerGrpcSpotStream(endpoints.indexer),
          derivatives: new IndexerGrpcDerivativesStream(endpoints.indexer),
          account: new IndexerGrpcAccountStream(endpoints.indexer),
          oracle: new IndexerGrpcOracleStream(endpoints.indexer),
          explorer: new IndexerGrpcExplorerStream(endpoints.indexer),
        } as InjectiveIndexerStreamClient,
      },
      {
        provide: MSG_BROADCASTER,
        useFactory: (opts: InjectiveModuleOptions) => {
          if (!opts.privateKey) return null;
          return new MsgBroadcasterWithPk({
            network: opts.network,
            privateKey: opts.privateKey,
            endpoints: endpoints,
          });
        },
        inject: [INJECTIVE_MODULE_OPTIONS],
      },
    ];
  }

  private static createAsyncCoreProviders(): Provider[] {
    return [
      {
        provide: CHAIN_GRPC_CLIENT,
        useFactory: (
          options: InjectiveModuleOptions,
        ): InjectiveChainGrpcClient => {
          const endpoints =
            options.endpoints || getNetworkEndpoints(options.network);
          return {
            auction: new ChainGrpcAuctionApi(endpoints.grpc),
            auth: new ChainGrpcAuthApi(endpoints.grpc),
            bank: new ChainGrpcBankApi(endpoints.grpc),
            distribution: new ChainGrpcDistributionApi(endpoints.grpc),
            exchange: new ChainGrpcExchangeApi(endpoints.grpc),
            gov: new ChainGrpcGovApi(endpoints.grpc),
            ibc: new ChainGrpcIbcApi(endpoints.grpc),
            insuranceFund: new ChainGrpcInsuranceFundApi(endpoints.grpc),
            mint: new ChainGrpcMintApi(endpoints.grpc),
            oracle: new ChainGrpcOracleApi(endpoints.grpc),
            peggy: new ChainGrpcPeggyApi(endpoints.grpc),
            staking: new ChainGrpcStakingApi(endpoints.grpc),
            wasm: new ChainGrpcWasmApi(endpoints.grpc),
          };
        },
        inject: [INJECTIVE_MODULE_OPTIONS],
      },
      {
        provide: INDEXER_GRPC_CLIENT,
        useFactory: (
          options: InjectiveModuleOptions,
        ): InjectiveIndexerGrpcClient => {
          const endpoints =
            options.endpoints || getNetworkEndpoints(options.network);
          return {
            account: new IndexerGrpcAccountApi(endpoints.indexer),
            derivatives: new IndexerGrpcDerivativesApi(endpoints.indexer),
            explorer: new IndexerGrpcExplorerApi(endpoints.indexer),
            insuranceFund: new IndexerInsuranceFundApi(endpoints.indexer),
            meta: new IndexerGrpcMetaApi(endpoints.indexer),
            oracle: new IndexerOracleApi(endpoints.indexer),
            spot: new IndexerGrpcSpotApi(endpoints.indexer),
            transaction: new IndexerGrpcTransactionApi(endpoints.indexer),
          };
        },
        inject: [INJECTIVE_MODULE_OPTIONS],
      },
      {
        provide: INDEXER_STREAM_CLIENT,
        useFactory: (
          options: InjectiveModuleOptions,
        ): InjectiveIndexerStreamClient => {
          const endpoints =
            options.endpoints || getNetworkEndpoints(options.network);
          return {
            spot: new IndexerGrpcSpotStream(endpoints.indexer),
            derivatives: new IndexerGrpcDerivativesStream(endpoints.indexer),
            account: new IndexerGrpcAccountStream(endpoints.indexer),
            oracle: new IndexerGrpcOracleStream(endpoints.indexer),
            explorer: new IndexerGrpcExplorerStream(endpoints.indexer),
          };
        },
        inject: [INJECTIVE_MODULE_OPTIONS],
      },
      {
        provide: MSG_BROADCASTER,
        useFactory: (options: InjectiveModuleOptions) => {
          if (!options.privateKey) return null;
          const endpoints =
            options.endpoints || getNetworkEndpoints(options.network);
          return new MsgBroadcasterWithPk({
            network: options.network,
            privateKey: options.privateKey,
            endpoints: endpoints,
          });
        },
        inject: [INJECTIVE_MODULE_OPTIONS],
      },
    ];
  }
}
