import request from "../../http.js";
import { type LekeApiUserV1SubscribeCreateRes, type DeepRequired, type LekeApiUserV1SubscribeCreateReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Subscribe Create
 * /api/subscribe/create
 */
export function postApiSubscribeCreate(input?: LekeApiUserV1SubscribeCreateReq, config?: AxiosRequestConfig) {
    return request.post<DeepRequired<LekeApiUserV1SubscribeCreateRes>>(`/api/subscribe/create`, input, config);
}
