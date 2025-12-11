import request from "../../http.js";
import { type LekeApiDepartmentV1DepartmentDeleteRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Department Delete
 * /api/department/delete
 */
export function deleteApiDepartmentDelete(params: DeleteApiDepartmentDeleteParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.delete<DeepRequired<LekeApiDepartmentV1DepartmentDeleteRes>>(`/api/department/delete`, {
        params: paramsInput,
        ...config,
    });
}

export interface DeleteApiDepartmentDeleteParams {
    id: number;
}
