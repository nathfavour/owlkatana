# Engineering Team: Owlkatana

The following specialized agents are responsible for the end-to-end implementation and deployment of the Owlkatana system.

## 🛠️ Forge (Systems & Infrastructure)
*   **Focus:** Core NestJS architecture, `InjectiveCoreModule`, and horizontal scaling.
*   **Responsibilities:** gRPC/REST connection pooling, NATS/Redis microservice decoupling, and high-performance business logic.

## 📡 Sentinel (Protocol & Streams)
*   **Focus:** Real-time data and Smart Contract interaction.
*   **Responsibilities:** `@InjectiveSubscribe` implementation, gRPC streaming, and building type-safe wrappers for CosmWasm contracts.

## 🎨 Pulse (DX & Interface)
*   **Focus:** Developer Experience and API Surface.
*   **Responsibilities:** Swagger/OpenAPI, Docusaurus maintenance, `InjectiveTransformInterceptor`, and ensuring response consistency.

## 👁️ Specter (Quality & Security)
*   **Focus:** System Robustness and Monitoring.
*   **Responsibilities:** E2E/Unit testing (Jest), `ThrottlerGuard` rate-limiting, and Terminus health indicators for gRPC latency.

---

**Protocol:** Forge builds, Sentinel connects, Pulse exposes, and Specter verifies. All changes must pass Specter's validation before deployment.
