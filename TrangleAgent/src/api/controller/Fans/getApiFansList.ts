import request from "../../http.js";
import { type LekeApiUserV1FansListRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Fans List
 * /api/fans/list
 */
export function getApiFansList(params: GetApiFansListParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        page: params.page,
        pageSize: params.pageSize,
        total: params.total,
        userId: params.userId,
        status: params.status,
    };
    return request.get<DeepRequired<LekeApiUserV1FansListRes>>(`/api/fans/list`, {
        params: paramsInput,
        ...config,
    });
}

export interface GetApiFansListParams {
    page?: number;
    pageSize?: number;
    total?: number;
    userId: number;
    /** 状态：1=粉丝 0=取关/无效 */
    status?: number;
}
