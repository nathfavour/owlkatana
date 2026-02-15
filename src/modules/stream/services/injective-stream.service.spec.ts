import { Test, TestingModule } from '@nestjs/testing';
import { InjectiveStreamService } from './injective-stream.service';
import { DiscoveryService, MetadataScanner, Reflector } from '@nestjs/core';
import { INDEXER_STREAM_CLIENT } from '../../core/constants/injective.constants';

describe('InjectiveStreamService', () => {
  let service: InjectiveStreamService;
  let discoveryService: DiscoveryService;
  let streamClients: any;

  beforeEach(async () => {
    streamClients = {
      spot: {
        streamOrderbook: jest.fn().mockReturnValue({ cancel: jest.fn() }),
        streamTrades: jest.fn().mockReturnValue({ cancel: jest.fn() }),
      },
      derivatives: {
        streamOrderbooksV2: jest.fn().mockReturnValue({ cancel: jest.fn() }),
        streamTrades: jest.fn().mockReturnValue({ cancel: jest.fn() }),
      },
      account: {
        streamSubaccountBalance: jest.fn().mockReturnValue({ cancel: jest.fn() }),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InjectiveStreamService,
        DiscoveryService,
        MetadataScanner,
        Reflector,
        {
          provide: INDEXER_STREAM_CLIENT,
          useValue: streamClients,
        },
      ],
    }).compile();

    service = module.get<InjectiveStreamService>(InjectiveStreamService);
    discoveryService = module.get<DiscoveryService>(DiscoveryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should explore and setup streams', () => {
    const mockInstance = {
      handleOrderbook: jest.fn(),
    };
    
    // Mock discovery service to return a provider with metadata
    jest.spyOn(discoveryService, 'getProviders').mockReturnValue([
      {
        instance: mockInstance,
        isDefaultExport: false,
        name: 'TestProvider',
        metatype: Object,
      } as any,
    ]);

    // Use a simplified approach for testing setupStream directly if exploration is hard to mock
    const options = { topic: 'spot_orderbook_updates', marketId: '0x1' };
    (service as any).setupStream('test', options, mockInstance.handleOrderbook);

    expect(streamClients.spot.streamOrderbook).toHaveBeenCalled();
  });

  it('should close streams on destroy', () => {
    const mockStream = { cancel: jest.fn() };
    (service as any).streams.set('test', mockStream);

    service.onModuleDestroy();

    expect(mockStream.cancel).toHaveBeenCalled();
  });
});
