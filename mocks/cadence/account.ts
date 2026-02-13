import type { CadenceAccount } from 'types/api/cadence';

export const MOCK_CADENCE_ACCOUNTS: Array<CadenceAccount> = [
  {
    address: '0x1d7e57aa55817448',
    balance: '1245892.34500000',
    stakedBalance: '500000.00000000',
    delegatedBalance: '250000.00000000',
    storageUsed: 245_760,
    storageCapacity: 1_048_576,
    isContract: true,
    keys: [
      {
        index: 0,
        publicKey: 'f847b8404e2d8c1c4e4a1b8c7f5b6e3a9d0c2f1e8b7a6d5c4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b',
        signAlgo: 'ECDSA_P256',
        hashAlgo: 'SHA3_256',
        weight: 1000,
        sequenceNumber: 42,
        revoked: false,
      },
      {
        index: 1,
        publicKey: 'a841b2305c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f',
        signAlgo: 'ECDSA_secp256k1',
        hashAlgo: 'SHA2_256',
        weight: 500,
        sequenceNumber: 12,
        revoked: false,
      },
    ],
    vaults: [
      {
        name: 'FlowToken',
        symbol: 'FLOW',
        balance: '1245892.34500000',
        logo: 'https://assets.coingecko.com/coins/images/13446/small/5f6294c0c7a8cda55cb1c936_Flow_Wordmark.png',
      },
      {
        name: 'FUSD',
        symbol: 'FUSD',
        balance: '15320.50000000',
      },
      {
        name: 'USDCFlow',
        symbol: 'USDC',
        balance: '89421.12000000',
        logo: 'https://assets.coingecko.com/coins/images/6319/small/USD_Coin_icon.png',
      },
    ],
    domains: [
      { name: 'flowverse.find', type: 'FIND' },
      { name: 'flowverse.fn', type: 'Flowns' },
    ],
    createdAt: '2020-10-13T00:00:00Z',
  },
  {
    address: '0xe467b9dd11fa00df',
    balance: '89234.12000000',
    stakedBalance: '50000.00000000',
    delegatedBalance: '0.00000000',
    storageUsed: 128_000,
    storageCapacity: 524_288,
    isContract: false,
    keys: [
      {
        index: 0,
        publicKey: 'c923d4405a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d',
        signAlgo: 'ECDSA_P256',
        hashAlgo: 'SHA3_256',
        weight: 1000,
        sequenceNumber: 156,
        revoked: false,
      },
    ],
    vaults: [
      {
        name: 'FlowToken',
        symbol: 'FLOW',
        balance: '89234.12000000',
        logo: 'https://assets.coingecko.com/coins/images/13446/small/5f6294c0c7a8cda55cb1c936_Flow_Wordmark.png',
      },
    ],
    domains: [
      { name: 'dapper.find', type: 'FIND' },
    ],
    createdAt: '2021-03-22T14:30:00Z',
  },
  {
    address: '0xf919ee77447b7497',
    balance: '3456789.00000000',
    stakedBalance: '2000000.00000000',
    delegatedBalance: '1000000.00000000',
    storageUsed: 512_000,
    storageCapacity: 2_097_152,
    isContract: true,
    keys: [
      {
        index: 0,
        publicKey: 'e534f5506b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e',
        signAlgo: 'ECDSA_P256',
        hashAlgo: 'SHA3_256',
        weight: 1000,
        sequenceNumber: 890,
        revoked: false,
      },
      {
        index: 1,
        publicKey: 'b645c6607c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f',
        signAlgo: 'ECDSA_P256',
        hashAlgo: 'SHA3_256',
        weight: 500,
        sequenceNumber: 340,
        revoked: true,
      },
    ],
    vaults: [
      {
        name: 'FlowToken',
        symbol: 'FLOW',
        balance: '3456789.00000000',
        logo: 'https://assets.coingecko.com/coins/images/13446/small/5f6294c0c7a8cda55cb1c936_Flow_Wordmark.png',
      },
      {
        name: 'FUSD',
        symbol: 'FUSD',
        balance: '250000.00000000',
      },
    ],
    domains: [
      { name: 'nba-topshot.find', type: 'FIND' },
    ],
    createdAt: '2020-10-13T00:00:00Z',
  },
];
