"use client";
import React, { useMemo, useState } from "react";
import { Button, Input, Popover, Select, Space } from "antd";

interface QuestionToolbarProps {
  questionBanks?: Array<{ id: number | string; title: string }>;
  onSearchConfirm?: (keyword: string) => void;
  onSearchClear?: () => void;
  onBankChange?: (bankId?: string | number) => void;
  onDifficultyChange?: (difficulty?: string) => void;
  onMarkTypeChange?: (markType?: string) => void;
}

const QuestionToolbar: React.FC<QuestionToolbarProps> = ({
  questionBanks = [],
  onSearchConfirm,
  onSearchClear,
  onBankChange,
  onDifficultyChange,
  onMarkTypeChange,
}) => {
  const [keyword, setKeyword] = useState<string>("");

  const bankOptions = useMemo(
    () =>
      questionBanks.map((b) => ({
        label: b.title,
        value: b.id,
      })),
    [questionBanks],
  );

  const searchContent = (
    <Space direction="vertical" style={{ width: 260 }}>
      <Input
        placeholder="搜索题目"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <Space style={{ justifyContent: "space-between", width: "100%" }}>
        <Button
          onClick={() => {
            setKeyword("");
            onSearchClear?.();
          }}
        >
          清除
        </Button>
        <Button
          type="primary"
          onClick={() => {
            onSearchConfirm?.(keyword);
          }}
        >
          确认
        </Button>
      </Space>
    </Space>
  );

  return (
    <Space size={16} wrap>
      <Select
        allowClear
        placeholder="题库"
        style={{ width: 160 }}
        options={bankOptions}
        onChange={(v) => onBankChange?.(v)}
      />

      <Popover trigger="click" content={searchContent} placement="bottomLeft">
        <Button>搜索题目 ▾</Button>
      </Popover>

      <Select
        allowClear
        placeholder="难度"
        style={{ width: 120 }}
        options={[
          { label: "简单", value: "easy" },
          { label: "一般", value: "medium" },
          { label: "困难", value: "hard" },
        ]}
        onChange={(v) => onDifficultyChange?.(v)}
      />

      <Select
        allowClear
        placeholder="标识状态"
        style={{ width: 140 }}
        options={[
          { label: "已掌握", value: "mastered" },
          { label: "晚点刷", value: "later" },
          { label: "未掌握", value: "not_mastered" },
        ]}
        onChange={(v) => onMarkTypeChange?.(v)}
      />
    </Space>
  );
};

export default QuestionToolbar;


