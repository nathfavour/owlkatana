import { Injectable, Logger, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { InjectiveSubscribe } from '../stream/decorators/injective-subscribe.decorator';

@Injectable()
export class NexusStreamProcessor {
  private readonly logger = new Logger(NexusStreamProcessor.name);

  constructor(
    @Inject('NEXUS_SERVICE') private readonly client: ClientProxy,
  ) {}

  @InjectiveSubscribe({
    topic: 'spot_orderbook_updates',
    // Example Market ID: INJ/USDT on Mainnet
    marketId: '0xa5088d466bc740248362a47a59711e9be2f2418e1972032bda36589d381c81cf',
  })
  handleOrderbookUpdate(data: any) {
    this.logger.log(`Received Orderbook update for ${data.marketId}`);
    this.client.emit('nexus.orderbook.update', data);
  }

  @InjectiveSubscribe({
    topic: 'spot_trades',
  })
  handleTradeUpdate(data: any) {
    this.logger.log(`Received Trade update for market: ${data.marketId}`);
    this.client.emit('nexus.trade.update', data);
  }
}
