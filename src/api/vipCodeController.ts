// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** exchangeVip POST /api/vip_code/exchange */
export async function exchangeVipUsingPost(
  body: API.VipCodeExchangeRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/vip_code/exchange", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** generateVipCode POST /api/vip_code/generate */
export async function generateVipCodeUsingPost(
  body: API.VipCodeAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseListVipCode_>("/api/vip_code/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** listVipCodeByPage POST /api/vip_code/list/page */
export async function listVipCodeByPageUsingPost(
  body: API.VipCodeQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageVipCode_>("/api/vip_code/list/page", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
