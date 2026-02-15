import { Test, TestingModule } from '@nestjs/testing';
import { NexusService } from './nexus.service';
import {
  CHAIN_GRPC_CLIENT,
  INDEXER_GRPC_CLIENT,
} from '../core/constants/injective.constants';

describe('NexusService', () => {
  let service: NexusService;
  let chainClients: any;
  let indexerClients: any;

  beforeEach(async () => {
    chainClients = {
      bank: {
        fetchModuleParams: jest.fn(),
        fetchTotalSupply: jest.fn(),
        fetchBalances: jest.fn(),
      },
    };

    indexerClients = {
      spot: {
        fetchMarkets: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NexusService,
        {
          provide: CHAIN_GRPC_CLIENT,
          useValue: chainClients,
        },
        {
          provide: INDEXER_GRPC_CLIENT,
          useValue: indexerClients,
        },
      ],
    }).compile();

    service = module.get<NexusService>(NexusService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should get Injective status', async () => {
    chainClients.bank.fetchModuleParams.mockResolvedValue({ params: {} });
    chainClients.bank.fetchTotalSupply.mockResolvedValue({
      supply: [{ denom: 'inj', amount: '100' }],
    });

    const status = await service.getInjectiveStatus();
    expect(status).toHaveProperty('bankParams');
    expect(status).toHaveProperty('totalSupply');
  });

  it('should get markets', async () => {
    indexerClients.spot.fetchMarkets.mockResolvedValue([
      {
        marketId: '0x1',
        ticker: 'INJ/USDT',
        baseToken: { symbol: 'INJ' },
        quoteToken: { symbol: 'USDT' },
      },
    ]);

    const markets = await service.getMarkets();
    expect(markets).toHaveLength(1);
    expect(markets[0].ticker).toBe('INJ/USDT');
  });

  it('should get balance', async () => {
    const address = 'inj1address';
    chainClients.bank.fetchBalances.mockResolvedValue({ balances: [] });

    await service.getBalance(address);
    expect(chainClients.bank.fetchBalances).toHaveBeenCalledWith(address);
  });
});
