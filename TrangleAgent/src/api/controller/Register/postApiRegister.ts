import request from "../../http.js";
import { type LekeApiLoginV1RegisterRes, type DeepRequired, type LekeApiLoginV1RegisterReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * User Register
 * /api/register
 */
export function postApiRegister(input?: LekeApiLoginV1RegisterReq, config?: AxiosRequestConfig) {
    return request.post<DeepRequired<LekeApiLoginV1RegisterRes>>(`/api/register`, input, config);
}
