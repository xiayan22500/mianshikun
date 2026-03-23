"use client";
import React, { useState, useEffect } from 'react';
import { Flex, Menu, message } from "antd";
import Title from "antd/es/typography/Title";
import Sider from "antd/es/layout/Sider";
import { Content } from "antd/es/layout/layout";
import Link from "next/link";
import { getQuestionBankVoByIdUsingGet } from "@/src/api/questionBankController";
import { getQuestionVoByIdUsingGet } from "@/src/api/questionController";
import { getMyUserUsingGet } from "@/src/api/userController";
import QuestionCard from "@/src/components/QuestionCard";
import BankQuestionNavigation from "@/src/components/BankQuestionNavigation";
import AIChat from "@/src/components/AIChat";
import VipGuide from "@/src/components/VipGuide";
import QuestionViewTracker from "@/src/components/QuestionViewTracker";
import CommentList from "@/src/components/CommentList";
import { useRecentPractice } from "@/src/hooks/useRecentPractice";
import { useSelector } from 'react-redux';
import { RootState } from '@/src/stores';

interface BankQuestionDetailClientProps {
  questionBankId: string;
  questionId: string;
}

const BankQuestionDetailClient: React.FC<BankQuestionDetailClientProps> = ({ 
  questionBankId, 
  questionId 
}) => {
  const [bank, setBank] = useState<API.QuestionBankVO | null>(null);
  const [question, setQuestion] = useState<API.QuestionVO | null>(null);
  const [userInfo, setUserInfo] = useState<API.UserVO | null>(null);
  const [loading, setLoading] = useState(true);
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

  // 获取题库详情
  const fetchBank = async () => {
    try {
      const res = await getQuestionBankVoByIdUsingGet({
        id: questionBankId,
        needQueryQuestionList: true,
        pageSize: 200,
      });
      console.log('题库详情API响应:', res);
      if (res.data) {
        setBank(res.data);
      } else {
        throw new Error('题库信息API返回数据为空');
      }
    } catch (e: any) {
      console.error('获取题库详情失败:', e);
      message.error("获取题库详情失败：" + e.message);
    }
  };

  // 获取题目详情
  const fetchQuestion = async () => {
    try {
      console.log('原始questionId:', questionId, '类型:', typeof questionId);
      
      const res = await getQuestionVoByIdUsingGet({
        id: questionId as any,
      });
      console.log('题目详情API响应:', res);
      if (res.data) {
        setQuestion(res.data);
      } else {
        console.log('API响应数据结构:', res);
        throw new Error('题目信息API返回数据为空');
      }
    } catch (e: any) {
      console.error('获取题目详情失败:', e);
      message.error("获取题目详情失败：" + e.message);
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

  // 加载所有数据
  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchBank(),
        fetchQuestion(),
        fetchUserInfo()
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [questionBankId, questionId]);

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

  if (!bank) {
    return <div>获取题库详情失败，请刷新重试</div>;
  }

  if (!question) {
    return <div>获取题目详情失败，请刷新重试</div>;
  }

  // 题目菜单列表
  const questionMenuItemList = (bank.questionPage?.records || []).map((q) => {
    return {
      label: (
        <Link href={`/bank/${questionBankId}/question/${q.id}`}>{q.title}</Link>
      ),
      key: q.id,
    };
  });

  return (
    <div id="bankQuestionPage">
      <Flex gap={24}>
        <Sider width={240} theme="light" style={{ padding: "24px 0" }}>
          <Title level={4} style={{ padding: "0 20px" }}>
            {bank.title}
          </Title>
          <Menu items={questionMenuItemList} selectedKeys={[question.id]} />
        </Sider>
        <Content>
          <QuestionViewTracker questionId={question.id} />
          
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
          
          <BankQuestionNavigation 
            questionBankId={questionBankId}
            questionList={bank.questionPage?.records || []}
            currentQuestionId={questionId}
            currentQuestionTitle={question.title}
          />
          
          {/* 评论区域 */}
          <CommentList questionId={question.id} />
        </Content>
      </Flex>
    </div>
  );
};

export default BankQuestionDetailClient;
