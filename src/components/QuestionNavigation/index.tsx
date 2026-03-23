"use client";
import { useState, useEffect } from "react";
import { Button, Space, Typography, message } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { searchQuestionVoByPageUsingPost } from "@/src/api/questionController";
import { useRouter } from "next/navigation";
import "./index.css";

const { Text } = Typography;

interface QuestionNavigationProps {
  currentQuestionId: number;
  currentQuestionTitle: string;
}

const QuestionNavigation = ({ currentQuestionId, currentQuestionTitle }: QuestionNavigationProps) => {
  const [questionList, setQuestionList] = useState<API.QuestionVO[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState("");
  const router = useRouter();

  // 获取所有题目列表（分页获取）
  const fetchQuestionList = async () => {
    try {
      setLoading(true);
      let allQuestions: API.QuestionVO[] = [];
      let current = 1;
      const pageSize = 200; // 每次获取200道题目
      let hasMore = true;

      // 分页获取所有题目
      while (hasMore) {
        try {
          const res = await searchQuestionVoByPageUsingPost({
            current,
            pageSize,
            sortField: "createTime",
            sortOrder: "desc"
          });
          
          if (res.code === 0 && res.data?.records) {
            allQuestions = [...allQuestions, ...res.data.records];
            setLoadingProgress(`正在加载题目... 已获取 ${allQuestions.length} 道`);
            console.log(`第 ${current} 页获取到 ${res.data.records.length} 道题目，累计 ${allQuestions.length} 道`);
            
            // 如果返回的题目数量小于pageSize，说明已经是最后一页
            if (res.data.records.length < pageSize) {
              hasMore = false;
            } else {
              current++;
            }
          } else {
            console.error("获取题目列表失败:", res);
            message.error("获取题目列表失败：" + (res.message || "未知错误"));
            hasMore = false;
          }
        } catch (pageError) {
          console.error(`第 ${current} 页获取失败:`, pageError);
          // 如果某页获取失败，继续尝试下一页
          current++;
          if (current > 10) { // 最多尝试10页，避免无限循环
            hasMore = false;
          }
        }
      }
      
      if (allQuestions.length > 0) {
        setQuestionList(allQuestions);
        // 找到当前题目在列表中的索引
        const index = allQuestions.findIndex(q => q.id === currentQuestionId);
        setCurrentIndex(index);
        console.log(`总共获取到 ${allQuestions.length} 道题目，当前题目索引: ${index}`);
      } else {
        message.error("未获取到任何题目");
      }
    } catch (error) {
      console.error("获取题目列表失败:", error);
      message.error("获取题目列表失败: " + (error.message || "网络错误"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 如果已经有题目列表且当前题目在其中，不需要重新加载
    if (questionList.length > 0) {
      const index = questionList.findIndex(q => q.id === currentQuestionId);
      if (index !== -1) {
        setCurrentIndex(index);
        setLoading(false);
        return;
      }
    }
    fetchQuestionList();
  }, [currentQuestionId]);

  // 上一题
  const goToPrevious = () => {
    if (currentIndex > 0) {
      const prevQuestion = questionList[currentIndex - 1];
      router.push(`/question/${prevQuestion.id}`);
    }
  };

  // 下一题
  const goToNext = () => {
    if (currentIndex < questionList.length - 1) {
      const nextQuestion = questionList[currentIndex + 1];
      router.push(`/question/${nextQuestion.id}`);
    }
  };

  if (loading) {
    return (
      <div className="question-navigation">
        <div className="navigation-info">
          <Text type="secondary">{loadingProgress || "加载中..."}</Text>
        </div>
      </div>
    );
  }

  if (questionList.length === 0) {
    return (
      <div className="question-navigation">
        <div className="navigation-info">
          <Text type="secondary">暂无题目</Text>
        </div>
      </div>
    );
  }

  if (currentIndex === -1) {
    return (
      <div className="question-navigation">
        <div className="navigation-info">
          <Text type="secondary">题目未找到</Text>
        </div>
      </div>
    );
  }

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questionList.length - 1;

  return (
    <div className="question-navigation">
      <div className="navigation-left">
        <Button 
          icon={<LeftOutlined />}
          onClick={goToPrevious}
          disabled={isFirst}
          size="large"
        >
          上一题
        </Button>
      </div>
      
      <div className="navigation-center">
        <div className="navigation-info">
          <Text type="secondary">
            题目 {currentIndex + 1} / {questionList.length}
          </Text>
        </div>
        <div className="navigation-title">
          <Text ellipsis={{ tooltip: currentQuestionTitle }}>
            {currentQuestionTitle}
          </Text>
        </div>
      </div>

      <div className="navigation-right">
        <Button 
          icon={<RightOutlined />}
          onClick={goToNext}
          disabled={isLast}
          size="large"
          type="primary"
        >
          下一题
        </Button>
      </div>
    </div>
  );
};

export default QuestionNavigation;