// @ts-ignore
/* eslint-disable */
import request from "@/src/libs/request";

/** addComment POST /api/question/comment/add */
export async function addCommentUsingPost(
  body: API.CommentAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/question/comment/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** listCommentVOByPage POST /api/question/comment/list/page/vo */
export async function listCommentVOByPageUsingPost(
  body: API.CommentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionCommentVO_>("/api/question/comment/list/page/vo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** getCommentTree GET /api/question/comment/tree/{questionId} */
export async function getCommentTreeUsingGet(
  params: { questionId: number; sortType?: string },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseListQuestionCommentVO_>(`/api/question/comment/tree/${params.questionId}`, {
    method: "GET",
    params: {
      sortType: params.sortType,
    },
    ...(options || {}),
  });
}

/** likeComment POST /api/question/comment/like/{commentId} */
export async function likeCommentUsingPost(
  params: { commentId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/comment/like/${params.commentId}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** unlikeComment POST /api/question/comment/unlike/{commentId} */
export async function unlikeCommentUsingPost(
  params: { commentId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/comment/unlike/${params.commentId}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** collectComment POST /api/question/comment/collect/{commentId} */
export async function collectCommentUsingPost(
  params: { commentId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/comment/collect/${params.commentId}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** uncollectComment POST /api/question/comment/uncollect/{commentId} */
export async function uncollectCommentUsingPost(
  params: { commentId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/comment/uncollect/${params.commentId}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** getMyComments POST /api/question/comment/my/list/page/vo */
export async function getMyCommentsUsingPost(
  body: API.CommentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionCommentVO_>("/api/question/comment/my/list/page/vo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** getMyCollectedComments POST /api/question/comment/my/collected/list/page/vo */
export async function getMyCollectedCommentsUsingPost(
  body: API.CommentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionCommentVO_>("/api/question/comment/my/collected/list/page/vo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** deleteComment POST /api/question/comment/delete/{commentId} */
export async function deleteCommentUsingPost(
  params: { commentId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/comment/delete/${params.commentId}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** deleteMyComment POST /api/question/comment/user/delete/{commentId} */
export async function deleteMyCommentUsingPost(
  params: { commentId: number },
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(`/api/question/comment/user/delete/${params.commentId}`, {
    method: "POST",
    ...(options || {}),
  });
}

/** getCommentListForAdmin POST /api/question/comment/admin/list/page/vo */
export async function getCommentListForAdminUsingPost(
  body: API.CommentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestionCommentVO_>("/api/question/comment/admin/list/page/vo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
