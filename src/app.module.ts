import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { HealthModule } from './modules/health/health.module';
import { InfraModule } from './modules/infra/infra.module';
import { NexusModule } from './modules/nexus/nexus.module';
import { InjectiveCoreModule } from './modules/core/injective-core.module';
import { InjectiveConfigModule } from './modules/core/injective-config.module';
import { InjectiveConfigService } from './modules/core/injective-config.service';
import { InjectiveStreamModule } from './modules/stream/injective-stream.module';
import { ContractModule } from './modules/contracts/contract.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60,
        limit: 100,
      },
    ]),
    InjectiveCoreModule.forRootAsync({
      imports: [InjectiveConfigModule],
      useFactory: (configService: InjectiveConfigService) =>
        configService.createInjectiveOptions(),
      inject: [InjectiveConfigService],
    }),
    InjectiveStreamModule,
    ContractModule,
    HealthModule,
    InfraModule,
    NexusModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
