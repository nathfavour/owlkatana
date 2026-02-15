import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';

jest.mock('@injectivelabs/networks', () => ({
  getNetworkEndpoints: jest.fn().mockReturnValue({}),
  Network: { Testnet: 'testnet' },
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

import { AppModule } from './../src/app.module';
import {
  CHAIN_GRPC_CLIENT,
  INDEXER_GRPC_CLIENT,
  INDEXER_STREAM_CLIENT,
} from './../src/modules/core/constants/injective.constants';

describe('App (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(CHAIN_GRPC_CLIENT)
      .useValue({
        bank: {
          fetchTotalSupply: jest.fn().mockResolvedValue({ supply: [] }),
        },
        auth: {
          fetchModuleParams: jest.fn().mockResolvedValue({ params: {} }),
        },
      })
      .overrideProvider(INDEXER_GRPC_CLIENT)
      .useValue({
        spot: {
          fetchMarkets: jest.fn().mockResolvedValue([]),
        },
        meta: {
          fetchPing: jest.fn().mockResolvedValue({}),
        },
      })
      .overrideProvider(INDEXER_STREAM_CLIENT)
      .useValue({
        spot: {
          streamOrderbook: jest.fn().mockReturnValue({ cancel: jest.fn() }),
          streamTrades: jest.fn().mockReturnValue({ cancel: jest.fn() }),
        },
        derivatives: {
          streamOrderbooksV2: jest.fn().mockReturnValue({ cancel: jest.fn() }),
          streamTrades: jest.fn().mockReturnValue({ cancel: jest.fn() }),
        },
        account: {
          streamSubaccountBalance: jest
            .fn()
            .mockReturnValue({ cancel: jest.fn() }),
        },
      })
      .compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1');
    await app.init();
  });

  it('/api/v1/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect((res) => {
        expect(res.body.status).toBe('ok');
        expect(res.body.info).toHaveProperty('injective_grpc');
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
