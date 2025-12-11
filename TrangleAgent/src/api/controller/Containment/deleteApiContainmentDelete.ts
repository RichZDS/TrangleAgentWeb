import request from "../../http.js";
import { type LekeApiContainmentV1ContainmentRepoDeleteRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Containment Repo Delete
 * /api/containment/delete
 */
export function deleteApiContainmentDelete(params: DeleteApiContainmentDeleteParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.delete<DeepRequired<LekeApiContainmentV1ContainmentRepoDeleteRes>>(`/api/containment/delete`, {
        params: paramsInput,
        ...config,
    });
}

export interface DeleteApiContainmentDeleteParams {
    /** primary key */
    id?: number;
}
