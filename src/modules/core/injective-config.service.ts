import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Network } from '@injectivelabs/networks';
import { Transport, ClientOptions } from '@nestjs/microservices';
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

  getMicroserviceOptions(): ClientOptions {
    const transportStr = this.configService.get<string>(
      'NEXUS_TRANSPORT',
      'TCP',
    );

    let transport: Transport;
    let options: any = {};

    switch (transportStr.toUpperCase()) {
      case 'NATS':
        transport = Transport.NATS;
        options = {
          servers: [this.configService.get<string>('NATS_URL', 'nats://localhost:4222')],
        };
        break;
      case 'REDIS':
        transport = Transport.REDIS;
        options = {
          host: this.configService.get<string>('REDIS_HOST', 'localhost'),
          port: this.configService.get<number>('REDIS_PORT', 6379),
        };
        break;
      case 'TCP':
      default:
        transport = Transport.TCP;
        options = {
          host: this.configService.get<string>('NEXUS_TCP_HOST', 'localhost'),
          port: this.configService.get<number>('NEXUS_TCP_PORT', 8888),
        };
    }

    return { transport, options };
  }
}
