import request from "../../src/api/http.js";
import { type LoginResponse, type DeepRequired, type LoginRequest } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * /api/auth/login
 */
export function postApiAuthLogin(input: LoginRequest, config?: AxiosRequestConfig) {
    return request.post<DeepRequired<LoginResponse>>(`/api/auth/login`, input, config);
}
