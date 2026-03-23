'use client';

import React, { useMemo } from 'react';
import { Card, Col, Row, Statistic, Tag, Typography, List, Collapse, Descriptions } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import dynamic from 'next/dynamic';

// 动态导入 ECharts，禁用 SSR
const ReactECharts = dynamic(() => import('echarts-for-react'), { ssr: false });

interface InterviewReportProps {
  resultJson: string;
}

interface RadarItem {
  name: string;
  value: number;
}

interface QaItem {
  question: string;
  score: number;
  analysis: string;
  suggestion: string;
}

interface ReportData {
  score: number;
  result: string;
  summary: string;
  radar: RadarItem[];
  qaAnalysis: QaItem[];
  suggestions: string[];
}

/**
 * 面试复盘可视化报告组件
 * @param props
 * @constructor
 */
const InterviewReport: React.FC<InterviewReportProps> = ({ resultJson }) => {
  const data: ReportData | null = useMemo(() => {
    try {
        // 清理可能存在的 Markdown 代码块标记
        const cleanedJson = resultJson.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanedJson);
    } catch (e) {
      console.error('解析报告失败', e);
      return null;
    }
  }, [resultJson]);

  if (!data) {
    return <div>报告解析失败，请联系管理员或查看原始数据。</div>;
  }

  // 雷达图配置
  const radarOption = {
    title: {
        text: '能力维度分析',
        left: 'center'
    },
    tooltip: {},
    radar: {
      indicator: data.radar.map((item) => ({ name: item.name, max: 10 })),
      radius: '65%',
    },
    series: [
      {
        name: '能力评分',
        type: 'radar',
        data: [
          {
            value: data.radar.map((item) => item.value),
            name: '我的表现',
            areaStyle: {
                color: 'rgba(24, 144, 255, 0.2)'
            },
            itemStyle: {
                color: '#1890ff'
            }
          },
        ],
      },
    ],
  };

  // 仪表盘配置（总分）
  const gaugeOption = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 100,
        splitNumber: 10,
        itemStyle: {
          color: '#58D9F9',
          shadowColor: 'rgba(0,138,255,0.45)',
          shadowBlur: 10,
          shadowOffsetX: 2,
          shadowOffsetY: 2,
        },
        progress: {
          show: true,
          roundCap: true,
          width: 10,
        },
        pointer: {
            show: false
        },
        axisLine: {
          roundCap: true,
          lineStyle: {
            width: 10,
          },
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        title: {
          offsetCenter: [0, '-20%'],
          fontSize: 20,
        },
        detail: {
          backgroundColor: '#fff',
          borderColor: '#999',
          borderWidth: 2,
          width: '60%',
          lineHeight: 40,
          height: 40,
          borderRadius: 8,
          offsetCenter: [0, '35%'],
          valueAnimation: true,
          formatter: '{score|{value}分}',
          rich: {
            score: {
              fontSize: 30,
              fontWeight: 'bolder',
              color: '#777',
            },
          },
        },
        data: [
          {
            value: data.score,
            name: '综合得分',
          },
        ],
      },
    ],
  };

  const getResultColor = (result: string) => {
      if (result.includes('不通过')) return 'red';
      if (result.includes('通过')) return 'green';
      if (result.includes('待定')) return 'orange';
      return 'red';
  }

  return (
    <div style={{ padding: 20 }}>
      {/* 顶部概览 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
            <Card>
                <div style={{ height: 300, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                     <ReactECharts option={gaugeOption} style={{ height: 220, width: '100%' }} />
                     <div style={{ textAlign: 'center', marginTop: 10 }}>
                        <Tag color={getResultColor(data.result)} style={{ fontSize: 16, padding: '5px 10px' }}>
                            {data.result}
                        </Tag>
                     </div>
                </div>
            </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <ReactECharts option={radarOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card title="核心评价" style={{ height: 348 }}>
            <Typography.Paragraph style={{ fontSize: 16 }}>
                {data.summary}
            </Typography.Paragraph>
            <Descriptions column={1} style={{ marginTop: 20 }}>
                <Descriptions.Item label="优势">
                    {data.radar.filter(i => i.value >= 8).map(i => i.name).join('、') || '暂无明显优势'}
                </Descriptions.Item>
                <Descriptions.Item label="待提升">
                    {data.radar.filter(i => i.value <= 6).map(i => i.name).join('、') || '各项能力均衡'}
                </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>

      {/* 详细复盘 */}
      <Card title="📑 问答复盘" style={{ marginTop: 20 }}>
        <Collapse
            defaultActiveKey={['0']}
            items={data.qaAnalysis.map((item, index) => ({
                key: String(index),
                label: (
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                        <span style={{ fontWeight: 'bold', maxWidth: '80%' }}>{index + 1}. {item.question}</span>
                        <Tag color={item.score >= 80 ? 'green' : item.score >= 60 ? 'orange' : 'red'}>
                            {item.score}分
                        </Tag>
                    </div>
                ),
                children: (
                    <div>
                        <Descriptions column={1} bordered size="small">
                            <Descriptions.Item label="🧐 分析评价">
                                {item.analysis}
                            </Descriptions.Item>
                            <Descriptions.Item label="💡 改进建议">
                                <Typography.Text type="secondary">{item.suggestion}</Typography.Text>
                            </Descriptions.Item>
                        </Descriptions>
                    </div>
                )
            }))}
        />
      </Card>

      {/* 学习建议 */}
      <Card title="📚 学习建议" style={{ marginTop: 20 }}>
        <List
            dataSource={data.suggestions}
            renderItem={(item) => (
                <List.Item>
                    <Typography.Text><CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} /> {item}</Typography.Text>
                </List.Item>
            )}
        />
      </Card>
    </div>
  );
};

export default InterviewReport;
