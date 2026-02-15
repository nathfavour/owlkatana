import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HealthModule } from './modules/health/health.module';
import { InfraModule } from './modules/infra/infra.module';
import { NexusModule } from './modules/nexus/nexus.module';
import { InjectiveCoreModule } from './modules/core/injective-core.module';
import { InjectiveConfigService } from './modules/core/injective-config.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    InjectiveCoreModule.forRootAsync({
      useFactory: (configService: InjectiveConfigService) => configService.createInjectiveOptions(),
      inject: [InjectiveConfigService],
    }),
    HealthModule,
    InfraModule,
    NexusModule,
  ],
  controllers: [],
  providers: [InjectiveConfigService],
})
export class AppModule {}
