import request from "../../http.js";
import { type LekeApiUserV1UserUpdateRes, type DeepRequired, type LekeApiUserV1UserUpdateReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * User Update
 * /api/user/update
 */
export function putApiUserUpdate(input?: LekeApiUserV1UserUpdateReq, config?: AxiosRequestConfig) {
    return request.put<DeepRequired<LekeApiUserV1UserUpdateRes>>(`/api/user/update`, input, config);
}
