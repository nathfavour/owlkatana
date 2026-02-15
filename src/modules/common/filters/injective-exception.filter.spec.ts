import { ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { InjectiveExceptionFilter } from './injective-exception.filter';

describe('InjectiveExceptionFilter', () => {
  let filter: InjectiveExceptionFilter;
  let mockArgumentsHost: any;
  let mockResponse: any;
  let mockRequest: any;

  beforeEach(() => {
    filter = new InjectiveExceptionFilter();
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    mockRequest = {
      url: '/test',
      method: 'GET',
    };
    mockArgumentsHost = {
      switchToHttp: jest.fn().mockReturnValue({
        getResponse: () => mockResponse,
        getRequest: () => mockRequest,
      }),
    };
  });

  it('should handle HttpException', () => {
    const status = HttpStatus.FORBIDDEN;
    const message = 'Forbidden resource';
    const exception = new HttpException(message, status);

    filter.catch(exception, mockArgumentsHost as ArgumentsHost);

    expect(mockResponse.status).toHaveBeenCalledWith(status);
    expect(mockResponse.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        error: expect.objectContaining({
          message,
        }),
      }),
    );
  });

  it('should handle gRPC NOT_FOUND error (code 5)', () => {
    const exception = {
      code: 5,
      details: 'Not found on chain',
    };

    filter.catch(exception, mockArgumentsHost as ArgumentsHost);

    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
    expect(mockResponse.json).toHaveBeenCalledWith(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'NOT_FOUND',
          message: 'Not found on chain',
        }),
      }),
    );
  });

  it('should handle gRPC UNAVAILABLE error (code 14)', () => {
    const exception = {
      code: 14,
    };

    filter.catch(exception, mockArgumentsHost as ArgumentsHost);

    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.SERVICE_UNAVAILABLE);
    expect(mockResponse.json).toHaveBeenCalledWith(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'UNAVAILABLE',
        }),
      }),
    );
  });

  it('should handle unknown errors with 500 status', () => {
    const exception = new Error('Unknown error');

    filter.catch(exception, mockArgumentsHost as ArgumentsHost);

    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
  });
});
