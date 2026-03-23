// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** 获取用户每日活动数据 GET /api/userDailyActivity/get */
export async function getUserDailyActivityUsingGet(
  params: {
    year?: number;
  },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseDailyActivityVO_>("/api/userDailyActivity/get", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
