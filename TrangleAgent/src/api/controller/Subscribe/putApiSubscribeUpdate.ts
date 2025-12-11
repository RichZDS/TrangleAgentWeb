import request from "../../http.js";
import { type LekeApiUserV1SubscribeUpdateRes, type DeepRequired, type LekeApiUserV1SubscribeUpdateReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Subscribe Update
 * /api/subscribe/update
 */
export function putApiSubscribeUpdate(input?: LekeApiUserV1SubscribeUpdateReq, config?: AxiosRequestConfig) {
    return request.put<DeepRequired<LekeApiUserV1SubscribeUpdateRes>>(`/api/subscribe/update`, input, config);
}
