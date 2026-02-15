import { Injectable, ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerException } from '@nestjs/throttler';

@Injectable()
export class InjectiveThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    // If there's an API key in headers, use it as the tracker
    const apiKey = req.headers['x-api-key'];
    if (apiKey) {
      return apiKey;
    }
    // Fallback to IP
    return req.ip;
  }

  protected async throwThrottlingException(
    context: ExecutionContext,
    throttlerLimitDetail: any,
  ): Promise<void> {
    throw new ThrottlerException('Rate limit exceeded. Please upgrade your API key for higher throughput.');
  }
}
