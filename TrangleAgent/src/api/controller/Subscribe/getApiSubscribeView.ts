import request from "../../http.js";
import { type LekeApiUserV1SubscribeViewRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Subscribe View
 * /api/subscribe/view
 */
export function getApiSubscribeView(params: GetApiSubscribeViewParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.get<DeepRequired<LekeApiUserV1SubscribeViewRes>>(`/api/subscribe/view`, {
        params: paramsInput,
        ...config,
    });
}

export interface GetApiSubscribeViewParams {
    id: number;
}
