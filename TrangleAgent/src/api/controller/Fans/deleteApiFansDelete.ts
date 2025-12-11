import request from "../../http.js";
import { type LekeApiUserV1FansDeleteRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Fans Delete
 * /api/fans/delete
 */
export function deleteApiFansDelete(params: DeleteApiFansDeleteParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.delete<DeepRequired<LekeApiUserV1FansDeleteRes>>(`/api/fans/delete`, {
        params: paramsInput,
        ...config,
    });
}

export interface DeleteApiFansDeleteParams {
    id: number;
}
