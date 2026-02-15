export abstract class BaseContract {
  constructor(
    protected readonly address: string,
    protected readonly provider: any,
  ) {}

  abstract getAddress(): string;
}

export interface ContractConstructor<T extends BaseContract> {
  new (address: string, provider: any): T;
}
