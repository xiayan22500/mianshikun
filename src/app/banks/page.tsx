"use server";
import Title from "antd/es/typography/Title";
import { message } from "antd";
import { listQuestionBankVoByPageUsingPost } from "@/src/api/questionBankController";
import QuestionBankList from "@/src/components/QuestionBankList";
import BanksPageClient from "./BanksPageClient";
import "./index.css";

/**
 * 题库列表页面
 * @constructor
 */
export default async function BanksPage() {
  let questionBankList = [];
  // 题库数量不多，直接全量获取
  const pageSize = 200;
  try {
    const res = await listQuestionBankVoByPageUsingPost({
      pageSize,
      sortField: "createTime",
      sortOrder: "descend",
    });
    // @ts-ignore
    questionBankList = res.data.records ?? [];
  } catch (e) {
    message.error("获取题库列表失败，" + e.message);
  }
  return (
    <div id="banksPage" className="max-width-content">
      <BanksPageClient initialQuestionBankList={questionBankList} />
    </div>
  );
}






