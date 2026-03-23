import request from '@/src/libs/request';

/**
 * 题目推荐相关API
 */

/**
 * 获取用户推荐题目
 * @param limit 推荐数量限制
 */
export async function getUserRecommendationsUsingGet(limit?: number) {
  return request<API.QuestionRecommendationVO[]>('/api/question/recommendation/user', {
    method: 'GET',
    params: {
      limit,
    },
  });
}

/**
 * 刷新用户推荐缓存
 */
export async function refreshUserRecommendationsUsingPost() {
  return request<boolean>('/api/question/recommendation/refresh', {
    method: 'POST',
  });
}

/**
 * 基于协同过滤的推荐
 * @param limit 推荐数量限制
 */
export async function getCollaborativeRecommendationsUsingGet(limit?: number) {
  return request<API.QuestionRecommendationVO[]>('/api/question/recommendation/collaborative', {
    method: 'GET',
    params: {
      limit,
    },
  });
}

/**
 * 基于内容过滤的推荐
 * @param limit 推荐数量限制
 */
export async function getContentBasedRecommendationsUsingGet(limit?: number) {
  return request<API.QuestionRecommendationVO[]>('/api/question/recommendation/content', {
    method: 'GET',
    params: {
      limit,
    },
  });
}

/**
 * 混合推荐算法
 * @param limit 推荐数量限制
 */
export async function getHybridRecommendationsUsingGet(limit?: number) {
  return request<API.QuestionRecommendationVO[]>('/api/question/recommendation/hybrid', {
    method: 'GET',
    params: {
      limit,
    },
  });
}
