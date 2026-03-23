// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** addQuestionMark POST /api/questionMark/add */
export async function addQuestionMarkUsingPost(
  body: API.QuestionMarkAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/questionMark/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** deleteQuestionMark POST /api/questionMark/delete */
export async function deleteQuestionMarkUsingPost(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deleteQuestionMarkUsingPOSTParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/questionMark/delete", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** getQuestionMark GET /api/questionMark/get */
export async function getQuestionMarkUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getQuestionMarkUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseQuestionMarkVO_>("/api/questionMark/get", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** listQuestionMarkVOByPage POST /api/questionMark/list/page/vo */
export async function listQuestionMarkVoByPageUsingPost(
  body: API.QuestionMarkQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionMarkVO_>(
    "/api/questionMark/list/page/vo",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}
