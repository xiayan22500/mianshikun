import request from '@/src/libs/request';

/**
 * 获取当前用户画像
 */
export async function getMyProfileUsingGet() {
  return request<API.BaseResponseUserProfileVO>('/api/user/profile/my', {
    method: 'GET',
  });
}

/**
 * 获取指定用户画像
 */
export async function getUserProfileUsingGet(params: { userId: number }) {
  return request<API.BaseResponseUserProfileVO>('/api/user/profile/get', {
    method: 'GET',
    params,
  });
}

/**
 * 刷新当前用户画像
 */
export async function refreshMyProfileUsingPost() {
  return request<API.BaseResponseUserProfileVO>('/api/user/profile/refresh', {
    method: 'POST',
  });
}
