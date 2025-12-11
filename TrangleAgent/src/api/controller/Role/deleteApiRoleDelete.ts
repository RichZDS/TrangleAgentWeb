import request from "../../http.js";
import { type LekeApiUserV1RoleDeleteRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Delete Role
 * /api/role/delete
 */
export function deleteApiRoleDelete(params: DeleteApiRoleDeleteParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.delete<DeepRequired<LekeApiUserV1RoleDeleteRes>>(`/api/role/delete`, {
        params: paramsInput,
        ...config,
    });
}

export interface DeleteApiRoleDeleteParams {
    /** 角色ID */
    id: number;
}
