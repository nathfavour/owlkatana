import {
  ChainGrpcAuctionApi,
  ChainGrpcAuthApi,
  ChainGrpcBankApi,
  ChainGrpcDistributionApi,
  ChainGrpcExchangeApi,
  ChainGrpcGovApi,
  ChainGrpcIbcApi,
  ChainGrpcInsuranceFundApi,
  ChainGrpcMintApi,
  ChainGrpcOracleApi,
  ChainGrpcPeggyApi,
  ChainGrpcStakingApi,
  ChainGrpcWasmApi,
  IndexerGrpcDerivativesApi,
  IndexerGrpcExplorerApi,
  IndexerGrpcInsuranceFundApi,
  IndexerGrpcMetaApi,
  IndexerGrpcOracleApi,
  IndexerGrpcSpotApi,
  IndexerGrpcTransactionApi,
  IndexerGrpcAccountApi,
  IndexerGrpcSpotStream,
  IndexerGrpcDerivativesStream,
  IndexerGrpcAccountStream,
  IndexerGrpcOracleStream,
  IndexerGrpcExplorerStream,
} from '@injectivelabs/sdk-ts';

export interface InjectiveChainGrpcClient {
  auction: ChainGrpcAuctionApi;
  auth: ChainGrpcAuthApi;
  bank: ChainGrpcBankApi;
  distribution: ChainGrpcDistributionApi;
  exchange: ChainGrpcExchangeApi;
  gov: ChainGrpcGovApi;
  ibc: ChainGrpcIbcApi;
  insuranceFund: ChainGrpcInsuranceFundApi;
  mint: ChainGrpcMintApi;
  oracle: ChainGrpcOracleApi;
  peggy: ChainGrpcPeggyApi;
  staking: ChainGrpcStakingApi;
  wasm: ChainGrpcWasmApi;
}

export interface InjectiveIndexerGrpcClient {
  account: IndexerGrpcAccountApi;
  derivatives: IndexerGrpcDerivativesApi;
  explorer: IndexerGrpcExplorerApi;
  insuranceFund: IndexerGrpcInsuranceFundApi;
  meta: IndexerGrpcMetaApi;
  oracle: IndexerGrpcOracleApi;
  spot: IndexerGrpcSpotApi;
  transaction: IndexerGrpcTransactionApi;
}

export interface InjectiveIndexerStreamClient {
  spot: IndexerGrpcSpotStream;
  derivatives: IndexerGrpcDerivativesStream;
  account: IndexerGrpcAccountStream;
  oracle: IndexerGrpcOracleStream;
  explorer: IndexerGrpcExplorerStream;
}
