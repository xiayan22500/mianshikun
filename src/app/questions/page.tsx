"use server";
import Title from "antd/es/typography/Title";
import { searchQuestionVoByPageUsingPost } from "@/src/api/questionController";
import QuestionTable from "@/src/components/QuestionTable";
import "./index.css";

/**
 * 题目列表页面
 * @constructor
 */
export default async function QuestionsPage({ searchParams }) {
  // 获取 url 的查询参数
  const { title: searchText, difficulty, bankId, markType } = searchParams;
  // 题目列表和总数
  let questionList = [];
  let total = 0;

  try {
    const res = await searchQuestionVoByPageUsingPost({
      title: searchText, // 使用 title 参数进行题目标题搜索
      difficulty,
      questionBankId: bankId ? parseInt(bankId) : undefined,
      markType,
      pageSize: 12,
      sortField: "createTime",
      sortOrder: "descend",
    });
    questionList = res.data.records ?? [];
    total = res.data.total ?? 0;
  } catch (e: any) {
    // 服务端环境不可使用 antd message，这里静默失败并返回空列表
    console.error("获取题目列表失败:", e?.message || e);
  }

  // @ts-ignore

  return (
    <div id="questionsPage" className="max-width-content">
      <Title level={3}>题目大全</Title>
      <QuestionTable
        // @ts-ignore
        defaultQuestionList={questionList}
        defaultTotal={total}
        defaultSearchParams={{
          title: searchText,
          difficulty,
          bankId: bankId ? parseInt(bankId) : undefined,
          markType,
        }}
      />
    </div>
  );
}
