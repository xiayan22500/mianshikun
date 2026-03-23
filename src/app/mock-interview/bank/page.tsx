'use client';

import { PageContainer } from '@ant-design/pro-components';
import { Button, Card, Col, Row, Select, Space, message } from 'antd';
import React, { useState } from 'react';
import { addBankMockInterviewUsingPost } from '@/src/api/mockInterview';
import { useRouter } from 'next/navigation';
import {
  DatabaseOutlined,
  CloudOutlined,
  ThunderboltOutlined,
  CodeOutlined,
  RocketOutlined,
  CoffeeOutlined,
  SyncOutlined,
  MessageOutlined,
  SettingOutlined,
  Html5Outlined,
} from '@ant-design/icons';

/**
 * 题库配置
 */
const QUESTION_BANKS = [
  { label: 'MySQL', value: 'MySQL', icon: <DatabaseOutlined />, color: '#1890ff' },
  { label: 'Redis', value: 'Redis', icon: <ThunderboltOutlined />, color: '#f5222d' },
  { label: 'RabbitMQ', value: 'RabbitMQ', icon: <MessageOutlined />, color: '#fa8c16' },
  { label: 'Kafka', value: 'Kafka', icon: <CloudOutlined />, color: '#722ed1' },
  { label: 'Spring', value: 'Spring', icon: <SettingOutlined />, color: '#52c41a' },
  { label: 'SpringBoot', value: 'SpringBoot', icon: <RocketOutlined />, color: '#13c2c2' },
  { label: 'SpringCloud', value: 'SpringCloud', icon: <CloudOutlined />, color: '#2f54eb' },
  { label: 'JVM', value: 'JVM', icon: <CoffeeOutlined />, color: '#eb2f96' },
  { label: 'JUC', value: 'JUC', icon: <SyncOutlined />, color: '#faad14' },
  { label: 'Java基础', value: 'Java基础', icon: <CodeOutlined />, color: '#1890ff' },
  { label: 'Vue基础', value: 'Vue基础', icon: <Html5Outlined />, color: '#42b883' },
];

/**
 * 工作经验选项
 */
const WORK_EXPERIENCE_OPTIONS = [
  { label: '应届生', value: '应届生' },
  { label: '1-3年', value: '1-3年' },
  { label: '3-5年', value: '3-5年' },
  { label: '5-10年', value: '5-10年' },
  { label: '10年以上', value: '10年以上' },
];

/**
 * 按题库面试页面
 */
const BankMockInterviewPage: React.FC = () => {
  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  const [workExperience, setWorkExperience] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  /**
   * 开始面试
   */
  const handleStartInterview = async () => {
    if (!selectedBank) {
      message.warning('请选择一个题库');
      return;
    }
    if (!workExperience) {
      message.warning('请选择工作经验');
      return;
    }

    setSubmitting(true);
    try {
      const res = await addBankMockInterviewUsingPost({
        questionBank: selectedBank,
        workExperience: workExperience,
      });
      if (res.code === 0 && res.data) {
        message.success('面试创建成功，即将开始面试');
        router.push(`/mock-interview/${res.data}`);
      } else {
        message.error('创建失败，' + res.message);
      }
    } catch (error: any) {
      message.error('创建失败，' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer
      title="按题库面试"
      subTitle="选择技术题库，进行八股文模拟面试"
      extra={
        <Button onClick={() => router.push('/mock-interview/my')}>
          我的面试记录
        </Button>
      }
    >
      <Card title="选择题库" style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]}>
          {QUESTION_BANKS.map((bank) => (
            <Col xs={12} sm={8} md={6} lg={4} key={bank.value}>
              <Card
                hoverable
                style={{
                  textAlign: 'center',
                  borderColor: selectedBank === bank.value ? bank.color : undefined,
                  borderWidth: selectedBank === bank.value ? 2 : 1,
                  backgroundColor: selectedBank === bank.value ? `${bank.color}10` : undefined,
                }}
                onClick={() => setSelectedBank(bank.value)}
              >
                <div style={{ fontSize: 32, color: bank.color, marginBottom: 8 }}>
                  {bank.icon}
                </div>
                <div style={{ fontWeight: selectedBank === bank.value ? 'bold' : 'normal' }}>
                  {bank.label}
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      <Card title="选择工作经验" style={{ marginBottom: 16 }}>
        <Select
          placeholder="请选择您的工作经验"
          style={{ width: 300 }}
          options={WORK_EXPERIENCE_OPTIONS}
          value={workExperience}
          onChange={setWorkExperience}
          size="large"
        />
      </Card>

      <Card>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div style={{ color: '#666' }}>
            {selectedBank && workExperience && (
              <>
                您选择了 <strong>{selectedBank}</strong> 题库，工作经验 <strong>{workExperience}</strong>
                <br />
                AI 面试官将根据您的经验水平，从基础到进阶进行八股文提问。
              </>
            )}
          </div>
          <Button
            type="primary"
            size="large"
            onClick={handleStartInterview}
            loading={submitting}
            disabled={!selectedBank || !workExperience}
          >
            开始面试
          </Button>
        </Space>
      </Card>
    </PageContainer>
  );
};

export default BankMockInterviewPage;
