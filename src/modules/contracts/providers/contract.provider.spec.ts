import { Test, TestingModule } from '@nestjs/testing';
import { InjectiveContractProvider } from './contract.provider';
import { CHAIN_GRPC_CLIENT } from '../../core/constants/injective.constants';
import { Cw20Contract } from '../impl/cw20.contract';

describe('InjectiveContractProvider', () => {
  let provider: InjectiveContractProvider;
  let chainClients: any;

  beforeEach(async () => {
    chainClients = {
      wasm: {
        fetchSmartContractState: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InjectiveContractProvider,
        {
          provide: CHAIN_GRPC_CLIENT,
          useValue: chainClients,
        },
      ],
    }).compile();

    provider = module.get<InjectiveContractProvider>(InjectiveContractProvider);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });

  it('should return a contract instance', () => {
    const address = 'inj1contractaddress';
    const contract = provider.getContract(Cw20Contract, address);
    expect(contract).toBeInstanceOf(Cw20Contract);
    expect(contract.getAddress()).toBe(address);
  });

  it('should query contract state and decode it', async () => {
    const address = 'inj1contractaddress';
    const query = { balance: { address: 'user' } };
    const mockResponse = {
      data: Buffer.from(JSON.stringify({ balance: '100' })).toString('base64'),
    };

    chainClients.wasm.fetchSmartContractState.mockResolvedValue(mockResponse);

    const result = await provider.query(address, query);

    expect(result).toEqual({ balance: '100' });
    expect(chainClients.wasm.fetchSmartContractState).toHaveBeenCalledWith(
      address,
      Buffer.from(JSON.stringify(query)).toString('base64'),
    );
  });

  it('should return raw state if data is missing', async () => {
    const address = 'inj1contractaddress';
    const mockResponse = { someOtherField: 'value' };

    chainClients.wasm.fetchSmartContractState.mockResolvedValue(mockResponse);

    const result = await provider.decodeState(mockResponse);
    expect(result).toEqual(mockResponse);
  });
});
