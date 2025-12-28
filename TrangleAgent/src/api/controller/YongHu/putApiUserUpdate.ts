import request from "../../http";
import { type LekeApiUserV1UserUpdateRes, type DeepRequired, type LekeApiUserV1UserUpdateReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * 更新用户
 * /api/user/update
 */
export function putApiUserUpdate(input?: LekeApiUserV1UserUpdateReq, config?: AxiosRequestConfig) {
    return request.put<DeepRequired<LekeApiUserV1UserUpdateRes>>(`/api/user/update`, input, config);
}