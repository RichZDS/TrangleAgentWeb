import request from "../../http.js";
import { type LekeApiContainmentV1ContainmentRepoViewRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Containment Repo View
 * /api/containment/view
 */
export function getApiContainmentView(params: GetApiContainmentViewParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.get<DeepRequired<LekeApiContainmentV1ContainmentRepoViewRes>>(`/api/containment/view`, {
        params: paramsInput,
        ...config,
    });
}

export interface GetApiContainmentViewParams {
    /** primary key */
    id?: number;
}
