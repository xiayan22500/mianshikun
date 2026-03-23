"use client";
import { Card, Tabs, Space, Button, message, Tag } from "antd";
import { EyeOutlined, EyeInvisibleOutlined, HeartOutlined, HeartFilled, CrownOutlined } from "@ant-design/icons";
import Title from "antd/es/typography/Title";
import TagList from "@/src/components/TagList";
import MdViewer from "@/src/components/MdViewer";
import Quiz from "@/src/components/Quiz";
import QuestionMark from "@/src/components/QuestionMark";
import VipGuide from "@/src/components/VipGuide";
import useAddUserSignInRecord from "@/src/hooks/useAddUserSignInRecord";
import { useState, useEffect } from "react";
import { useSelector } from 'react-redux';
import { RootState } from '@/src/stores';
import { 
  addQuestionFavoriteUsingPost, 
  removeQuestionFavoriteUsingPost, 
  isFavoritedUsingGet 
} from "@/src/api/questionController";
import "./index.css";

interface Props {
  question: API.QuestionVO;
}

/**
 * 题目卡片
 * @param props
 * @constructor
 */
const QuestionCard = (props: Props) => {
  const { question } = props;
  const loginUser = useSelector((state: RootState) => state.loginUser);

  // 签到
  useAddUserSignInRecord();

  // 答案显示状态
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);
  
  // 收藏状态
  const [isFavorited, setIsFavorited] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  // 检查用户是否为VIP或管理员
  const isVipOrAdmin = () => {
    return loginUser.userRole === 'vip' || loginUser.userRole === 'admin';
  };

  // 检查是否应该显示VIP内容
  const shouldShowVipContent = () => {
    return !question.isVip || isVipOrAdmin();
  };

  // 检查收藏状态
  useEffect(() => {
    const checkFavoriteStatus = async () => {
      try {
        const res = await isFavoritedUsingGet({ questionId: question.id });
        if (res.code === 0) {
          setIsFavorited(res.data || false);
        }
      } catch (error) {
        console.error("检查收藏状态失败:", error);
      }
    };
    
    checkFavoriteStatus();
  }, [question.id]);

  // 切换收藏状态
  const toggleFavorite = async () => {
    if (favoriteLoading) return;
    
    setFavoriteLoading(true);
    try {
      if (isFavorited) {
        // 取消收藏
        const res = await removeQuestionFavoriteUsingPost({ questionId: question.id });
        if (res.code === 0) {
          setIsFavorited(false);
          message.success("已取消收藏");
        } else {
          message.error(res.message || "取消收藏失败");
        }
      } else {
        // 添加收藏
        const res = await addQuestionFavoriteUsingPost({ questionId: question.id });
        if (res.code === 0) {
          setIsFavorited(true);
          message.success("已添加到收藏");
        } else {
          message.error(res.message || "收藏失败");
        }
      }
    } catch (error: any) {
      message.error("操作失败: " + (error.message || "网络错误"));
    } finally {
      setFavoriteLoading(false);
    }
  };

  const tabItems = [
    {
      key: "answer",
      label: (
        <Space>
          推荐答案
          <Button
            type="text"
            size="small"
            icon={isAnswerVisible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              setIsAnswerVisible(!isAnswerVisible);
            }}
            className="answer-toggle-button"
            style={{ marginLeft: 8 }}
          >
            {isAnswerVisible ? "隐藏" : "显示"}
          </Button>
        </Space>
      ),
      children: (
        <Card>
          {isAnswerVisible ? (
            <div className="answer-content">
              <MdViewer value={question.answer} />
            </div>
          ) : (
            <div 
              className="answer-placeholder"
              style={{ 
                textAlign: 'center', 
                padding: '40px 20px',
                color: '#999',
                fontSize: '16px',
                background: '#fafafa',
                borderRadius: '6px',
                border: '1px dashed #d9d9d9'
              }}
              onClick={() => setIsAnswerVisible(true)}
            >
              <EyeInvisibleOutlined style={{ fontSize: '24px', marginBottom: '8px' }} />
              <div>点击上方&ldquo;显示&rdquo;按钮查看推荐答案</div>
            </div>
          )}
        </Card>
      ),
    },
    {
      key: "quiz",
      label: "测试一下",
      children: <Quiz questionId={question.id} />,
    },
  ];

  return (
    <div className="question-card">
      <Card>
        <div className="question-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <Title level={1} style={{ fontSize: 24, margin: 0 }}>
              {question.title}
            </Title>
            {question.isVip ? (
              <Tag 
                icon={<CrownOutlined />} 
                color="gold"
                style={{ 
                  fontSize: '12px',
                  fontWeight: 'bold',
                  padding: '2px 8px',
                  borderRadius: '12px'
                }}
              >
                VIP
              </Tag>
            ) : (
              <Tag 
                color="default"
                style={{ 
                  fontSize: '12px',
                  fontWeight: 'bold',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  backgroundColor: '#f0f0f0',
                  color: '#666',
                  border: '1px solid #d9d9d9'
                }}
              >
                白嫖党
              </Tag>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <QuestionMark questionId={question.id} />
            <Button
              type="text"
              icon={isFavorited ? <HeartFilled /> : <HeartOutlined />}
              onClick={toggleFavorite}
              loading={favoriteLoading}
              style={{ 
                color: isFavorited ? '#ff4d4f' : '#666',
                fontSize: '18px'
              }}
              title={isFavorited ? '取消收藏' : '添加收藏'}
            />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <TagList tagList={question.tagList} />
          {question.difficulty && (
            <span 
              style={{ 
                padding: '4px 8px', 
                borderRadius: '4px', 
                fontSize: '12px',
                fontWeight: 'bold',
                color: question.difficulty === 'easy' ? '#52c41a' : 
                       question.difficulty === 'medium' ? '#fa8c16' : '#ff4d4f',
                backgroundColor: question.difficulty === 'easy' ? '#f6ffed' : 
                                question.difficulty === 'medium' ? '#fff7e6' : '#fff2f0',
                border: `1px solid ${question.difficulty === 'easy' ? '#b7eb8f' : 
                                        question.difficulty === 'medium' ? '#ffd591' : '#ffccc7'}`
              }}
            >
              {question.difficulty === 'easy' ? '简单' : 
               question.difficulty === 'medium' ? '中等' : '困难'}
            </span>
          )}
          {question.viewCount !== undefined && (
            <span 
              style={{ 
                padding: '4px 8px', 
                borderRadius: '4px', 
                fontSize: '12px',
                color: '#666',
                backgroundColor: '#f5f5f5',
                border: '1px solid #d9d9d9'
              }}
            >
              👁️ {question.viewCount} 次浏览
            </span>
          )}
        </div>
        <div style={{ marginBottom: 16 }} />
        {shouldShowVipContent() ? (
          <MdViewer value={question.content} />
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px 20px',
            color: '#999',
            fontSize: '16px',
            background: '#fafafa',
            borderRadius: '6px',
            border: '1px dashed #d9d9d9'
          }}>
            <CrownOutlined style={{ fontSize: '24px', marginBottom: '8px', color: '#faad14' }} />
            <div>此题目为VIP专享内容</div>
            <div style={{ fontSize: '14px', marginTop: '4px' }}>开通会员即可查看完整内容</div>
          </div>
        )}
      </Card>
      <div style={{ marginBottom: 16 }} />
      {shouldShowVipContent() ? (
        <Tabs 
          defaultActiveKey="answer" 
          items={tabItems}
          className="question-tabs"
        />
      ) : (
        <VipGuide 
          title="开通会员查看完整内容"
          description="此题目为VIP专享内容，开通会员即可查看完整题目和答案"
          buttonText="开通会员"
        />
      )}
    </div>
  );
};

export default QuestionCard;
