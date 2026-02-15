import { Module } from '@nestjs/common';
import { NexusController } from './nexus.controller';
import { NexusService } from './nexus.service';
import { InfraModule } from '../infra/infra.module';
import { NexusStreamProcessor } from './nexus-stream.processor';

@Module({
  imports: [InfraModule],
  controllers: [NexusController],
  providers: [NexusService, NexusStreamProcessor],
})
export class NexusModule {}
