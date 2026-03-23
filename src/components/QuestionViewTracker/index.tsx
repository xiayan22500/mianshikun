"use client";
import { useEffect } from "react";
import { incrementViewCountUsingPost } from "@/src/api/questionController";

interface QuestionViewTrackerProps {
  questionId: number;
}

/**
 * 题目浏览量追踪组件
 * 在组件挂载时自动增加题目浏览量
 */
const QuestionViewTracker = ({ questionId }: QuestionViewTrackerProps) => {
  useEffect(() => {
    const trackView = async () => {
      try {
        await incrementViewCountUsingPost({ id: questionId });
        console.log(`题目 ${questionId} 浏览量已增加`);
      } catch (error) {
        console.error("增加浏览量失败:", error);
      }
    };

    // 延迟500ms执行，避免影响页面加载速度
    const timer = setTimeout(trackView, 500);
    
    return () => clearTimeout(timer);
  }, [questionId]);

  // 这个组件不渲染任何内容
  return null;
};

export default QuestionViewTracker;
