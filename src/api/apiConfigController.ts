// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** addApiConfig POST /api/api_config/add */
export async function addApiConfigUsingPost(
  body: API.ApiConfigAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/api_config/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** deleteApiConfig POST /api/api_config/delete */
export async function deleteApiConfigUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/api_config/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** updateApiConfig POST /api/api_config/update */
export async function updateApiConfigUsingPost(
  body: API.ApiConfigUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/api_config/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** getApiConfigById GET /api/api_config/get */
export async function getApiConfigByIdUsingGet(
  params: { id: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseApiConfig_>("/api/api_config/get", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** listApiConfigByPage POST /api/api_config/list/page */
export async function listApiConfigByPageUsingPost(
  body: API.ApiConfigQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageApiConfig_>("/api/api_config/list/page", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** testConnection POST /api/api_config/test/connection */
export async function testConnectionUsingPost(
    body: API.ApiConfigAddRequest,
    options?: { [key: string]: any }
) {
    return request<API.BaseResponseBoolean_>("/api/api_config/test/connection", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        data: body,
        ...(options || {}),
    });
}
