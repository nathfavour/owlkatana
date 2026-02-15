import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class InjectiveExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(InjectiveExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<any>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let code = 'INTERNAL_ERROR';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const responseBody = exception.getResponse() as any;
      message = responseBody.message || exception.message;
      code = responseBody.error || 'HTTP_ERROR';
    } else if (
      exception &&
      typeof exception === 'object' &&
      'code' in exception &&
      typeof (exception as any).code === 'number'
    ) {
      const grpcException = exception as any;
      // Map gRPC error codes to HTTP status codes
      // 5: NOT_FOUND, 3: INVALID_ARGUMENT, 14: UNAVAILABLE, 7: PERMISSION_DENIED
      switch (grpcException.code) {
        case 5:
          status = HttpStatus.NOT_FOUND;
          message = grpcException.details || 'Resource not found';
          code = 'NOT_FOUND';
          break;
        case 3:
          status = HttpStatus.BAD_REQUEST;
          message = grpcException.details || 'Invalid argument';
          code = 'INVALID_ARGUMENT';
          break;
        case 14:
          status = HttpStatus.SERVICE_UNAVAILABLE;
          message = 'Injective service is currently unavailable';
          code = 'UNAVAILABLE';
          break;
        case 7:
          status = HttpStatus.FORBIDDEN;
          message = 'Permission denied';
          code = 'PERMISSION_DENIED';
          break;
        default:
          message = grpcException.details || grpcException.message || message;
      }
    }

    this.logger.error(
      `${request.method as string} ${request.url as string} ${status} - ${message}`,
      exception instanceof Error ? exception.stack : undefined,
    );

    response.status(status).json({
      success: false,
      error: {
        code,
        message,
        details: (exception as any)?.details || null,
      },
      metadata: {
        timestamp: new Date().toISOString(),
        path: request.url as string,
      },
    });
  }
}
