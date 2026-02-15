import { CosmWasmContract } from '../interfaces/cosm-wasm-contract';

export interface ContractInfo {
  name: string;
  symbol: string;
}

export interface NftInfo {
  token_uri: string;
  extension: any;
}

export interface OwnerOfResponse {
  owner: string;
  approvals: any[];
}

export class Cw721Contract extends CosmWasmContract {
  async getContractInfo(): Promise<ContractInfo> {
    return this.query({ contract_info: {} });
  }

  async getNftInfo(tokenId: string): Promise<NftInfo> {
    return this.query({ nft_info: { token_id: tokenId } });
  }

  async getOwnerOf(tokenId: string): Promise<OwnerOfResponse> {
    return this.query({ owner_of: { token_id: tokenId } });
  }

  async getNumTokens(): Promise<number> {
    const response = await this.query<any>({ num_tokens: {} });
    return response.count;
  }
}
