import {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '../interfaces/api-response.interface';

export function successResponse<T>(
  data: T,
  statusCode = 200,
): ApiSuccessResponse<T> {
  return {
    status: 'success',
    statusCode,
    data,
  };
}

export function errorResponse(
  message: string,
  statusCode: number,
): ApiErrorResponse {
  return {
    status: 'error',
    statusCode,
    message,
  };
}
