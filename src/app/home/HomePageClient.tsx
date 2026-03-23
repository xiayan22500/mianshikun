"use client";
import QuestionBankList from "@/src/components/QuestionBankList";
import HotQuestionsList from "@/src/components/HotQuestionsList";
import { Col, Row, Typography, Button, Space, Skeleton, message } from "antd";
import { ThunderboltOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { listQuestionBankVoByPageUsingPost } from "@/src/api/questionBankController";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import "./index.css";

const { Title, Paragraph } = Typography;

// 打字机组件
const TypewriterCode = ({ code }: { code: string }) => {
  const [displayedCode, setDisplayedCode] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < code.length) {
      const timeout = setTimeout(() => {
        setDisplayedCode((prev) => prev + code[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, code]);

  return <code>{displayedCode}<span className="cursor-blink">|</span></code>;
};

// 数字滚动组件
const CountUp = ({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <>{count}{suffix}</>;
};

interface HomePageClientProps {
  questionBankList?: API.QuestionBankVO[];
}

/**
 * 主页客户端组件
 */
const HomePageClient = (props: HomePageClientProps) => {
  const [questionBankList, setQuestionBankList] = useState<API.QuestionBankVO[]>(props.questionBankList ?? []);
  const [isLoadingBanks, setIsLoadingBanks] = useState<boolean>(!(props.questionBankList && props.questionBankList.length > 0));

  useEffect(() => {
    // 如果没有初始数据，则拉取
    if (!props.questionBankList || props.questionBankList.length === 0) {
      const fetchBanks = async () => {
        setIsLoadingBanks(true);
        try {
          const bankRes = await listQuestionBankVoByPageUsingPost({
            pageSize: 12,
            sortField: "createTime",
            sortOrder: "descend",
          });
          setQuestionBankList(bankRes.data?.records ?? []);
        } catch (e: any) {
          message.error("获取题库失败: " + e.message);
        } finally {
          setIsLoadingBanks(false);
        }
      };
      fetchBanks();
    }
  }, []);

  const codeString = `const developer = {
  name: "你",
  skills: ["算法", "数据结构"],
  dream: "大厂 Offer"
};

function prepare() {
  return 面试坤.刷题();
}

// 🚀 开始你的刷题之旅！`;

  return (
    <div id="homePage">
      {/* Hero 区域 */}
      <section className="hero-section hero-section--full">
        <div className="hero-container">
          <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-badge">
              <ThunderboltOutlined /> <span>智能面试加速器</span>
            </div>
            <Title level={1} className="hero-title">
              拿下心仪 Offer<br />
              只需<span className="hero-highlight">面试坤</span>
            </Title>
            <Paragraph className="hero-description">
              专注于企业级大厂真题，通过 AI 助力、深度解析与精准匹配，
              打造你的个人面试知识库。
            </Paragraph>
            <Space size="middle" className="hero-cta">
              <Link href="/banks">
                <Button 
                  type="primary" 
                  size="large" 
                  className="cta-primary-large"
                >
                  立即开始 <ArrowRightOutlined />
                </Button>
              </Link>
              <Link href="/questions">
                <Button 
                  size="large" 
                  className="cta-secondary-large"
                >
                  浏览题库
                </Button>
              </Link>
            </Space>
            
            {/* 统计数据卡片化 */}
            <div className="hero-stats-new">
              <div className="stat-card">
                <div className="stat-value"><CountUp end={1000} suffix="+" /></div>
                <div className="stat-label">精选真题</div>
              </div>
              <div className="stat-card">
                <div className="stat-value"><CountUp end={50} suffix="+" /></div>
                <div className="stat-label">专业题库</div>
              </div>
              <div className="stat-card">
                <div className="stat-value"><CountUp end={10} suffix="K+" /></div>
                <div className="stat-label">活跃用户</div>
              </div>
            </div>
          </motion.div>

          {/* 右侧视觉装饰 - 呼吸动画 */}
          <motion.div 
            className="hero-decoration"
            animate={{ 
              y: [0, -15, 0],
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            <div className="code-window">
              <div className="code-header">
                <div className="dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="tab">interview.js</div>
              </div>
              <div className="code-body">
                <pre>
                  <TypewriterCode code={codeString} />
                </pre>
              </div>
            </div>
            {/* 漂浮装饰物 */}
            <motion.div 
              className="decor-blob"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
        </div>
      </section>

      <section className="prefooter-cta">
        <div className="prefooter-container">
          <div className="prefooter-inner">
            <div className="prefooter-text">
              <div className="prefooter-title">准备好拿下大厂 Offer 了吗？</div>
              <div className="prefooter-subtitle">立即免费开始，建立你的面试知识库。</div>
            </div>
            <div className="prefooter-actions">
              <Link href="/banks">
                <Button type="primary" size="large" className="prefooter-btn">
                  立即免费开始 <ArrowRightOutlined />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Row gutter={[32, 32]}>
        <Col xs={24} md={16} lg={17}>
          <div className="section">
            <div className="section-header">
              <Title level={3} className="section-title">热门题库</Title>
              <Link href="/banks" className="view-more">查看全部 <ArrowRightOutlined /></Link>
            </div>
            {isLoadingBanks ? (
              <div className="bank-skeleton-grid">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <div key={idx} className="bank-skeleton-card">
                    <Skeleton.Avatar active size={64} shape="circle" />
                    <Skeleton active title={{ width: "70%" }} paragraph={{ rows: 2, width: ["100%", "85%"] }} />
                    <Skeleton active title={false} paragraph={{ rows: 1, width: "60%" }} />
                  </div>
                ))}
              </div>
            ) : (
              <QuestionBankList questionBankList={questionBankList} />
            )}
          </div>
        </Col>
        <Col xs={24} md={8} lg={7}>
          <div className="section">
            <div className="section-header">
              <Title level={3} className="section-title">热点题目</Title>
            </div>
            <HotQuestionsList limit={10} />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default HomePageClient;
