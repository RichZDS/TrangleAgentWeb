import request from "../../http.js";
import { type LekeApiUserV1TraceUpdateRes, type DeepRequired, type LekeApiUserV1TraceUpdateReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Trace Update
 * /api/trace/update
 */
export function putApiTraceUpdate(input?: LekeApiUserV1TraceUpdateReq, config?: AxiosRequestConfig) {
    return request.put<DeepRequired<LekeApiUserV1TraceUpdateRes>>(`/api/trace/update`, input, config);
}
