import request from "../../src/api/http.js";
import { type ApiResponse, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * /api/auth/logout
 */
export function postApiAuthLogout(config?: AxiosRequestConfig) {
    return request.post<DeepRequired<ApiResponse>>(`/api/auth/logout`, config);
}
