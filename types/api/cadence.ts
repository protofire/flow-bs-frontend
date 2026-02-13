export interface CadenceAccountKey {
  readonly index: number;
  readonly publicKey: string;
  readonly signAlgo: string;
  readonly hashAlgo: string;
  readonly weight: number;
  readonly sequenceNumber: number;
  readonly revoked: boolean;
}

export interface CadenceAccountVault {
  readonly name: string;
  readonly symbol: string;
  readonly balance: string;
  readonly logo?: string;
}

export interface CadenceAccountDomain {
  readonly name: string;
  readonly type: string;
}

export interface CadenceAccount {
  readonly address: string;
  readonly balance: string;
  readonly stakedBalance: string;
  readonly delegatedBalance: string;
  readonly storageUsed: number;
  readonly storageCapacity: number;
  readonly isContract: boolean;
  readonly keys: Array<CadenceAccountKey>;
  readonly vaults: Array<CadenceAccountVault>;
  readonly domains: Array<CadenceAccountDomain>;
  readonly createdAt: string;
}

export interface CadenceAccountsResponse {
  readonly data: Array<CadenceAccount>;
}

export interface CadenceTransaction {
  readonly hash: string;
  readonly blockHeight: number;
  readonly blockId: string;
  readonly from: string;
  readonly to: string;
  readonly status: 'sealed' | 'finalized' | 'executed' | 'expired';
  readonly statusCode: number;
  readonly gasUsed: string;
  readonly gasLimit: string;
  readonly timestamp: string;
  readonly value: string;
  readonly eventCount: number;
  readonly script?: string;
  readonly proposer: string;
  readonly payer: string;
  readonly authorizers: Array<string>;
}

export interface CadenceTransactionsResponse {
  readonly data: Array<CadenceTransaction>;
}

export interface CadenceBlockEvmData {
  readonly blockHash: string;
  readonly transactionCount: number;
  readonly gasUsed: string;
}

export interface CadenceBlock {
  readonly height: number;
  readonly id: string;
  readonly parentId: string;
  readonly timestamp: string;
  readonly transactionCount: number;
  readonly collectionGuarantees: number;
  readonly seals: number;
  readonly gasUsed: string;
  readonly fees: string;
  readonly evm: CadenceBlockEvmData | null;
}

export interface CadenceBlocksResponse {
  readonly data: Array<CadenceBlock>;
}
