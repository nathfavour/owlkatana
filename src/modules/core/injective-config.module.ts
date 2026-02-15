import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { InjectiveConfigService } from './injective-config.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [InjectiveConfigService],
  exports: [InjectiveConfigService],
})
export class InjectiveConfigModule {}
