"use client";
import React, { useState, useEffect } from 'react';
import { Card, List, Typography, Spin, message, Badge, Tooltip } from 'antd';
import { FireOutlined, TrophyOutlined, RiseOutlined, EyeOutlined } from '@ant-design/icons';
import { getHotQuestionsUsingGet } from '@/src/api/questionController';
import Link from 'next/link';
import './index.css';

const { Title, Text } = Typography;

interface HotQuestionsListProps {
  limit?: number;
}

const HotQuestionsList: React.FC<HotQuestionsListProps> = ({ limit = 10 }) => {
  const [hotQuestions, setHotQuestions] = useState<API.QuestionVO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHotQuestions();
  }, [limit]);

  const fetchHotQuestions = async () => {
    try {
      setLoading(true);
      const res = await getHotQuestionsUsingGet({ limit });
      if (res.data) {
        setHotQuestions(res.data);
      }
    } catch (error: any) {
      console.error('获取热门题目失败:', error);
      message.error('获取热门题目失败');
    } finally {
      setLoading(false);
    }
  };

  const truncateTitle = (title: string, maxLength: number = 20) => {
    if (title.length <= maxLength) return title;
    return title.substring(0, maxLength) + '...';
  };

  /**
   * 获取排名图标配置
   */
  const getRankConfig = (index: number) => {
    const configs = [
      { icon: <TrophyOutlined />, color: '#ffd700', bg: 'linear-gradient(135deg, #fff9e6 0%, #fff3cd 100%)', border: '#ffd700' },
      { icon: <TrophyOutlined />, color: '#c0c0c0', bg: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)', border: '#c0c0c0' },
      { icon: <TrophyOutlined />, color: '#cd7f32', bg: 'linear-gradient(135deg, #fff4e6 0%, #ffe8cc 100%)', border: '#cd7f32' },
    ];
    return index < 3 ? configs[index] : null;
  };

  /**
   * 计算热度值
   */
  const getHeatValue = (viewCount: number | undefined, index: number) => {
    const base = viewCount || 0;
    const heat = Math.floor(base / 10) + (10 - index) * 5;
    return Math.max(heat, 10);
  };

  return (
    <Card 
      className="hot-questions-card"
      title={
        <div className="hot-questions-header">
          <div className="hot-questions-title">
            <div className="title-icon">
              <FireOutlined />
            </div>
            <span>热门题目榜</span>
          </div>
          <div className="hot-questions-badge">
            <RiseOutlined /> 实时更新
          </div>
        </div>
      }
      bordered={false}
    >
      <Spin spinning={loading}>
        <List
          dataSource={hotQuestions}
          renderItem={(question, index) => {
            const rankConfig = getRankConfig(index);
            const heatValue = getHeatValue(question.viewCount, index);
            const isTop3 = index < 3;
            
            return (
              <List.Item className={`hot-question-item ${isTop3 ? 'top-3' : ''}`}>
                <div className="hot-question-content">
                  {/* 排名图标 */}
                  <div className="hot-question-rank">
                    {isTop3 ? (
                      <div 
                        className={`rank-badge rank-${index + 1}`}
                        style={{ 
                          background: rankConfig?.bg,
                          borderColor: rankConfig?.border
                        }}
                      >
                        <span style={{ color: rankConfig?.color }}>
                          {rankConfig?.icon}
                        </span>
                      </div>
                    ) : (
                      <span className="rank-number">
                        {index + 1}
                      </span>
                    )}
                  </div>
                  
                  {/* 题目信息 */}
                  <div className="hot-question-info">
                    <Link href={`/question/${question.id}`} className="hot-question-link">
                      <Text className={`hot-question-title ${isTop3 ? 'top-title' : ''}`}>
                        {truncateTitle(question.title || '', 18)}
                      </Text>
                    </Link>
                    <div className="hot-question-meta">
                      <Tooltip title="浏览次数">
                        <span className="meta-item">
                          <EyeOutlined /> {question.viewCount || 0}
                        </span>
                      </Tooltip>
                    </div>
                  </div>
                  
                  {/* 热度值 */}
                  <div className="hot-question-heat">
                    <Tooltip title="热度指数">
                      <div className={`heat-badge ${isTop3 ? 'heat-hot' : ''}`}>
                        <FireOutlined />
                        <span>{heatValue}</span>
                      </div>
                    </Tooltip>
                  </div>
                </div>
              </List.Item>
            );
          }}
        />
      </Spin>
    </Card>
  );
};

export default HotQuestionsList;
