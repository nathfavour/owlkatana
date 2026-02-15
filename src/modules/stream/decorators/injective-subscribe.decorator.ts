import { SetMetadata } from '@nestjs/common';

export const INJECTIVE_SUBSCRIBE_METADATA = 'INJECTIVE_SUBSCRIBE_METADATA';

export interface InjectiveSubscribeOptions {
  topic: string;
  marketId?: string;
  marketIds?: string[];
  subaccountId?: string;
}

export const InjectiveSubscribe = (options: InjectiveSubscribeOptions) => 
  SetMetadata(INJECTIVE_SUBSCRIBE_METADATA, options);
