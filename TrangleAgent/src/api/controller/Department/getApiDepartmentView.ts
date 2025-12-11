import request from "../../http.js";
import { type LekeApiDepartmentV1DepartmentViewRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Department View
 * /api/department/view
 */
export function getApiDepartmentView(params: GetApiDepartmentViewParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.get<DeepRequired<LekeApiDepartmentV1DepartmentViewRes>>(`/api/department/view`, {
        params: paramsInput,
        ...config,
    });
}

export interface GetApiDepartmentViewParams {
    id: number;
}
