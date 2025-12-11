import request from "../../http.js";
import { type LekeApiRoomV1RoomDeleteRes, type DeepRequired } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Room Delete
 * /api/room/delete
 */
export function deleteApiRoomDelete(params: DeleteApiRoomDeleteParams, config?: AxiosRequestConfig) {
    const paramsInput = {
        room_code: params.room_code,
    };
    return request.delete<DeepRequired<LekeApiRoomV1RoomDeleteRes>>(`/api/room/delete`, {
        params: paramsInput,
        ...config,
    });
}

export interface DeleteApiRoomDeleteParams {
    /** 房间号 */
    room_code?: string;
}
