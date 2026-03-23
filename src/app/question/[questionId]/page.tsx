import QuestionDetailClient from "@/src/components/QuestionDetailClient";
import "./index.css";

/**
 * 题目详情页
 * @constructor
 */
export default function QuestionPage({ params }) {
  const { questionId } = params;

  return (
    <QuestionDetailClient questionId={questionId} />
  );
}
