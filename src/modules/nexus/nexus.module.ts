import { Module } from '@nestjs/common';
import { NexusController } from './nexus.controller';
import { NexusService } from './nexus.service';
import { InfraModule } from '../infra/infra.module';

@Module({
  imports: [InfraModule],
  controllers: [NexusController],
  providers: [NexusService],
})
export class NexusModule {}
