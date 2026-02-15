import { InjectiveTransformInterceptor } from './injective-transform.interceptor';
import { of } from 'rxjs';

describe('InjectiveTransformInterceptor', () => {
  let interceptor: InjectiveTransformInterceptor;

  beforeEach(() => {
    interceptor = new InjectiveTransformInterceptor();
  });

  it('should transform BigInt to string', (done) => {
    const data = {
      amount: BigInt(1000000000000000000),
      nested: {
        val: BigInt(200),
      },
      list: [BigInt(1), BigInt(2)],
    };

    const executionContext = {} as any;
    const callHandler = {
      handle: () => of(data),
    };

    interceptor.intercept(executionContext, callHandler).subscribe((result) => {
      expect(result.amount).toBe('1000000000000000000');
      expect(result.nested.val).toBe('200');
      expect(result.list).toEqual(['1', '2']);
      done();
    });
  });

  it('should skip internal fields starting with underscore', (done) => {
    const data = {
      public: 'visible',
      _private: 'hidden',
    };

    const executionContext = {} as any;
    const callHandler = {
      handle: () => of(data),
    };

    interceptor.intercept(executionContext, callHandler).subscribe((result) => {
      expect(result.public).toBe('visible');
      expect(result._private).toBeUndefined();
      done();
    });
  });
});
