// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** addQuestion POST /api/question/add */
export async function addQuestionUsingPost(
  body: API.QuestionAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/question/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** deleteQuestion POST /api/question/delete */
export async function deleteQuestionUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/question/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** batchDeleteQuestions POST /api/question/delete/batch */
export async function batchDeleteQuestionsUsingPost(
  body: API.QuestionBatchDeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/question/delete/batch", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** editQuestion POST /api/question/edit */
export async function editQuestionUsingPost(
  body: API.QuestionEditRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/question/edit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** getQuestionVOById GET /api/question/get/vo */
export async function getQuestionVoByIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getQuestionVOByIdUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseQuestionVO_>("/api/question/get/vo", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** listQuestionByPage POST /api/question/list/page */
export async function listQuestionByPageUsingPost(
  body: API.QuestionQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestion_>("/api/question/list/page", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** listQuestionVOByPage POST /api/question/list/page/vo */
export async function listQuestionVoByPageUsingPost(
  body: API.QuestionQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionVO_>(
    "/api/question/list/page/vo",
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

/** listQuestionVOByPageSentinel POST /api/question/list/page/vo/sentinel */
export async function listQuestionVoByPageSentinelUsingPost(
  body: API.QuestionQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionVO_>(
    "/api/question/list/page/vo/sentinel",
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

/** listMyQuestionVOByPage POST /api/question/my/list/page/vo */
export async function listMyQuestionVoByPageUsingPost(
  body: API.QuestionQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionVO_>(
    "/api/question/my/list/page/vo",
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

/** searchQuestionVOByPage POST /api/question/search/page/vo */
export async function searchQuestionVoByPageUsingPost(
  body: API.QuestionQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionVO_>(
    "/api/question/search/page/vo",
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

/** updateQuestion POST /api/question/update */
export async function updateQuestionUsingPost(
  body: API.QuestionUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/question/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** incrementViewCount POST /api/question/increment-view/{id} */
export async function incrementViewCountUsingPost(
  params: { id: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/increment-view/${params.id}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** addQuestionFavorite POST /api/question/favorite/add/{questionId} */
export async function addQuestionFavoriteUsingPost(
  params: { questionId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/favorite/add/${params.questionId}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** removeQuestionFavorite POST /api/question/favorite/remove/{questionId} */
export async function removeQuestionFavoriteUsingPost(
  params: { questionId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/favorite/remove/${params.questionId}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** isFavorited GET /api/question/favorite/check/{questionId} */
export async function isFavoritedUsingGet(
  params: { questionId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/favorite/check/${params.questionId}`, {
    method: "GET",
    ...(options || {}),
  });
}

/** getMyFavorites GET /api/question/favorite/my */
export async function getMyFavoritesUsingGet(
  params: { current?: number; pageSize?: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionMarkVO_>("/api/question/favorite/my", {
    method: "GET",
    params: {
      current: params.current,
      pageSize: params.pageSize,
    },
    ...(options || {}),
  });
}

/** getHotQuestions GET /api/question/hot */
export async function getHotQuestionsUsingGet(
  params: { limit?: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseListQuestionVO_>("/api/question/hot", {
    method: "GET",
    params: {
      limit: params.limit,
    },
    ...(options || {}),
  });
}
