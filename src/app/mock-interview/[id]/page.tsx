'use client';

import {
  PageContainer,
} from '@ant-design/pro-components';
import {
  Avatar,
  Button,
  Card,
  Input,
  List,
  Spin,
  message,
  Modal,
} from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import {
  chatMockInterviewUsingPost,
  completeMockInterviewUsingPost,
  getMockInterviewByIdUsingGet,
} from '@/src/api/mockInterview';
import { useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { UserOutlined, RobotOutlined } from '@ant-design/icons';
import 'github-markdown-css/github-markdown.css';
import InterviewReport from '@/src/components/MockInterview/InterviewReport';

interface Props {
  params: {
    id: string;
  };
}

/**
 * 模拟面试对话页面
 * @constructor
 */
const MockInterviewChatPage: React.FC<Props> = ({ params }) => {
  const { id } = params;
  const [loading, setLoading] = useState(true);
  const [interview, setInterview] = useState<API.MockInterview>();
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [resultModalVisible, setResultModalVisible] = useState(false);
  const [resultLoading, setResultLoading] = useState(false);
  const [resultContent, setResultContent] = useState('');
  const [polling, setPolling] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 轮询检查状态
  const checkStatus = async () => {
    try {
        const res = await getMockInterviewByIdUsingGet(Number(id));
        if (res.code === 0 && res.data) {
            const data = res.data;
            if (data.status === 2) {
                setInterview(data);
                setResultContent(data.result || '');
                setResultLoading(false);
                setPolling(false);
                message.success('面试复盘报告已生成！');
            } else if (data.status === 1) {
                // 继续轮询
                setTimeout(checkStatus, 3000);
            }
        }
    } catch (e) {
        console.error(e);
    }
  };

  // 加载面试详情
  const loadData = async () => {
    try {
      const res = await getMockInterviewByIdUsingGet(Number(id));
      if (res.code === 0 && res.data) {
        setInterview(res.data);
        // 解析消息记录
        if (res.data.messages) {
          const msgs = JSON.parse(res.data.messages);
          // 过滤掉 system 消息，只展示 user 和 assistant
          setMessages(msgs.filter((msg: any) => msg.role !== 'system'));
        }
        
        // 处理状态
        if (res.data.status === 1) {
            setResultLoading(true);
            setPolling(true);
            checkStatus(); // 开始轮询
        } else if (res.data.status === 2 && res.data.result) {
            setResultContent(res.data.result);
            // 如果刚进入页面就是已结束，不自动弹窗，由用户点击查看
        }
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
    if (id) {
      loadData();
    }
  }, [id]);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 发送消息
  const handleSend = async () => {
    if (!inputText.trim()) {
      return;
    }
    const userMessage = { role: 'user', content: inputText };
    setMessages([...messages, userMessage]);
    setSending(true);
    setInputText('');

    try {
      const res = await chatMockInterviewUsingPost({
        id: Number(id),
        message: userMessage.content,
      });
      if (res.code === 0 && res.data) {
        const aiMessage = { role: 'assistant', content: res.data };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        message.error('发送失败，' + res.message);
      }
    } catch (error: any) {
      message.error('发送失败，' + error.message);
    } finally {
      setSending(false);
    }
  };

  // 结束面试
  const handleComplete = async () => {
    Modal.confirm({
        title: '确认结束面试？',
        content: '结束后将无法继续对话，系统将为您生成面试复盘报告。',
        onOk: async () => {
            try {
                const res = await completeMockInterviewUsingPost(Number(id));
                if (res.code === 0) {
                    message.success('已提交请求，报告正在后台生成中');
                    if (interview) {
                        setInterview({ ...interview, status: 1 });
                    }
                    setPolling(true);
                    checkStatus();
                } else {
                    message.error('操作失败，' + res.message);
                }
            } catch (error: any) {
                message.error('操作失败，' + error.message);
            }
        }
    });
  };

  if (!mounted) {
    return <PageContainer title="加载中..." ><Card loading /></PageContainer>;
  }

  // 判断是否为 JSON 格式的报告
  const isJsonReport = (content: string) => {
    try {
        const cleaned = content.replace(/```json/g, '').replace(/```/g, '').trim();
        JSON.parse(cleaned);
        return true;
    } catch (e) {
        return false;
    }
  };

  return (
    <PageContainer
      title={`模拟面试 - ${interview?.jobPosition || '加载中...'}`}
      extra={
        interview?.status === 0 && (
          <Button type="primary" danger onClick={handleComplete}>
            结束面试
          </Button>
        )
      }
    >
      <Card style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column' }}>
        {/* ... 中间聊天区域不变 ... */}
        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 20, maxHeight: '60vh' }}>
          <List
            dataSource={messages}
            renderItem={(item) => (
              <List.Item style={{ border: 'none', padding: '10px 0' }}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: item.role === 'user' ? 'row-reverse' : 'row',
                    width: '100%',
                  }}
                >
                  <Avatar
                    icon={item.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
                    style={{
                      backgroundColor: item.role === 'user' ? '#1890ff' : '#f56a00',
                      margin: '0 10px',
                    }}
                  />
                  <div
                    style={{
                      maxWidth: '70%',
                      backgroundColor: item.role === 'user' ? '#e6f7ff' : '#f6f6f6',
                      padding: '10px 15px',
                      borderRadius: 10,
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {item.content}
                  </div>
                </div>
              </List.Item>
            )}
          />
          <div ref={messagesEndRef} />
        </div>
        {interview?.status === 0 && (
            <div style={{ display: 'flex', marginTop: 20, borderTop: '1px solid #f0f0f0', paddingTop: 20 }}>
            <Input.TextArea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="请输入你的回答..."
                autoSize={{ minRows: 2, maxRows: 6 }}
                disabled={sending}
                onPressEnter={(e) => {
                    if (!e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                    }
                }}
            />
            <Button
                type="primary"
                onClick={handleSend}
                loading={sending}
                style={{ marginLeft: 10, height: 'auto' }}
            >
                发送
            </Button>
            </div>
        )}
        
        {interview?.status === 1 && (
             <div style={{ textAlign: 'center', marginTop: 20, color: '#888' }}>
                <Spin tip="面试复盘报告生成中，请稍候..." />
            </div>
        )}
        
        {interview?.status === 2 && (
            <div style={{ textAlign: 'center', marginTop: 20, color: '#888' }}>
                面试已结束，请查看复盘报告
                <Button type="link" onClick={() => setResultModalVisible(true)}>查看报告</Button>
            </div>
        )}
      </Card>

      <Modal
        title="面试复盘报告"
        open={resultModalVisible}
        onCancel={() => setResultModalVisible(false)}
        footer={[
            <Button key="close" onClick={() => setResultModalVisible(false)}>关闭</Button>
        ]}
        width={1000}
        style={{ top: 20 }}
      >
        {isJsonReport(resultContent) ? (
            <InterviewReport resultJson={resultContent} />
        ) : (
            <div className="markdown-body">
                <ReactMarkdown>{resultContent}</ReactMarkdown>
            </div>
        )}
      </Modal>
    </PageContainer>
  );
};

export default MockInterviewChatPage;
