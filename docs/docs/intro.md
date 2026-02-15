# Owlkatana Introduction

**The Gold Standard NestJS Wrapper for the Injective SDK.**

Owlkatana is a high-performance, modular framework designed to bridge the gap between Injective's powerful gRPC/REST infrastructure and the modern developer experience of NestJS.

## 🏗️ Core Architecture

Owlkatana follows a strictly modular architecture, leveraging NestJS dependency injection to provide a seamless integration with the Injective Protocol.

### 🧩 Key Modules

- **InjectiveCoreModule**: The heart of the system. Provides global access to gRPC and REST clients.
- **InjectiveStreamModule**: Handles real-time event streaming using the declarative `@InjectiveSubscribe()` pattern.
- **ContractModule**: Type-safe wrappers for Injective Smart Contracts.
- **HealthModule**: Deep infrastructure monitoring with `@nestjs/terminus`.

## 🚀 Getting Started

### Installation

```bash
pnpm install @injectivelabs/sdk-ts @injectivelabs/networks @injectivelabs/ts-types @injectivelabs/utils @nestjs/terminus bignumber.js
```

### Basic Configuration

In your `AppModule`:

```typescript
import { InjectiveCoreModule } from './modules/core/injective-core.module';
import { Network } from '@injectivelabs/networks';

@Module({
  imports: [
    InjectiveCoreModule.forRoot({
      network: Network.Testnet,
    }),
  ],
})
export class AppModule {}
```

## 📡 Event-Driven Design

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

## 👁️ Monitoring & Health

Integrated health checks provide insights into gRPC latency and system status:

```bash
GET /api/v1/health
```
