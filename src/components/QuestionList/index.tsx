"use client";
import { Card, List, Tag, Button, Spin, Space, Input } from "antd";
import { ReloadOutlined, CrownOutlined, SearchOutlined } from "@ant-design/icons";
import TagList from "@/src/components/TagList";
import Link from "next/link";
import "./index.css";

interface Props {
  questionBankId?: number;
  questionList: API.QuestionVO[];
  cardTitle?: string;
  loading?: boolean;
  onRefresh?: () => void;
  onSearch?: (searchText: string) => void;
  showSearch?: boolean;
}

/**
 * 题目列表组件
 * @param props
 * @constructor
 */
const QuestionList = (props: Props) => {
  const { questionList = [], cardTitle, questionBankId, loading = false, onRefresh, onSearch, showSearch = false } = props;

  return (
    <Card 
      className="question-list" 
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <span>{cardTitle}</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {showSearch && onSearch && (
              <Input.Search
                placeholder="搜索题目标题"
                allowClear
                onSearch={onSearch}
                style={{ width: 200 }}
                size="small"
              />
            )}
            {onRefresh && (
              <Button 
                type="text" 
                icon={<ReloadOutlined />} 
                onClick={onRefresh}
                loading={loading}
                size="small"
              >
                刷新
              </Button>
            )}
          </div>
        </div>
      }
    >
      <Spin spinning={loading}>
        <List
          dataSource={questionList}
        renderItem={(item) => {
          const markTypeMap = {
            mastered: { text: "已掌握", color: "#52c41a" },
            later: { text: "晚点刷", color: "#faad14" },
            not_mastered: { text: "未掌握", color: "#ff4d4f" },
          };
          const markType = markTypeMap[item.markType] || { text: "未标记", color: "#d9d9d9" };
          
          return (
            <List.Item 
              extra={
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <TagList tagList={item.tagList} />
                    {item.difficulty && (
                      <Tag 
                        color={item.difficulty === 'easy' ? 'green' : 
                               item.difficulty === 'medium' ? 'orange' : 'red'}
                      >
                        {item.difficulty === 'easy' ? '简单' : 
                         item.difficulty === 'medium' ? '中等' : '困难'}
                      </Tag>
                    )}
                  </div>
                  <Tag color={markType.color}>{markType.text}</Tag>
                </div>
              }
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Link
                      href={
                        questionBankId
                          ? `/bank/${questionBankId}/question/${item.id}`
                          : `/question/${item.id}`
                      }
                    >
                      {item.title}
                    </Link>
                    {item.isVip === 1 ? (
                      <Tag 
                        icon={<CrownOutlined />} 
                        color="gold"
                        style={{ 
                          fontSize: '10px',
                          fontWeight: 'bold',
                          padding: '1px 6px',
                          borderRadius: '10px'
                        }}
                      >
                        VIP
                      </Tag>
                    ) : (
                      <Tag 
                        color="default"
                        style={{ 
                          fontSize: '10px',
                          fontWeight: 'bold',
                          padding: '1px 6px',
                          borderRadius: '10px',
                          backgroundColor: '#f0f0f0',
                          color: '#666',
                          border: '1px solid #d9d9d9'
                        }}
                      >
                        白嫖党
                      </Tag>
                    )}
                  </Space>
                }
              />
            </List.Item>
          );
        }}
        />
      </Spin>
    </Card>
  );
};

export default QuestionList;
