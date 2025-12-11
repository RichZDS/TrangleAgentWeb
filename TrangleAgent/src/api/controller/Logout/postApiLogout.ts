import request from "../../http.js";
import { type LekeApiLoginV1LogoutRes, type DeepRequired, type LekeApiLoginV1LogoutReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * User Logout
 * /api/logout
 */
export function postApiLogout(input?: LekeApiLoginV1LogoutReq, config?: AxiosRequestConfig) {
    return request.post<DeepRequired<LekeApiLoginV1LogoutRes>>(`/api/logout`, input, config);
}
