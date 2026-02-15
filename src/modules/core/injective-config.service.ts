import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Network } from '@injectivelabs/networks';
import { InjectiveModuleOptions } from './interfaces/injective-options.interface';

@Injectable()
export class InjectiveConfigService {
  constructor(private configService: ConfigService) {}

  createInjectiveOptions(): InjectiveModuleOptions {
    const network = this.configService.get<string>(
      'INJECTIVE_NETWORK',
      'testnet',
    );

    let injectiveNetwork: Network;
    switch (network.toLowerCase()) {
      case 'mainnet':
        injectiveNetwork = Network.Mainnet;
        break;
      case 'testnet':
        injectiveNetwork = Network.Testnet;
        break;
      case 'devnet':
        injectiveNetwork = Network.Devnet;
        break;
      default:
        injectiveNetwork = Network.Testnet;
    }

    return {
      network: injectiveNetwork,
      privateKey: this.configService.get<string>('INJECTIVE_PRIVATE_KEY'),
      ethereumAddress: this.configService.get<string>(
        'INJECTIVE_ETHEREUM_ADDRESS',
      ),
    };
  }
}
