"use client";
import React, { useState, useEffect } from 'react';
import { Card, List, Typography, Button, Empty, Spin, Tag, Space, message } from 'antd';
import { ClockCircleOutlined, EyeOutlined, RightOutlined } from '@ant-design/icons';
import { listMyUserRecentPracticeVOByPageUsingPost } from '@/src/api/userRecentPracticeController';
import Link from 'next/link';
import './index.css';

const { Title, Text } = Typography;

interface RecentPracticeListProps {
  limit?: number;
  showTitle?: boolean;
}

const RecentPracticeList: React.FC<RecentPracticeListProps> = ({ 
  limit = 10, 
  showTitle = true 
}) => {
  const [recentPractices, setRecentPractices] = useState<API.UserRecentPracticeVO[]>([]);
  const [loading, setLoading] = useState(false);

  // 获取最近练习记录
  const fetchRecentPractices = async () => {
    try {
      setLoading(true);
      const res = await listMyUserRecentPracticeVOByPageUsingPost({
        current: 1,
        pageSize: limit,
      });
      
      if (res.code === 0 && res.data) {
        setRecentPractices(res.data.records || []);
      } else {
        console.error('获取最近练习记录失败:', res);
        message.error('获取最近练习记录失败');
      }
    } catch (error) {
      console.error('获取最近练习记录异常:', error);
      message.error('获取最近练习记录失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecentPractices();
  }, [limit]);

  // 格式化时间
  const formatTime = (timeStr: string) => {
    const time = new Date(timeStr);
    const now = new Date();
    const diff = now.getTime() - time.getTime();
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (minutes < 1) {
      return '刚刚';
    } else if (minutes < 60) {
      return `${minutes}分钟前`;
    } else if (hours < 24) {
      return `${hours}小时前`;
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return time.toLocaleDateString();
    }
  };

  // 获取难度标签颜色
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

  // 获取难度文本
  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '简单';
      case 'medium':
        return '中等';
      case 'hard':
        return '困难';
      default:
        return difficulty;
    }
  };

  if (loading) {
    return (
      <Card className="recent-practice-card">
        {showTitle && <Title level={4}>最近练习</Title>}
        <div className="text-center py-8">
          <Spin size="large" />
        </div>
      </Card>
    );
  }

  if (recentPractices.length === 0) {
    return (
      <Card className="recent-practice-card">
        {showTitle && <Title level={4}>最近练习</Title>}
        <Empty 
          description="暂无练习记录" 
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </Card>
    );
  }

  return (
    <Card className="recent-practice-card">
      {showTitle && (
        <div className="recent-practice-header">
          <Title level={4}>
            <ClockCircleOutlined className="mr-2" />
            最近练习
          </Title>
          <Button 
            type="link" 
            size="small"
            onClick={fetchRecentPractices}
          >
            刷新
          </Button>
        </div>
      )}
      
      <List
        dataSource={recentPractices}
        renderItem={(item) => (
          <List.Item className="recent-practice-item">
            <div className="recent-practice-content">
              <div className="recent-practice-title">
                <Link href={`/question/${item.questionId}`}>
                  <Text strong className="question-title">
                    {item.question?.title || '题目已删除'}
                  </Text>
                </Link>
                {item.question?.isVip === 1 && (
                  <Tag color="gold" size="small">VIP</Tag>
                )}
              </div>
              
              <div className="recent-practice-meta">
                <Space size="small" wrap>
                  <Tag color={getDifficultyColor(item.question?.difficulty || '')} size="small">
                    {getDifficultyText(item.question?.difficulty || '')}
                  </Tag>
                  <Text type="secondary" className="view-time">
                    <ClockCircleOutlined className="mr-1" />
                    {formatTime(item.viewTime || '')}
                  </Text>
                </Space>
              </div>
              
              {item.question?.tags && (
                <div className="recent-practice-tags">
                  {JSON.parse(item.question.tags).slice(0, 3).map((tag: string, index: number) => (
                    <Tag key={index} size="small">{tag}</Tag>
                  ))}
                </div>
              )}
            </div>
            
            <div className="recent-practice-action">
              <Link href={`/question/${item.questionId}`}>
                <Button type="text" size="small" icon={<RightOutlined />}>
                  查看
                </Button>
              </Link>
            </div>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default RecentPracticeList;
