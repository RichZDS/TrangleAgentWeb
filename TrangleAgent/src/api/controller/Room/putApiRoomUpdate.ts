import request from "../../http.js";
import { type LekeApiRoomV1RoomUpdateRes, type DeepRequired, type LekeApiRoomV1RoomUpdateReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Room Update
 * /api/room/update
 */
export function putApiRoomUpdate(input?: LekeApiRoomV1RoomUpdateReq, config?: AxiosRequestConfig) {
    return request.put<DeepRequired<LekeApiRoomV1RoomUpdateRes>>(`/api/room/update`, input, config);
}
