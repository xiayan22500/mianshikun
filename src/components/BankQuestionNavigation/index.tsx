"use client";
import { Button, Space, Typography } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import "./index.css";

const { Text } = Typography;

interface BankQuestionNavigationProps {
  questionBankId: string;
  questionList: API.QuestionVO[];
  currentQuestionId: string;
  currentQuestionTitle: string;
}

const BankQuestionNavigation = ({ 
  questionBankId, 
  questionList, 
  currentQuestionId, 
  currentQuestionTitle 
}: BankQuestionNavigationProps) => {
  const router = useRouter();

  // 找到当前题目在列表中的索引
  const currentIndex = questionList.findIndex(q => q.id === currentQuestionId);
  
  // 上一题
  const goToPrevious = () => {
    if (currentIndex > 0) {
      const prevQuestion = questionList[currentIndex - 1];
      router.push(`/bank/${questionBankId}/question/${prevQuestion.id}`);
    }
  };

  // 下一题
  const goToNext = () => {
    if (currentIndex < questionList.length - 1) {
      const nextQuestion = questionList[currentIndex + 1];
      router.push(`/bank/${questionBankId}/question/${nextQuestion.id}`);
    }
  };

  if (questionList.length === 0) {
    return (
      <div className="bank-question-navigation">
        <div className="navigation-info">
          <Text type="secondary">题库暂无题目</Text>
        </div>
      </div>
    );
  }

  if (currentIndex === -1) {
    return (
      <div className="bank-question-navigation">
        <div className="navigation-info">
          <Text type="secondary">题目未找到</Text>
        </div>
      </div>
    );
  }

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questionList.length - 1;

  return (
    <div className="bank-question-navigation">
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

export default BankQuestionNavigation;
