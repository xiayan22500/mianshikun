"use client";
import React, { useState, useEffect } from 'react';
import { message } from 'antd';
import { getQuestionVoByIdUsingGet } from "@/src/api/questionController";
import { getMyUserUsingGet } from "@/src/api/userController";
import QuestionCard from "@/src/components/QuestionCard";
import QuestionNavigation from "@/src/components/QuestionNavigation";
import AIChat from "@/src/components/AIChat";
import VipGuide from "@/src/components/VipGuide";
import QuestionViewTracker from "@/src/components/QuestionViewTracker";
import HotQuestionsList from "@/src/components/HotQuestionsList";
import CommentList from "@/src/components/CommentList";
import { useRecentPractice } from "@/src/hooks/useRecentPractice";
import { useSelector } from 'react-redux';
import { RootState } from '@/src/stores';

interface QuestionDetailClientProps {
  questionId: string;
}

const QuestionDetailClient: React.FC<QuestionDetailClientProps> = ({ questionId }) => {
  const [question, setQuestion] = useState<API.QuestionVO | null>(null);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState<API.UserVO | null>(null);
  const loginUser = useSelector((state: RootState) => state.loginUser);
  const { recordQuestionView } = useRecentPractice();

  // 检查用户是否为VIP或管理员
  const isVipOrAdmin = () => {
    if (!userInfo) return false;
    return userInfo.userRole === 'vip' || userInfo.userRole === 'admin';
  };

  // 检查是否应该显示VIP内容
  const shouldShowVipContent = () => {
    if (!question) return true;
    return !question.isVip || isVipOrAdmin();
  };

  // 获取题目详情
  const fetchQuestion = async () => {
    try {
      setLoading(true);
      console.log('原始questionId:', questionId, '类型:', typeof questionId);
      
      // 直接使用questionId，让API处理类型转换
      console.log('使用的ID:', questionId, '类型:', typeof questionId);
      
      const res = await getQuestionVoByIdUsingGet({
        id: questionId as any, // 让TypeScript允许字符串传递
      });
      console.log('题目详情API响应:', res);
      if (res.data) {
        setQuestion(res.data);
      } else {
        console.log('API响应数据结构:', res);
        throw new Error('API返回数据为空');
      }
    } catch (e: any) {
      console.error('获取题目详情失败:', e);
      message.error("获取题目详情失败：" + e.message);
    } finally {
      setLoading(false);
    }
  };

  // 获取用户信息
  const fetchUserInfo = async () => {
    try {
      const res = await getMyUserUsingGet();
      console.log('用户信息API响应:', res);
      if (res.data) {
        setUserInfo(res.data);
      } else {
        console.log('用户信息API响应数据结构:', res);
        throw new Error('用户信息API返回数据为空');
      }
    } catch (e: any) {
      console.error('获取用户信息失败:', e);
    }
  };

  useEffect(() => {
    fetchQuestion();
    fetchUserInfo();
  }, [questionId]);

  // 当用户信息加载完成后，记录题目查看
  useEffect(() => {
    if (loginUser && loginUser.id && question && question.id) {
      console.log('准备记录题目查看:', question.id, '用户:', loginUser.id);
      recordQuestionView(question.id);
    }
  }, [loginUser, question, recordQuestionView]);

  if (loading) {
    return <div>加载中...</div>;
  }

  if (!question) {
    return <div>获取题目详情失败，请刷新重试</div>;
  }

  return (
    <div id="questionPage">
      <QuestionViewTracker questionId={question.id} />
      
      <div className="question-detail-layout">
        <div className="question-main-content">
          {/* 题目卡片 */}
          <QuestionCard question={question} />
          
          {/* VIP内容控制 */}
          {question.isVip && !isVipOrAdmin() && (
            <VipGuide 
              title="开通会员查看完整内容"
              description="此题目为VIP专享内容，开通会员即可查看完整题目和答案"
              buttonText="开通会员"
            />
          )}
          
          {/* AI助手 - 只有VIP或管理员才能使用 */}
          {isVipOrAdmin() && (
            <AIChat question={question} />
          )}
          
          {/* 题目导航 */}
          <QuestionNavigation 
            currentQuestionId={question.id} 
            currentQuestionTitle={question.title} 
          />
          
          {/* 评论区域 */}
          <CommentList questionId={question.id} />
        </div>
        
        <div className="question-sidebar">
          {/* 热门题目榜单 */}
          <HotQuestionsList limit={10} />
        </div>
      </div>
    </div>
  );
};

export default QuestionDetailClient;
