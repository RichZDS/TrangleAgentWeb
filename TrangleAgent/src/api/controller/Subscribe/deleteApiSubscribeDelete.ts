import request from "../../http.js";
import { type LekeApiUserV1SubscribeDeleteRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Subscribe Delete
 * /api/subscribe/delete
 */
export function deleteApiSubscribeDelete(params: DeleteApiSubscribeDeleteParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.delete<DeepRequired<LekeApiUserV1SubscribeDeleteRes>>(`/api/subscribe/delete`, {
        params: paramsInput,
        ...config,
    });
}

export interface DeleteApiSubscribeDeleteParams {
    id: number;
}
