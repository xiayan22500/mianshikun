import React from "react";
import { GithubOutlined, WechatOutlined, ZhihuOutlined, MailOutlined } from "@ant-design/icons";
import Image from "next/image";
import Link from "next/link";
import "./index.css";

/**
 * 全局底部栏组件
 */
export default function GlobalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="global-footer-new">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <Image className="footer-logo-img" src="/assets/logo.png" alt="Logo" width={32} height={32} />
              <span className="logo-text">面试坤</span>
            </div>
            <p className="brand-desc">
              一站式程序员面试刷题平台，海量大厂真题，AI 智能辅助，助你从容应对每一场面试。
            </p>
            <div className="social-links">
              <a href="https://gitee.com/chen22500/mianshikun" target="_blank" rel="noreferrer"><GithubOutlined /></a>
              <a href="#"><WechatOutlined /></a>
              <a href="#"><ZhihuOutlined /></a>
              <a href="mailto:contact@mianshikun.com"><MailOutlined /></a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="link-group">
              <h4>产品</h4>
              <Link href="/banks">题库大全</Link>
              <Link href="/questions">最新题目</Link>
              <Link href="/vip">会员服务</Link>
              <Link href="/mock-interview">模拟面试</Link>
            </div>
            <div className="link-group">
              <h4>资源</h4>
              <Link href="/study-routes/java">学习路线</Link>
              <Link href="/banks">面试面经</Link>
              <a href="https://gitee.com/chen22500/mianshikun" target="_blank" rel="noreferrer">开源仓库</a>
            </div>
            <div className="link-group">
              <h4>条款</h4>
              <Link href="/protocol">用户协议</Link>
              <Link href="/privacy">隐私政策</Link>
              <Link href="/about">关于我们</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © {currentYear} 面试坤刷题平台. All rights reserved.
          </div>
          <div className="author-info">
            Made with ❤️ by <a href="https://gitee.com/chen22500/mianshikun" target="_blank" rel="noreferrer">xiayan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
