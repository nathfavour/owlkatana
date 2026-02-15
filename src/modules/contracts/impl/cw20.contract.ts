import { CosmWasmContract } from '../interfaces/cosm-wasm-contract';

export interface TokenInfo {
  name: string;
  symbol: string;
  decimals: number;
  total_supply: string;
}

export interface BalanceResponse {
  balance: string;
}

export class Cw20Contract extends CosmWasmContract {
  async getTokenInfo(): Promise<TokenInfo> {
    return this.query({ token_info: {} });
  }

  async getBalance(address: string): Promise<string> {
    const response = await this.query<BalanceResponse>({
      balance: { address },
    });
    return response.balance;
  }

  async getAllowance(owner: string, spender: string): Promise<string> {
    const response = await this.query<any>({
      allowance: { owner, spender },
    });
    return response.allowance;
  }
}
