import { Test, TestingModule } from '@nestjs/testing';
import { InjectiveCoreModule } from './injective-core.module';
import { Network } from '@injectivelabs/networks';
import {
  CHAIN_GRPC_CLIENT,
  INDEXER_GRPC_CLIENT,
  INDEXER_STREAM_CLIENT,
} from './constants/injective.constants';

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
