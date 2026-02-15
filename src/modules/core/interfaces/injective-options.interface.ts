import { ModuleMetadata } from '@nestjs/common';
import { Network } from '@injectivelabs/networks';

export interface InjectiveModuleOptions {
  network: Network;
  endpoints?: {
    indexer: string;
    grpc: string;
    rest: string;
  };
  privateKey?: string;
  ethereumAddress?: string;
}

export interface InjectiveModuleAsyncOptions
  extends Pick<ModuleMetadata, 'imports'> {
  useFactory: (
    ...args: any[]
  ) => Promise<InjectiveModuleOptions> | InjectiveModuleOptions;
  inject?: any[];
}
