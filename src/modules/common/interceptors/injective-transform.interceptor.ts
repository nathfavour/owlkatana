import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class InjectiveTransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(map((data: unknown) => this.transform(data)));
  }

  private transform(data: unknown): any {
    if (data === null || data === undefined) {
      return data;
    }

    if (Array.isArray(data)) {
      return data.map((item: unknown) => this.transform(item));
    }

    if (typeof data === 'bigint') {
      return data.toString();
    }

    if (typeof data === 'object') {
      const transformed: Record<string, any> = {};
      const obj = data as Record<string, any>;
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          // Skip internal protobuf fields or typical "private" fields
          if (key.startsWith('_')) continue;

          transformed[key] = this.transform(obj[key]);
        }
      }
      return transformed;
    }

    return data;
  }
}
