import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { NexusController } from './nexus.controller';
import { NexusService } from './nexus.service';
import { InfraModule } from '../infra/infra.module';
import { NexusStreamProcessor } from './nexus-stream.processor';
import { InjectiveConfigModule } from '../core/injective-config.module';
import { InjectiveConfigService } from '../core/injective-config.service';

@Module({
  imports: [
    InfraModule,
    InjectiveConfigModule,
    ClientsModule.registerAsync([
      {
        name: 'NEXUS_SERVICE',
        imports: [InjectiveConfigModule],
        useFactory: (configService: InjectiveConfigService) =>
          configService.getMicroserviceOptions(),
        inject: [InjectiveConfigService],
      },
    ]),
  ],
  controllers: [NexusController],
  providers: [NexusService, NexusStreamProcessor],
})
export class NexusModule {}
