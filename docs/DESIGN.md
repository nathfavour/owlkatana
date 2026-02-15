# Owlkatana Design Specification

This document outlines the architectural blueprints for Owlkatana, the NestJS wrapper for Injective SDK.

## 1. InjectiveCoreModule

The `InjectiveCoreModule` is the heart of Owlkatana. It provides global access to Injective gRPC/REST clients.

### Configuration

The module should be configurable via `forRoot` or `forRootAsync` patterns.

```typescript
InjectiveCoreModule.forRoot({
  network: Network.Mainnet,
  endpoints: {
    indexer: '...',
    grpc: '...',
    rest: '...',
  },
})
```

### Providers

- `ChainGrpcClient`: Singleton for chain queries.
- `IndexerGrpcClient`: Singleton for indexer queries.
- `MsgBroadcaster`: Shared instance for broadcasting transactions.
- `ConnectionPool`: A service to manage and reuse gRPC channels.

## 2. Event Streaming: `@InjectiveSubscribe()`

A custom decorator to handle real-time events.

### Decorator Pattern

```typescript
@Injectable()
export class OrderbookService {
  @InjectiveSubscribe({
    topic: 'spot_orderbook_updates',
    marketId: '0x...',
  })
  handleOrderbookUpdate(data: SpotOrderbookUpdate) {
    // Process update
  }
}
```

### Implementation Logic

1. Use `DiscoveryService` to find all classes decorated with `@Injectable`.
2. Iterate through methods to find `@InjectiveSubscribe`.
3. Register these handlers with a central `InjectiveStreamService`.
4. `InjectiveStreamService` manages the actual gRPC stream connections to Injective Indexer.

## 3. Data Transformation: `InjectiveTransformInterceptor`

Injective SDK returns `BigInt` for many values and complex Protobuf objects. Owlkatana should automatically transform these into developer-friendly formats.

- **BigInt to String/Number**: Automatic conversion based on field name or type metadata.
- **Protobuf to JSON**: Stripping internal Protobuf fields and providing a clean JSON structure.
- **Decimal Transformation**: Use `Decimal` or `BigNumber` for financial precision.

## 4. Scalability: Microservices Architecture

To handle high-throughput indexing, Owlkatana can be deployed in a microservices setup.

- **Indexer Service**: A dedicated NestJS microservice that consumes Injective streams and pushes updates to a message broker (NATS/Redis).
- **API Service**: Stateless NestJS instances that provide REST/GraphQL endpoints, consuming data from the database or message broker.

## 5. Rate Limiting & Priority

Implement a custom `ThrottlerGuard` that:
1. Identifies users via API keys or IP.
2. Applies different limits based on the Injective network (Mainnet vs Testnet).
3. Prioritizes critical requests (e.g., transaction broadcasting) over general queries.

## 6. Health Checks: `InjectiveHealthIndicator`

Integrate with `@nestjs/terminus` to provide deep health insights.

- **Latency Check**: Measure round-trip time to Injective gRPC endpoints.
- **Sync Status**: Verify if the upstream node is fully synced.
- **Stream Status**: Ensure active streams are healthy.

## 7. Type-Safe Contracts

Provide a base class or factory for interacting with CosmWasm contracts.

```typescript
export interface MarketContract {
  getOrders(): Promise<Order[]>;
  placeOrder(order: NewOrder): Promise<TxResult>;
}

@Injectable()
export class InjectiveContractProvider {
  getContract<T>(address: string, abi: any): T;
}
```

## 8. Query Simulation

Design an endpoint that uses `simulate` to provide dry-run results.

```typescript
@Post('simulate')
async simulateTransaction(@Body() tx: any) {
  return this.injectiveService.simulate(tx);
}
```
