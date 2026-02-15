import { Controller, Get } from '@nestjs/common';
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
      infra: await this.infraService.getSystemStatus(),
      injective: await this.nexusService.getInjectiveStatus(),
    };
  }
}
