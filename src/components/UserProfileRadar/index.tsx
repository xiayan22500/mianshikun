"use client";
import React, { useState, useEffect } from 'react';
import { Card, Spin, Empty, Tag, Button, Tooltip, message } from 'antd';
import { 
  RadarChartOutlined, 
  ReloadOutlined,
  RocketOutlined
} from '@ant-design/icons';
import { Radar } from '@ant-design/charts';
import { getMyProfileUsingGet, refreshMyProfileUsingPost } from '@/src/api/userProfileController';
import Link from 'next/link';
import './index.css';

interface RadarDataItem {
  name: string;
  value: number;
}

interface UserProfileVO {
  userId?: number;
  totalInterviews?: number;
  passedInterviews?: number;
  pendingInterviews?: number;
  failedInterviews?: number;
  passRate?: number;
  avgScore?: number;
  highestScore?: number;
  techRadar?: RadarDataItem[];
  domainScores?: Record<string, number>;
  recommendedBanks?: string[];
  lastInterviewTime?: string;
  updateTime?: string;
}

const UserProfileRadar: React.FC = () => {
  const [profile, setProfile] = useState<UserProfileVO | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await getMyProfileUsingGet();
      if (res.code === 0 && res.data) {
        setProfile(res.data);
      }
    } catch (e: any) {
      console.error('获取用户画像失败:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await refreshMyProfileUsingPost();
      if (res.code === 0 && res.data) {
        setProfile(res.data);
        message.success('画像已更新');
      }
    } catch (e: any) {
      message.error('刷新失败');
    } finally {
      setRefreshing(false);
    }
  };

  // 准备雷达图数据
  const getRadarData = () => {
    if (!profile?.techRadar || profile.techRadar.length === 0) {
      // 默认数据
      return [
        { name: '技术广度', value: 0 },
        { name: '技术深度', value: 0 },
        { name: '项目经验', value: 0 },
        { name: '沟通表达', value: 0 },
        { name: '逻辑思维', value: 0 },
      ];
    }
    return profile.techRadar;
  };

  // 雷达图配置
  const radarConfig = {
    data: getRadarData(),
    xField: 'name',
    yField: 'value',
    meta: {
      value: {
        min: 0,
        max: 10,
      },
    },
    xAxis: {
      line: null,
      tickLine: null,
      grid: {
        line: {
          style: {
            lineDash: null,
          },
        },
      },
    },
    yAxis: {
      line: null,
      tickLine: null,
      grid: {
        line: {
          type: 'line',
          style: {
            lineDash: null,
          },
        },
      },
    },
    area: {
      style: {
        fillOpacity: 0.3,
      },
    },
    point: {
      size: 3,
    },
    color: '#1677ff',
    height: 200,
  };

  // 获取技术等级
  const getTechLevel = () => {
    const avgScore = profile?.avgScore || 0;
    if (avgScore >= 85) return { level: '专家', color: '#722ed1', icon: '👑' };
    if (avgScore >= 70) return { level: '高级', color: '#1677ff', icon: '🌟' };
    if (avgScore >= 55) return { level: '中级', color: '#52c41a', icon: '💪' };
    return { level: '初级', color: '#faad14', icon: '🌱' };
  };

  const techLevel = getTechLevel();

  // 没有面试记录时的空状态
  if (!loading && (!profile || profile.totalInterviews === 0)) {
    return (
      <Card 
        className="user-profile-radar-card"
        title={
          <span className="card-title">
            <RadarChartOutlined /> 技术能力画像
          </span>
        }
      >
        <Empty 
          description="暂无面试记录，完成模拟面试后生成画像"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Link href="/mock-interview">
            <Button type="primary" icon={<RocketOutlined />}>
              开始模拟面试
            </Button>
          </Link>
        </Empty>
      </Card>
    );
  }

  return (
    <Card 
      className="user-profile-radar-card"
      title={
        <span className="card-title">
          <RadarChartOutlined /> 技术能力画像
        </span>
      }
      extra={
        <Tooltip title="刷新画像">
          <Button 
            type="text" 
            icon={<ReloadOutlined spin={refreshing} />}
            onClick={handleRefresh}
            loading={refreshing}
            size="small"
          />
        </Tooltip>
      }
    >
      <Spin spinning={loading}>
        <div className="profile-content">
          {/* 技术等级 */}
          <div className="tech-level-section">
            <span className="level-icon">{techLevel.icon}</span>
            <Tag color={techLevel.color} className="level-tag">
              {techLevel.level}工程师
            </Tag>
          </div>

          {/* 雷达图 */}
          <div className="radar-chart-wrapper">
            <Radar {...radarConfig} />
          </div>
        </div>
      </Spin>
    </Card>
  );
};

export default UserProfileRadar;
