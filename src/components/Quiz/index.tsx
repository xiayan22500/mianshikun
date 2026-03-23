"use client";
import { useState, useEffect } from "react";
import { Radio, Button, Space, Typography, message, Spin, Result } from "antd";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import { getQuizListByQuestionIdUsingGet, submitAnswerUsingPost } from "@/src/api/quizController";
import "./index.css";

const { Title, Text } = Typography;

interface QuizItem {
  id: number;
  questionId: number;
  title: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: string;
}

interface QuizProps {
  questionId: number;
}

const Quiz = ({ questionId }: QuizProps) => {
  const [quizList, setQuizList] = useState<QuizItem[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);

  // 获取测验题目列表
  const fetchQuizList = async () => {
    try {
      setLoading(true);
      const res = await getQuizListByQuestionIdUsingGet({ questionId });
      if (res.code === 0) {
        setQuizList(res.data || []);
        setStartTime(Date.now());
      } else {
        message.error("获取测验题目失败：" + res.message);
      }
    } catch (error) {
      message.error("获取测验题目失败");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizList();
  }, [questionId]);

  // 处理答案选择
  const handleAnswerChange = (quizId: number, answer: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [quizId]: answer
    }));
  };

  // 提交所有答案
  const submitAllAnswers = async () => {
    try {
      setSubmitting(true);
      const answerTime = Math.floor((Date.now() - startTime) / 1000);
      
      // 提交所有答案
      const submitPromises = Object.entries(selectedAnswers).map(([quizId, answer]) =>
        submitAnswerUsingPost({
          quizId: parseInt(quizId),
          userAnswer: answer,
          answerTime: Math.floor(answerTime / quizList.length) // 平均分配时间
        })
      );
      
      await Promise.all(submitPromises);
      setIsSubmitted(true);
      setShowResults(true);
      message.success("所有答案已提交");
    } catch (error) {
      message.error("提交答案失败");
    } finally {
      setSubmitting(false);
    }
  };

  // 重新开始
  const restart = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setIsSubmitted(false);
    setStartTime(Date.now());
  };

  if (loading) {
    return (
      <div className="quiz-loading">
        <Spin size="large" />
        <Text>加载测验题目中...</Text>
      </div>
    );
  }

  if (quizList.length === 0) {
    return (
      <Result
        status="info"
        title="暂无测验题目"
        subTitle="该题目还没有相关的测验题目，请稍后再试"
      />
    );
  }

  if (showResults) {
    const correctCount = quizList.filter(quiz => 
      selectedAnswers[quiz.id] === quiz.correctAnswer
    ).length;
    const totalCount = quizList.length;
    
    return (
      <div className="quiz-results">
        <div className="results-header">
          <Title level={2}>测验完成！</Title>
          <Text type="secondary">您已完成所有测验题目</Text>
        </div>
        <div className="results-stats">
          <div className="stat-item">
            <Text strong>总题数：</Text>
            <Text>{totalCount}</Text>
          </div>
          <div className="stat-item">
            <Text strong>答对题数：</Text>
            <Text>{correctCount}</Text>
          </div>
          <div className="stat-item">
            <Text strong>正确率：</Text>
            <Text>{totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0}%</Text>
          </div>
        </div>
        <Space>
          <Button onClick={() => setShowResults(false)}>
            查看答题详情
          </Button>
        </Space>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <Title level={3}>测验题目</Title>
        <div className="quiz-meta">
          <Text type="secondary">共 {quizList.length} 题</Text>
        </div>
      </div>

      <div className="quiz-content">
        {quizList.map((quiz, index) => {
          const selectedAnswer = selectedAnswers[quiz.id];
          const isCorrect = selectedAnswer === quiz.correctAnswer;
          
          return (
            <div key={quiz.id} className="quiz-item">
              <div className="quiz-question">
                <Title level={4}>
                  {index + 1}. {quiz.title}
                </Title>
              </div>

              <Radio.Group
                value={selectedAnswer}
                onChange={(e) => handleAnswerChange(quiz.id, e.target.value)}
                disabled={isSubmitted}
                className="quiz-options"
              >
                <Space direction="vertical" size="small" style={{ width: "100%" }}>
                  {quiz.options.map((option, optionIndex) => (
                    <Radio
                      key={optionIndex}
                      value={optionIndex}
                      className={`quiz-option ${isSubmitted && optionIndex === quiz.correctAnswer ? 'correct' : ''} ${isSubmitted && optionIndex === selectedAnswer && optionIndex !== quiz.correctAnswer ? 'incorrect' : ''}`}
                    >
                      <span className="option-label">{String.fromCharCode(65 + optionIndex)}.</span>
                      <span className="option-text">{option}</span>
                      {isSubmitted && optionIndex === quiz.correctAnswer && (
                        <CheckCircleOutlined className="correct-icon" />
                      )}
                      {isSubmitted && optionIndex === selectedAnswer && optionIndex !== quiz.correctAnswer && (
                        <CloseCircleOutlined className="incorrect-icon" />
                      )}
                    </Radio>
                  ))}
                </Space>
              </Radio.Group>

              {isSubmitted && quiz.explanation && (
                <div className="quiz-explanation">
                  <Title level={5}>答案解析：</Title>
                  <Text>{quiz.explanation}</Text>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isSubmitted ? (
        <div className="quiz-actions">
          <Button 
            type="primary" 
            size="large"
            onClick={submitAllAnswers}
            disabled={Object.keys(selectedAnswers).length !== quizList.length || submitting}
            loading={submitting}
          >
            {submitting ? "提交中..." : "提交答案"}
          </Button>
        </div>
      ) : (
        <div className="quiz-submitted-actions">
          <div className="quiz-submitted-info">
            <Text type="success" style={{ fontSize: 16, fontWeight: 500 }}>
              ✓ 已提交，请查看上方答案结果
            </Text>
            <Button 
              type="primary" 
              size="large"
              onClick={restart}
            >
              重新答题
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;
