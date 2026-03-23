import request from '@/src/libs/request';

/**
 * 创建模拟面试（按岗位）
 * @param params
 * @param file
 */
export async function addMockInterviewUsingPost(
  params: { jobPosition: string; workExperience: string },
  file: File,
) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('jobPosition', params.jobPosition);
  formData.append('workExperience', params.workExperience);

  return request<API.BaseResponseLong_>('/api/mock_interview/add', {
    method: 'POST',
    data: formData,
    requestType: 'form',
    timeout: 60000, // 60s，AI 生成首个问题需要时间
  });
}

/**
 * 创建模拟面试（按题库/八股文）
 * @param params
 */
export async function addBankMockInterviewUsingPost(
  params: { questionBank: string; workExperience: string },
) {
  const formData = new FormData();
  formData.append('questionBank', params.questionBank);
  formData.append('workExperience', params.workExperience);

  return request<API.BaseResponseLong_>('/api/mock_interview/add/bank', {
    method: 'POST',
    data: formData,
    requestType: 'form',
    timeout: 60000, // 60s，AI 生成首个问题需要时间
  });
}

/**
 * 模拟面试对话
 * @param body
 */
export async function chatMockInterviewUsingPost(body: API.MockInterviewChatRequest) {
  return request<API.BaseResponseString_>('/api/mock_interview/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    timeout: 60000, // 60s，AI 生成回复需要较长时间
  });
}

/**
 * 结束面试并复盘
 * @param id
 */
export async function completeMockInterviewUsingPost(id: number) {
  return request<API.BaseResponseString_>(`/api/mock_interview/complete/${id}`, {
    method: 'POST',
    timeout: 120000, // 120s
  });
}

/**
 * 根据 id 获取面试详情
 * @param id
 */
export async function getMockInterviewByIdUsingGet(id: number) {
  return request<API.BaseResponseMockInterview_>(`/api/mock_interview/get?id=${id}`, {
    method: 'GET',
  });
}

/**
 * 获取我的面试记录（分页）
 * @param params
 */
export async function listMyMockInterviewsByPageUsingGet(
  params: { current?: number; pageSize?: number },
) {
  return request<API.BaseResponsePageMockInterview_>('/api/mock_interview/my/list/page', {
    method: 'GET',
    params,
  });
}
