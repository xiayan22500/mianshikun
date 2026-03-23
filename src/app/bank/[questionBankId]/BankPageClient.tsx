"use client";
import { useEffect, useState } from "react";
import { getQuestionBankVoByIdUsingGet } from "@/src/api/questionBankController";
import QuestionList from "@/src/components/QuestionList";

interface Props {
  questionBankId: string;
  initialQuestionList: API.QuestionVO[];
  initialTotal: number;
}

/**
 * 题库页面客户端组件
 * 用于实时更新题目标记状态
 */
export default function BankPageClient({ questionBankId, initialQuestionList, initialTotal }: Props) {
  const [questionList, setQuestionList] = useState<API.QuestionVO[]>(initialQuestionList);
  const [total, setTotal] = useState<number>(initialTotal);
  const [loading, setLoading] = useState(false);

  // 刷新题目列表
  const refreshQuestionList = async () => {
    setLoading(true);
    try {
      const res = await getQuestionBankVoByIdUsingGet({
        id: questionBankId,
        needQueryQuestionList: true,
        pageSize: 200,
      });
      if (res.data?.questionPage) {
        setQuestionList(res.data.questionPage.records || []);
        setTotal(res.data.questionPage.total || 0);
      }
    } catch (error) {
      console.error("刷新题目列表失败:", error);
    } finally {
      setLoading(false);
    }
  };

  // 监听页面可见性变化，当用户从题目页面返回时刷新数据
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        refreshQuestionList();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    
    // 监听storage变化，当标记状态改变时刷新数据
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "questionMarkUpdated") {
        refreshQuestionList();
        // 清除标记，避免重复刷新
        localStorage.removeItem("questionMarkUpdated");
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [questionBankId]);

  return (
    <QuestionList
      questionBankId={questionBankId}
      questionList={questionList}
      cardTitle={`题目列表（${total}）`}
      loading={loading}
      onRefresh={refreshQuestionList}
    />
  );
}
