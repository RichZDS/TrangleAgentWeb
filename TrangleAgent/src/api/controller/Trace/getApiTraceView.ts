import request from "../../http.js";
import { type LekeApiUserV1TraceViewRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Trace View
 * /api/trace/view
 */
export function getApiTraceView(params: GetApiTraceViewParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        roleId: params.roleId,
        redTrace: params.redTrace,
        yellowTrace: params.yellowTrace,
        blueTrace: params.blueTrace,
    };
    return request.get<DeepRequired<LekeApiUserV1TraceViewRes>>(`/api/trace/view`, {
        params: paramsInput,
        ...config,
    });
}

export interface GetApiTraceViewParams {
    /** 角色ID */
    roleId?: number;
    /** 红轨 */
    redTrace?: number;
    /** 黄轨 */
    yellowTrace?: number;
    /** 蓝轨 */
    blueTrace?: number;
}
