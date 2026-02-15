import { Test, TestingModule } from '@nestjs/testing';
import { InjectiveCoreModule } from './injective-core.module';
import { Network } from '@injectivelabs/networks';
import {
  CHAIN_GRPC_CLIENT,
  INDEXER_GRPC_CLIENT,
  INDEXER_STREAM_CLIENT,
} from './constants/injective.constants';

jest.mock('@injectivelabs/networks', () => ({
  getNetworkEndpoints: jest.fn().mockReturnValue({
    grpc: 'grpc',
    indexer: 'indexer',
    rest: 'rest',
  }),
  Network: {
    Testnet: 'testnet',
  },
}));

jest.mock('@injectivelabs/sdk-ts', () => ({
  ChainGrpcAuctionApi: jest.fn(),
  ChainGrpcAuthApi: jest.fn(),
  ChainGrpcBankApi: jest.fn(),
  ChainGrpcDistributionApi: jest.fn(),
  ChainGrpcExchangeApi: jest.fn(),
  ChainGrpcGovApi: jest.fn(),
  ChainGrpcIbcApi: jest.fn(),
  ChainGrpcInsuranceFundApi: jest.fn(),
  ChainGrpcMintApi: jest.fn(),
  ChainGrpcOracleApi: jest.fn(),
  ChainGrpcPeggyApi: jest.fn(),
  ChainGrpcStakingApi: jest.fn(),
  ChainGrpcWasmApi: jest.fn(),
  IndexerGrpcDerivativesApi: jest.fn(),
  IndexerGrpcExplorerApi: jest.fn(),
  IndexerGrpcInsuranceFundApi: jest.fn(),
  IndexerGrpcMetaApi: jest.fn(),
  IndexerGrpcOracleApi: jest.fn(),
  IndexerGrpcSpotApi: jest.fn(),
  IndexerGrpcTransactionApi: jest.fn(),
  IndexerGrpcAccountApi: jest.fn(),
  IndexerGrpcSpotStream: jest.fn(),
  IndexerGrpcDerivativesStream: jest.fn(),
  IndexerGrpcAccountStream: jest.fn(),
  IndexerGrpcOracleStream: jest.fn(),
  IndexerGrpcExplorerStream: jest.fn(),
  MsgBroadcasterWithPk: jest.fn(),
}));

describe('InjectiveCoreModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [
        InjectiveCoreModule.forRoot({
          network: Network.Testnet,
        }),
      ],
    }).compile();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should provide CHAIN_GRPC_CLIENT', () => {
    const client = module.get(CHAIN_GRPC_CLIENT);
    expect(client).toBeDefined();
    expect(client.bank).toBeDefined();
    expect(client.wasm).toBeDefined();
  });

  it('should provide INDEXER_GRPC_CLIENT', () => {
    const client = module.get(INDEXER_GRPC_CLIENT);
    expect(client).toBeDefined();
    expect(client.spot).toBeDefined();
    expect(client.account).toBeDefined();
  });

  it('should provide INDEXER_STREAM_CLIENT', () => {
    const client = module.get(INDEXER_STREAM_CLIENT);
    expect(client).toBeDefined();
    expect(client.spot).toBeDefined();
  });
});
