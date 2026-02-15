import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HealthController } from './health.controller';
import { InjectiveHealthIndicator } from './injective.health';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
  providers: [InjectiveHealthIndicator],
})
export class HealthModule {}
