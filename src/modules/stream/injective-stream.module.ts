import { Module } from '@nestjs/common';
import { DiscoveryModule } from '@nestjs/core';
import { InjectiveStreamService } from './services/injective-stream.service';

@Module({
  imports: [DiscoveryModule],
  providers: [InjectiveStreamService],
  exports: [InjectiveStreamService],
})
export class InjectiveStreamModule {}
