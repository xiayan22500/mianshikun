'use client';

import { PageContainer } from '@ant-design/pro-components';
import { List, Card, Tag, Space, message } from 'antd';
import React, { useEffect, useState } from 'react';
import { listMyMockInterviewsByPageUsingGet } from '@/src/api/mockInterview';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

/**
 * 面试状态映射
 */
const STATUS_MAP = {
  0: { color: 'blue', text: '进行中' },
  1: { color: 'orange', text: '生成报告中' },
  2: { color: 'green', text: '已结束' },
};

/**
 * 面试类型映射
 */
const INTERVIEW_TYPE_MAP: Record<string, { color: string; text: string }> = {
  position: { color: 'purple', text: '岗位面试' },
  bank: { color: 'cyan', text: '题库面试' },
};

/**
 * 我的模拟面试记录页面
 */
const MyMockInterviewPage: React.FC = () => {
  const [data, setData] = useState<API.MockInterview[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const router = useRouter();

  const loadData = async (page = 1) => {
    setLoading(true);
    try {
      const res = await listMyMockInterviewsByPageUsingGet({
        current: page,
        pageSize: 10,
      });
      if (res.code === 0 && res.data) {
        setData(res.data.records || []);
        setTotal(res.data.total || 0);
        setCurrent(page);
      } else {
        message.error('加载失败，' + res.message);
      }
    } catch (error: any) {
      message.error('加载失败，' + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  /**
   * 获取面试标题显示
   */
  const getInterviewTitle = (item: API.MockInterview) => {
    if (item.interviewType === 'bank' && item.questionBank) {
      return `${item.questionBank} 八股文面试`;
    }
    return item.jobPosition || '模拟面试';
  };

  /**
   * 获取面试描述
   */
  const getInterviewDescription = (item: API.MockInterview) => {
    const parts = [`工作经验：${item.workExperience}`];
    if (item.createTime) {
      parts.push(`创建时间：${item.createTime}`);
    }
    return parts.join(' | ');
  };

  return (
    <PageContainer title="我的面试记录">
      <Card>
        <List
          loading={loading}
          dataSource={data}
          pagination={{
            current,
            pageSize: 10,
            total,
            onChange: (page) => loadData(page),
          }}
          renderItem={(item) => {
            const interviewType = item.interviewType || 'position';
            const typeInfo = INTERVIEW_TYPE_MAP[interviewType] || INTERVIEW_TYPE_MAP.position;
            const statusInfo = STATUS_MAP[item.status as keyof typeof STATUS_MAP];

            return (
              <List.Item
                actions={[
                  <Link key="detail" href={`/mock-interview/${item.id}`}>
                    {item.status === 2 ? '查看报告' : '继续面试'}
                  </Link>,
                ]}
              >
                <List.Item.Meta
                  title={
                    <Link href={`/mock-interview/${item.id}`}>
                      {getInterviewTitle(item)}
                    </Link>
                  }
                  description={getInterviewDescription(item)}
                />
                <Space style={{ marginRight: 20 }}>
                  <Tag color={typeInfo.color}>{typeInfo.text}</Tag>
                  {statusInfo && <Tag color={statusInfo.color}>{statusInfo.text}</Tag>}
                </Space>
              </List.Item>
            );
          }}
        />
      </Card>
    </PageContainer>
  );
};

export default MyMockInterviewPage;
