"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Input, message } from "antd";
import TextArea from "antd/es/input/TextArea";
import { DragOutlined } from "@ant-design/icons";
import "./index.css";

interface AIChatProps {
  question?: API.QuestionVO;
}

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

const AIChat = (props: AIChatProps) => {
  const { question } = props;
  const [visible, setVisible] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState(() => {
    // 从localStorage读取保存的位置
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ai-chat-position');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.warn('Failed to parse saved AI chat position:', e);
        }
      }
    }
    return { x: 24, y: 64 };
  });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const system: ChatMessage = {
      role: "system",
      content:
        "你是一个专业的面试与算法辅导助理。请结合给定题目信息进行解释、提示与逐步引导，不要直接给出最终答案，优先启发式提示。",
    };
    const seed: ChatMessage[] = [system];
    return seed;
  });

  const questionSummary = useMemo(() => {
    if (!question) return "";
    const tags = (question.tagList || []).join(", ");
    return `题目：${question.title}\n标签：${tags}\n内容：\n${question.content || ""}`;
  }, [question]);

  useEffect(() => {
    if (questionSummary) {
      // 将题目上下文注入一次
      setMessages((prev) => {
        const hasContext = prev.some((m) => m.role === "user" && m.content.includes("[题目上下文]"));
        if (hasContext) return prev;
        return [
          ...prev,
          {
            role: "user",
            content: `请记住以下[题目上下文]，后续回答时请充分利用：\n${questionSummary}`,
          },
        ];
      });
    }
  }, [questionSummary]);

  const sendMessage = async () => {
    const content = inputValue.trim();
    if (!content) return;
    setInputValue("");
    const newMessages = [...messages, { role: "user", content }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      if (data.code !== 0) {
        throw new Error(data.message || "AI 调用失败");
      }
      const assistant: ChatMessage = { role: "assistant", content: data.data.content };
      setMessages((prev) => [...prev, assistant]);
    } catch (e: any) {
      message.error(e.message || "AI 请求失败");
    } finally {
      setLoading(false);
    }
  };

  const containerRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  // 拖动处理函数
  const handleMouseDown = (e: React.MouseEvent) => {
    // 只允许点击标题栏区域拖动，不包括按钮
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('.ant-btn')) {
      return;
    }
    
    setIsDragging(true);
    const rect = chatRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  // 双击切换展开/收起
  const handleDoubleClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('.ant-btn')) {
      return;
    }
    setVisible((v) => !v);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    
    // 限制在视窗范围内
    const maxX = window.innerWidth - (visible ? 360 : 160);
    const maxY = window.innerHeight - (visible ? 560 : 48);
    
    setPosition({
      x: Math.max(0, Math.min(newX, maxX)),
      y: Math.max(0, Math.min(newY, maxY)),
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    // 保存位置到localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('ai-chat-position', JSON.stringify(position));
    }
  };

  // 添加全局鼠标事件监听
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.userSelect = 'none'; // 防止拖动时选中文本
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.userSelect = '';
    };
  }, [isDragging, dragOffset]);

  // 窗口大小改变时调整位置
  useEffect(() => {
    const handleResize = () => {
      const maxX = window.innerWidth - (visible ? 360 : 160);
      const maxY = window.innerHeight - (visible ? 560 : 48);
      
      setPosition(prev => ({
        x: Math.max(0, Math.min(prev.x, maxX)),
        y: Math.max(0, Math.min(prev.y, maxY)),
      }));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [visible]);

  const userAvatar = "/assets/userAvatar.png";
  const aiAvatar = "/assets/deepseek.png";

  return (
    <div
      ref={chatRef}
      className={`ai-chat-container ${isDragging ? 'dragging' : ''}`}
      style={{
        left: position.x,
        top: position.y,
        width: visible ? 360 : 160,
        height: visible ? 560 : 48,
      }}
    >
      <div 
        className={`ai-chat-header ${isDragging ? 'dragging' : ''}`}
        style={{ 
          borderBottom: visible ? "1px solid #f0f0f0" : "none",
        }}
        onMouseDown={handleMouseDown}
        onDoubleClick={handleDoubleClick}
      >
        <DragOutlined className="ai-chat-drag-icon" />
        <div className="ai-chat-title" style={{ fontSize: visible ? 14 : 12 }}>
          {visible ? "DeepSeek 助手" : "AI 助手"}
        </div>
        <Button 
          size="small" 
          onClick={(e) => {
            e.stopPropagation();
            setVisible((v) => !v);
          }}
        >
          {visible ? "收起" : "展开"}
        </Button>
      </div>

      {visible && (
        <>
          <div ref={containerRef} className="ai-chat-content">
            {messages
              .filter((m) => m.role !== "system")
              .map((m, idx) => {
                const isUser = m.role === "user";
                return (
                  <div
                    key={idx}
                    className={`ai-chat-message ${isUser ? 'user' : ''}`}
                  >
                    {!isUser && (
                      <img
                        src={aiAvatar}
                        alt="AI"
                        className="ai-chat-avatar"
                      />
                    )}
                    <div className="ai-chat-message-content">
                      <div className="ai-chat-message-role">
                        {isUser ? "我" : "DeepSeek"}
                      </div>
                      <div className="ai-chat-message-bubble">
                        {m.content}
                      </div>
                    </div>
                    {isUser && (
                      <img
                        src={userAvatar}
                        alt="Me"
                        className="ai-chat-avatar"
                      />
                    )}
                  </div>
                );
              })}
          </div>
          <div className="ai-chat-input-area">
            <TextArea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoSize={{ minRows: 1, maxRows: 4 }}
              placeholder="就本题向 AI 提问，回车发送"
              onPressEnter={(e) => {
                if (!e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              disabled={loading}
            />
            <Button type="primary" onClick={sendMessage} loading={loading}>
              发送
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default AIChat;



