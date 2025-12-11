import request from "../../http.js";
import { type LekeApiUserV1RoleViewRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * View Role
 * /api/role/view
 */
export function getApiRoleView(params: GetApiRoleViewParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        id: params.id,
    };
    return request.get<DeepRequired<LekeApiUserV1RoleViewRes>>(`/api/role/view`, {
        params: paramsInput,
        ...config,
    });
}

export interface GetApiRoleViewParams {
    /** 角色ID */
    id: number;
}
