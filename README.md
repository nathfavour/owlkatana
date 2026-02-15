# 🦉 Owlkatana

**The Gold Standard NestJS Wrapper for the Injective SDK.**

Owlkatana is a high-performance, modular framework designed to bridge the gap between Injective's powerful gRPC/REST infrastructure and the modern developer experience of NestJS.

## 🏗️ Technical Architecture

Owlkatana follows a strictly modular architecture, leveraging NestJS dependency injection to provide a seamless integration with the Injective Protocol.

### 🧩 Core Modules

1. **InjectiveCoreModule**: A global module providing `@injectable` gRPC and REST clients. It manages connection pooling and singleton instances of `ChainGrpcClient`, `IndexerGrpcClient`, and `MsgBroadcaster`.
2. **InjectiveStreamModule**: Handles real-time event streaming from Injective’s Tendermint RPC and Indexer Stream APIs.
3. **ContractModule**: Type-safe wrappers for Injective Smart Contracts, providing perfect IntelliSense for interacting with CosmWasm contracts.

### 📡 Event-Driven Design: `@InjectiveSubscribe()`

Owlkatana introduces a declarative pattern for handling blockchain events:

```typescript
@InjectiveSubscribe({
  topic: 'spot_orderbook_updates',
  marketId: '0x...',
})
handleOrderbookUpdate(data: SpotOrderbookUpdate) {
  // Real-time logic here
}
```

### 🛠️ Developer Experience (DX)

- **Type-Safe Primitives**: All Injective responses are transformed from Protobuf/BigInt into developer-friendly TypeScript interfaces.
- **Response Consistency**: Every Injective-derived error is mapped to standard NestJS `HttpException` types for consistent API error handling.
- **Auto-Generated SDKs**: Controllers automatically output versioned TypeScript clients for frontend consumers.

### 🚀 Scalability & Performance

- **Horizontal Scaling**: Leveraging NestJS Microservices (NATS/Redis) to decouple high-throughput indexing from the Query API.
- **Rate-Limiting & Priority**: A dedicated layer for managing Mainnet/Testnet API keys and preventing node flooding.
- **Health Monitoring**: Integrated Terminus health checks monitoring upstream Injective gRPC latency.

## 🛠️ Project Setup

```bash
$ pnpm install
```

## 📜 License

Owlkatana is [MIT licensed](LICENSE).
