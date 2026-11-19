/** Respons sukses standar dengan pembungkus `data`. */
export interface ApiResponse<T> {
  message?: string;
  data: T;
}

/** Respons error Laravel (mis. 422 ValidationException). */
export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}
