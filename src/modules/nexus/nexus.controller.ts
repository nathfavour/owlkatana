import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { InfraService } from '../infra/infra.service';
import { NexusService } from './nexus.service';

@ApiTags('Nexus')
@Controller('nexus')
export class NexusController {
  constructor(
    private readonly infraService: InfraService,
    private readonly nexusService: NexusService,
  ) {}

  @Get('status')
  @ApiOperation({ summary: 'Get detailed system infrastructure status' })
  async getStatus() {
    return {
      message: 'Nexus: Bridging infrastructure data to the interface.',
      infra: this.infraService.getSystemStatus(),
      injective: await this.nexusService.getInjectiveStatus(),
    };
  }

  @Get('markets')
  @ApiOperation({ summary: 'Get list of active spot markets' })
  async getMarkets() {
    return await this.nexusService.getMarkets();
  }

  @Get('balance/:address')
  @ApiOperation({ summary: 'Get bank balances for an address' })
  async getBalance(@Param('address') address: string) {
    return await this.nexusService.getBalance(address);
  }
}
