import request from "../../http.js";
import { type LekeApiRoomV1RoomCreateRes, type DeepRequired, type LekeApiRoomV1RoomCreateReq } from "../../interface";
import { type AxiosRequestConfig } from "axios";

/**
 * Room Create
 * /api/room/create
 */
export function postApiRoomCreate(input?: LekeApiRoomV1RoomCreateReq, config?: AxiosRequestConfig) {
    return request.post<DeepRequired<LekeApiRoomV1RoomCreateRes>>(`/api/room/create`, input, config);
}
