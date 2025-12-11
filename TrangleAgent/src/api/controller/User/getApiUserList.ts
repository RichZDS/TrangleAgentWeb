import request from "../../http.js";
import { type LekeApiUserV1UserListRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * User List
 * /api/user/list
 */
export function getApiUserList(params: GetApiUserListParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        page: params.page,
        pageSize: params.pageSize,
        total: params.total,
        account: params.account,
        nickname: params.nickname,
    };
    return request.get<DeepRequired<LekeApiUserV1UserListRes>>(`/api/user/list`, {
        params: paramsInput,
        ...config,
    });
}

export interface GetApiUserListParams {
    page?: number;
    pageSize?: number;
    total?: number;
    /** 账号 */
    account?: string;
    /** 昵称 */
    nickname?: string;
}
