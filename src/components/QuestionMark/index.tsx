"use client";
import React, { useState, useEffect } from "react";
import { Button, Dropdown, message } from "antd";
import { CheckOutlined, ClockCircleOutlined, CloseOutlined } from "@ant-design/icons";
import { addQuestionMarkUsingPost, deleteQuestionMarkUsingPost, getQuestionMarkUsingGet } from "@/src/api/questionMarkController";
import "./index.css";

interface QuestionMarkProps {
  questionId: number;
}

const QuestionMark: React.FC<QuestionMarkProps> = ({ questionId }) => {
  const [currentMark, setCurrentMark] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 获取当前标记状态
  const fetchCurrentMark = async () => {
    try {
      const res = await getQuestionMarkUsingGet({ questionId });
      if (res.code === 0 && res.data) {
        setCurrentMark(res.data.markType || null);
      } else {
        setCurrentMark(null);
      }
    } catch (error) {
      console.error("获取标记状态失败:", error);
      setCurrentMark(null);
    }
  };

  useEffect(() => {
    fetchCurrentMark();
  }, [questionId]);

  // 处理标记操作
  const handleMark = async (markType: string) => {
    try {
      setLoading(true);
      
      if (currentMark === markType) {
        // 如果点击的是当前标记，则删除标记
        await deleteQuestionMarkUsingPost({ questionId });
        setCurrentMark(null);
        message.success("已取消标记");
      } else {
        // 添加或更新标记
        await addQuestionMarkUsingPost({ questionId, markType });
        setCurrentMark(markType);
        message.success("标记成功");
      }
      
      // 触发题库页面刷新
      localStorage.setItem("questionMarkUpdated", Date.now().toString());
      // 触发storage事件
      window.dispatchEvent(new StorageEvent("storage", {
        key: "questionMarkUpdated",
        newValue: Date.now().toString()
      }));
    } catch (error) {
      console.error("标记操作失败:", error);
      message.error("操作失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  // 标记选项
  const markOptions = [
    {
      key: "mastered",
      label: "已掌握",
      icon: <CheckOutlined style={{ color: "#52c41a" }} />,
      className: "mark-option mastered",
    },
    {
      key: "later",
      label: "晚点刷",
      icon: <ClockCircleOutlined style={{ color: "#faad14" }} />,
      className: "mark-option later",
    },
    {
      key: "not_mastered",
      label: "未掌握",
      icon: <CloseOutlined style={{ color: "#ff4d4f" }} />,
      className: "mark-option not-mastered",
    },
  ];

  // 获取当前标记的显示文本和样式
  const getCurrentMarkInfo = () => {
    const option = markOptions.find(opt => opt.key === currentMark);
    if (!option) return { text: "标记", className: "mark-button" };
    
    return {
      text: option.label,
      className: `mark-button ${option.key}`,
    };
  };

  const currentMarkInfo = getCurrentMarkInfo();

  const menuItems = markOptions.map(option => {
    const isSelected = currentMark === option.key;
    return {
      key: option.key,
      label: (
        <div className={`${option.className} ${isSelected ? 'selected' : ''}`}>
          {option.icon}
          <span>{option.label}</span>
          {isSelected && <CheckOutlined className="current-mark-icon" />}
        </div>
      ),
      onClick: () => handleMark(option.key),
    };
  });

  return (
    <div className="question-mark">
      <Dropdown
        menu={{ items: menuItems }}
        trigger={["click"]}
        placement="bottomLeft"
        disabled={loading}
      >
        <Button 
          className={currentMarkInfo.className}
          loading={loading}
          size="small"
        >
          {currentMarkInfo.text}
        </Button>
      </Dropdown>
    </div>
  );
};

export default QuestionMark;
