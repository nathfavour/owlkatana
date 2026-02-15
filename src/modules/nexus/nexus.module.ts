import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { NexusController } from './nexus.controller';
import { NexusService } from './nexus.service';
import { InfraModule } from '../infra/infra.module';
import { NexusStreamProcessor } from './nexus-stream.processor';

@Module({
  imports: [
    InfraModule,
    ClientsModule.register([
      {
        name: 'NEXUS_SERVICE',
        transport: Transport.TCP, // Default for local demo, can be NATS/Redis
        options: {
          port: 8888,
        },
      },
    ]),
  ],
  controllers: [NexusController],
  providers: [NexusService, NexusStreamProcessor],
})
export class NexusModule {}
