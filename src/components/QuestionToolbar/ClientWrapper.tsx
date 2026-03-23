"use client";
import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import QuestionToolbar from ".";

interface QuestionToolbarClientProps {
  questionBanks?: Array<{ id: number | string; title: string }>;
}

const QuestionToolbarClient: React.FC<QuestionToolbarClientProps> = ({
  questionBanks = [],
}) => {
  const router = useRouter();
  const [keyword, setKeyword] = useState<string>("");
  const [bankId, setBankId] = useState<string | number | undefined>(undefined);
  const [difficulty, setDifficulty] = useState<string | undefined>(undefined);
  const [markType, setMarkType] = useState<string | undefined>(undefined);

  const pushWithParams = (next?: Partial<{
    keyword: string;
    bankId?: string | number;
    difficulty?: string;
    markType?: string;
  }>) => {
    const k = next?.keyword !== undefined ? next.keyword : keyword;
    const b = next?.bankId !== undefined ? next.bankId : bankId;
    const d = next?.difficulty !== undefined ? next.difficulty : difficulty;
    const m = next?.markType !== undefined ? next.markType : markType;

    const params = new URLSearchParams();
    if (k) params.set("title", k); // 改为 title 参数，用于题目标题搜索
    if (b !== undefined && b !== null && String(b).length > 0) {
      params.set("bankId", String(b));
    }
    if (d) params.set("difficulty", d);
    if (m) params.set("markType", m);

    const query = params.toString();
    router.push(`/questions${query ? `?${query}` : ""}`);
  };

  return (
    <QuestionToolbar
      questionBanks={questionBanks}
      onSearchConfirm={(kw) => {
        setKeyword(kw);
        pushWithParams({ keyword: kw });
      }}
      onSearchClear={() => {
        setKeyword("");
        pushWithParams({ keyword: "" });
      }}
      onBankChange={(b) => {
        setBankId(b);
        // 当选择题库时，直接跳转到题库页面而不是题目页面
        // 这样用户可以看到该题库下的所有题目，而不是在题目列表中筛选
        if (b !== undefined && b !== null && String(b).length > 0) {
          router.push(`/bank/${b}`);
        } else {
          // 如果取消选择题库，跳转到题目页面
          pushWithParams({ bankId: b });
        }
      }}
      onDifficultyChange={(d) => {
        setDifficulty(d);
        pushWithParams({ difficulty: d });
      }}
      onMarkTypeChange={(m) => {
        setMarkType(m);
        pushWithParams({ markType: m });
      }}
    />
  );
};

export default QuestionToolbarClient;


