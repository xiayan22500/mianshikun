// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** 获取用户学习统计 GET /api/userStudyStats/get */
export async function getUserStudyStatsUsingGet(
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseUserStudyStatsVO_>("/api/userStudyStats/get", {
    method: "GET",
    ...(options || {}),
  });
}
