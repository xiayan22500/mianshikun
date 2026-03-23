import React, { useState, useEffect } from 'react';
import { Card, List, Tag, Button, Tooltip, Spin, message, Space, Typography } from 'antd';
import { 
  EyeOutlined, 
  StarOutlined, 
  ClockCircleOutlined, 
  ThunderboltOutlined,
  ReloadOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import { getUserRecommendationsUsingGet, refreshUserRecommendationsUsingPost } from '@/src/api/questionRecommendationController';
import './index.css';

const { Text, Title } = Typography;

interface QuestionRecommendationListProps {
  limit?: number;
  showTitle?: boolean;
  showRefresh?: boolean;
}

const QuestionRecommendationList: React.FC<QuestionRecommendationListProps> = ({
  limit = 10,
  showTitle = true,
  showRefresh = true
}) => {
  const [recommendations, setRecommendations] = useState<API.QuestionRecommendationVO[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const res = await getUserRecommendationsUsingGet(limit);
      console.log('推荐API响应:', res);
      if (res.code === 0 && res.data) {
        setRecommendations(res.data);
      } else {
        console.error('推荐API错误:', res);
        message.error(`获取推荐题目失败: ${res.message || '未知错误'}`);
      }
    } catch (error) {
      console.error('获取推荐题目失败:', error);
      message.error(`获取推荐题目失败: ${error.message || '网络错误'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await refreshUserRecommendationsUsingPost();
      if (res.code === 0 && res.data) {
        message.success('推荐已刷新');
        await fetchRecommendations();
      } else {
        message.error('刷新推荐失败');
      }
    } catch (error) {
      console.error('刷新推荐失败:', error);
      message.error('刷新推荐失败');
    } finally {
      setRefreshing(false);
    }
  };

  const handleQuestionClick = (questionId: number) => {
    console.log('点击题目，questionId:', questionId);
    if (!questionId) {
      console.error('题目ID为空，无法跳转');
      message.error('题目ID为空，无法跳转');
      return;
    }
    window.location.href = `/question/${questionId}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'green';
      case 'medium':
        return 'orange';
      case 'hard':
        return 'red';
      default:
        return 'default';
    }
  };

  const getAlgorithmIcon = (algorithm: string) => {
    switch (algorithm) {
      case 'collaborative_filtering':
        return <StarOutlined style={{ color: '#1890ff' }} />;
      case 'content_based':
        return <InfoCircleOutlined style={{ color: '#52c41a' }} />;
      case 'hybrid':
        return <ThunderboltOutlined style={{ color: '#722ed1' }} />;
      case 'popular':
        return <EyeOutlined style={{ color: '#fa8c16' }} />;
      default:
        return <ClockCircleOutlined style={{ color: '#666' }} />;
    }
  };

  const getAlgorithmText = (algorithm: string) => {
    switch (algorithm) {
      case 'collaborative_filtering':
        return '协同过滤';
      case 'content_based':
        return '内容过滤';
      case 'hybrid':
        return '混合推荐';
      case 'popular':
        return '热门推荐';
      default:
        return '智能推荐';
    }
  };

  const formatScore = (score: number) => {
    // 确保分数在0-1之间，然后转换为百分比
    const normalizedScore = Math.max(0, Math.min(1, score));
    return (normalizedScore * 100).toFixed(1) + '%';
  };

  useEffect(() => {
    fetchRecommendations();
  }, [limit]);

  return (
    <Card 
      title={showTitle ? "智能推荐" : null}
      extra={
        showRefresh ? (
          <Button 
            icon={<ReloadOutlined />} 
            loading={refreshing}
            onClick={handleRefresh}
            size="small"
          >
            刷新推荐
          </Button>
        ) : null
      }
      className="question-recommendation-card"
    >
      <Spin spinning={loading}>
        {recommendations.length === 0 ? (
          <div className="empty-recommendations">
            <Text type="secondary">暂无推荐题目，请先练习一些题目</Text>
          </div>
        ) : (
          <List
            dataSource={recommendations}
            renderItem={(item) => {
              console.log('渲染推荐项:', item);
              console.log('推荐分数:', item.score, '格式化后:', formatScore(item.score || 0));
              return (
                <List.Item
                  className="recommendation-item"
                  onClick={() => handleQuestionClick(item.questionId!)}
                >
                <div className="recommendation-content">
                  <div className="question-header">
                    <Title level={5} className="question-title">
                      {item.title}
                    </Title>
                    <div className="question-meta">
                      <Space size="small">
                        <Tag color={getDifficultyColor(item.difficulty!)}>
                          {item.difficulty}
                        </Tag>
                        {item.isVip === 1 && (
                          <Tag color="gold">VIP</Tag>
                        )}
                        <Tooltip title={item.reason}>
                          {getAlgorithmIcon(item.algorithm!)}
                        </Tooltip>
                        <Text type="secondary" className="algorithm-text">
                          {getAlgorithmText(item.algorithm!)}
                        </Text>
                      </Space>
                    </div>
                  </div>
                  
                  <div className="question-content">
                    <Text ellipsis={{ rows: 2 }} className="question-description">
                      {item.content}
                    </Text>
                  </div>
                  
                  <div className="question-footer">
                    <Space size="middle">
                      <Space size="small">
                        <EyeOutlined />
                        <Text type="secondary">{item.viewCount || 0}</Text>
                      </Space>
                      
                      {item.tags && (
                        <Space size="small">
                          {item.tags.split(',').slice(0, 3).map((tag, index) => (
                            <Tag key={index} size="small">
                              {tag.trim()}
                            </Tag>
                          ))}
                        </Space>
                      )}
                      
                      <div className="recommendation-score">
                        <Text type="secondary" className="score-text">
                          推荐度: {formatScore(item.score || 0)}
                        </Text>
                      </div>
                    </Space>
                  </div>
                </div>
              </List.Item>
              );
            }}
          />
        )}
      </Spin>
    </Card>
  );
};

export default QuestionRecommendationList;
