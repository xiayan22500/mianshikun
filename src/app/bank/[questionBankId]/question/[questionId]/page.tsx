import BankQuestionDetailClient from "@/src/components/BankQuestionDetailClient";
import "./index.css";

/**
 * 题库题目详情页
 * @constructor
 */
export default function BankQuestionPage({ params }) {
  const { questionBankId, questionId } = params;

  return (
    <BankQuestionDetailClient 
      questionBankId={questionBankId} 
      questionId={questionId} 
    />
  );
}
