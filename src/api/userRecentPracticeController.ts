// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** 记录用户查看题目 POST /api/userRecentPractice/add */
export async function addUserRecentPracticeUsingPost(
  body: API.UserRecentPracticeAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/userRecentPractice/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 分页获取当前登录用户的最近练习记录 POST /api/userRecentPractice/my/list/page/vo */
export async function listMyUserRecentPracticeVOByPageUsingPost(
  body: API.UserRecentPracticeQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageUserRecentPracticeVO_>("/api/userRecentPractice/my/list/page/vo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 分页获取用户最近练习记录 POST /api/userRecentPractice/list/page/vo */
export async function listUserRecentPracticeVOByPageUsingPost(
  body: API.UserRecentPracticeQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageUserRecentPracticeVO_>("/api/userRecentPractice/list/page/vo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
