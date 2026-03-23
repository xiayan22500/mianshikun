import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/src/stores';
import { addUserRecentPracticeUsingPost } from '@/src/api/userRecentPracticeController';

/**
 * 最近练习记录Hook
 */
export const useRecentPractice = () => {
  const loginUser = useSelector((state: RootState) => state.loginUser);
  
  /**
   * 记录用户查看题目
   * @param questionId 题目ID
   */
  const recordQuestionView = useCallback(async (questionId: number) => {
    try {
      console.log('开始记录题目查看:', questionId, '用户:', loginUser.id);
      const result = await addUserRecentPracticeUsingPost({
        questionId,
        userId: loginUser.id
      });
      console.log('记录题目查看成功:', questionId, '结果:', result);
    } catch (error) {
      console.error('记录题目查看失败:', questionId, error);
      // 不抛出错误，避免影响用户体验
    }
  }, [loginUser.id]);

  return {
    recordQuestionView,
  };
};
