export interface ApiSuccessResponse<T> {
  status: 'success';
  statusCode: number;
  data: T;
}

export interface ApiErrorResponse {
  status: 'error';
  statusCode: number;
  message: string;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export function isApiErrorResponse(
  response: ApiResponse<unknown>,
): response is ApiErrorResponse {
  return response.status === 'error';
}
