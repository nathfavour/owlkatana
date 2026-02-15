import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthCheckService, MemoryHealthIndicator } from '@nestjs/terminus';
import { InjectiveHealthIndicator } from './injective.health';

describe('HealthController', () => {
  let controller: HealthController;

  const mockHealthCheckService = {
    check: jest.fn((checks) => {
      const results = checks.map((check) => check());
      return Promise.resolve({
        status: 'ok',
        info: results,
      });
    }),
  };

  const mockMemoryHealthIndicator = {
    checkHeap: jest.fn(() => ({ memory_heap: { status: 'up' } })),
  };

  const mockInjectiveHealthIndicator = {
    isHealthy: jest.fn(() =>
      Promise.resolve({ injective_grpc: { status: 'up' } }),
    ),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: HealthCheckService,
          useValue: mockHealthCheckService,
        },
        {
          provide: MemoryHealthIndicator,
          useValue: mockMemoryHealthIndicator,
        },
        {
          provide: InjectiveHealthIndicator,
          useValue: mockInjectiveHealthIndicator,
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return health status', async () => {
    const result = await controller.check();
    expect(result.status).toBe('ok');
    expect(result.info).toBeDefined();
    expect(mockHealthCheckService.check).toHaveBeenCalled();
  });
});
