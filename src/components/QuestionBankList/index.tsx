"use client";
import { Avatar, Card, List, Typography, Tag, Progress, Space } from "antd";
import { UserOutlined, FileTextOutlined, TrophyOutlined } from "@ant-design/icons";
import Link from "next/link";
import "./index.css";

interface Props {
  questionBankList: API.QuestionBankVO[];
  showCount?: boolean;
  currentCategory?: string;
}

/**
 * 题库列表组件
 * @param props
 * @constructor
 */
const QuestionBankList = (props: Props) => {
  const { questionBankList = [], showCount = false, currentCategory = '' } = props;

  /**
   * 获取难度标签配置
   */
  const getDifficultyConfig = (index: number) => {
    const configs = [
      { text: '入门', color: '#52c41a', bg: '#f6ffed' },
      { text: '简单', color: '#1677ff', bg: '#e6f4ff' },
      { text: '中等', color: '#fa8c16', bg: '#fff7e6' },
      { text: '困难', color: '#ff4d4f', bg: '#fff2f0' },
    ];
    return configs[index % configs.length];
  };

  /**
   * 生成模拟进度和参与人数
   */
  const getMetaData = (id: number | undefined) => {
    const seed = id || 0;
    return {
      progress: Math.floor((seed * 17 + 30) % 100),
      participants: Math.floor((seed * 23 + 100) % 900) + 100,
      questionCount: Math.floor((seed * 7 + 10) % 50) + 10,
    };
  };

  const questionBankView = (questionBank: API.QuestionBankVO, index: number) => {
    const difficulty = getDifficultyConfig(index);
    const meta = getMetaData(questionBank.id);
    
    return (
      <Card 
        hoverable 
        className="bank-card"
        cover={
          <div className="bank-card-cover">
            <Avatar 
              src={questionBank.picture} 
              size={64}
              className="bank-avatar"
            />
            <Tag 
              className="difficulty-tag"
              style={{ 
                color: difficulty.color, 
                backgroundColor: difficulty.bg,
                border: `1px solid ${difficulty.color}20`
              }}
            >
              {difficulty.text}
            </Tag>
          </div>
        }
      >
        <Link href={`/bank/${questionBank.id}`} className="bank-card-link">
          <div className="bank-card-content">
            <Typography.Title level={5} className="bank-title" ellipsis={{ rows: 1 }}>
              {questionBank.title}
            </Typography.Title>
            <Typography.Paragraph
              type="secondary"
              ellipsis={{ rows: 2 }}
              className="bank-description"
            >
              {questionBank.description || '暂无描述'}
            </Typography.Paragraph>
            
            {/* 进度条 */}
            <div className="bank-progress">
              <div className="progress-header">
                <span className="progress-label">学习进度</span>
                <span className="progress-value">{meta.progress}%</span>
              </div>
              <Progress 
                percent={meta.progress} 
                showInfo={false} 
                strokeColor={{
                  '0%': '#1677ff',
                  '100%': '#722ed1',
                }}
                trailColor="#f0f0f0"
                size="small"
              />
            </div>
            
            {/* 元数据 */}
            <div className="bank-meta">
              <Space size={16}>
                <span className="meta-item">
                  <FileTextOutlined /> {meta.questionCount} 题
                </span>
                <span className="meta-item">
                  <UserOutlined /> {meta.participants} 人
                </span>
              </Space>
            </div>
          </div>
        </Link>
      </Card>
    );
  };

  return (
    <div className="question-bank-list">
      {showCount && (
        <div className="question-bank-count">
          <Typography.Text type="secondary">
            共找到 {questionBankList.length} 个题库
            {currentCategory && currentCategory !== 'all' && (
              <span>（{currentCategory === 'hot' ? '热门' : 
                currentCategory === 'backend' ? '后端' :
                currentCategory === 'frontend' ? '前端' :
                currentCategory === 'java' ? 'Java' :
                currentCategory === 'cpp' ? 'C++' :
                currentCategory === 'python' ? 'Python' :
                currentCategory === 'go' ? 'Go' :
                currentCategory === 'php' ? 'PHP' :
                currentCategory === 'csharp' ? 'C#.NET' :
                currentCategory === 'recruitment' ? '26届秋招热题' :
                currentCategory === 'interview' ? '真实面经' :
                currentCategory === 'project' ? '项目' :
                currentCategory === 'testing' ? '测试' :
                currentCategory === 'ops' ? '运维' :
                currentCategory === 'network' ? '计算机网络' :
                currentCategory === 'os' ? '操作系统' :
                currentCategory === 'database' ? '数据库' :
                currentCategory === 'basics' ? '计算机基础' :
                currentCategory === 'bigdata' ? '大数据' :
                currentCategory === 'postgraduate' ? '考研' :
                currentCategory === 'mobile' ? '移动开发' :
                currentCategory === 'ai' ? '人工智能' :
                currentCategory === 'game' ? '游戏开发' :
                currentCategory === 'algorithm' ? '算法' :
                currentCategory === 'other' ? '其他' : currentCategory} 分类）</span>
            )}
          </Typography.Text>
        </div>
      )}
      <List
        grid={{
          gutter: 16,
          column: 4,
          xs: 1,
          sm: 2,
          md: 3,
          lg: 3,
        }}
        dataSource={questionBankList}
        renderItem={(item, index) => <List.Item>{questionBankView(item, index)}</List.Item>}
      />
    </div>
  );
};

export default QuestionBankList;
