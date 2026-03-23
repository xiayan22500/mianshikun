// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** getApiStats GET /api/api_config/stats */
export async function getApiStatsUsingGet(
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseApiStatsVO_>("/api/api_config/stats", {
    method: "GET",
    ...(options || {}),
  });
}

/** switchConfig POST /api/api_config/switch/{id} */
export async function switchConfigUsingPost(
  id: number,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/api_config/switch/${id}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** getConfigDetail GET /api/api_config/detail/{id} */
export async function getConfigDetailUsingGet(
  id: number,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseApiConfigVO_>(`/api/api_config/detail/${id}`, {
    method: "GET",
    ...(options || {}),
  });
}
