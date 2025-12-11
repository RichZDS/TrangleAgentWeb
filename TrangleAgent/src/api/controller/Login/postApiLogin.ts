import request from "../../http.js";
import { type LekeApiLoginV1LoginRes, type DeepRequired, type LekeApiLoginV1LoginReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * User Login
 * /api/login
 */
export function postApiLogin(input?: LekeApiLoginV1LoginReq, config?: AxiosRequestConfig) {
    return request.post<DeepRequired<LekeApiLoginV1LoginRes>>(`/api/login`, input, config);
}
