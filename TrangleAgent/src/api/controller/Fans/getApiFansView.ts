import request from "../../http.js";
import { type LekeApiUserV1FansViewRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Fans View
 * /api/fans/view
 */
export function getApiFansView(params: GetApiFansViewParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.get<DeepRequired<LekeApiUserV1FansViewRes>>(`/api/fans/view`, {
        params: paramsInput,
        ...config,
    });
}

export interface GetApiFansViewParams {
    id: number;
}
