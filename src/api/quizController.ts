// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** submitAnswer POST /api/quiz/answer */
export async function submitAnswerUsingPost(
  body: API.QuizAnswerRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseQuizVO_>("/api/quiz/answer", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** getQuizListByQuestionId GET /api/quiz/list/${param0} */
export async function getQuizListByQuestionIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getQuizListByQuestionIdUsingGETParams,
  options?: { [key: string]: any }
) {
  const { questionId: param0, ...queryParams } = params;
  return request<API.BaseResponseListQuizVO_>(`/api/quiz/list/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}
