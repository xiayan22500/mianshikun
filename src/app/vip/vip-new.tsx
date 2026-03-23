"use client";
import { Button, Modal, Input, message, Row, Col } from "antd";
import { CheckCircleOutlined, CrownOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { RootState } from "@/src/stores/index";
import { useState } from "react";
import "./vip-new.css";

export default function VipPage() {
  const loginUser = useSelector((state: RootState) => state.loginUser);
  const isVip = loginUser.userRole === "vip";
  const [redeemModalVisible, setRedeemModalVisible] = useState(false);
  const [redeemCode, setRedeemCode] = useState("");
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);

  const handleRedeem = () => {
    if (!redeemCode.trim()) {
      message.error("请输入兑换码");
      return;
    }
    // TODO: 调用兑换接口
    message.success("兑换成功！");
    setRedeemModalVisible(false);
    setRedeemCode("");
  };

  const vipBenefits = [
    "解锁全部(几千道)企业高频面试题及高质量题解",
    "适用于巩固基础技术提升、实习/校招/社招求职",
    "加入永久会员交流群，享受专属面试题答疑",
    "优先处理反馈、优先补充你需要的题目题解",
    "报名参与模拟面试(限时活动)，获取上百套模拟面试视频",
    "了解大厂面试官出题思路，提升面试通过率",
    "更多会员专属功能，比如专项练习、回答讨论、沉浸式刷题、创建题目等"
  ];

  if (isVip) {
    return (
      <div className="vip-page">
        <div className="vip-header">
          <div className="vip-container">
            <h1>
              <CrownOutlined style={{ marginRight: 12 }} />
              尊贵的 VIP 会员
            </h1>
            <div className="subtitle">感谢您对面试坤的支持，愿您前程似锦</div>
          </div>
        </div>

        <div className="vip-container" style={{ marginTop: -40 }}>
          <div className="vip-status-card">
            <div style={{ display: "flex", alignItems: "center", marginBottom: 32, position: "relative", zIndex: 1 }}>
              <div style={{ flex: 1 }}>
                <h2 style={{ color: "#eaddca", margin: 0, fontSize: 24 }}>
                  {loginUser.userName}
                  <span className="vip-badge" style={{ marginLeft: 12 }}>VIP会员</span>
                </h2>
                <p style={{ color: "rgba(255,255,255,0.6)", marginTop: 8 }}>
                  会员编号：{loginUser.vipNo || "VIP2024001"}
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)" }}>有效期至</div>
                <div style={{ fontSize: 20, color: "#d4b106", fontWeight: "bold" }}>
                  {loginUser.vipExpireTime ? new Date(loginUser.vipExpireTime).toLocaleDateString() : "永久有效"}
                </div>
              </div>
            </div>

            <Row gutter={[24, 24]} style={{ position: "relative", zIndex: 1 }}>
              <Col span={8}>
                <div className="stat-box">
                  <div className="stat-value">128</div>
                  <div className="stat-label">已刷题目</div>
                </div>
              </Col>
              <Col span={8}>
                <div className="stat-box">
                  <div className="stat-value">45</div>
                  <div className="stat-label">学习天数</div>
                </div>
              </Col>
              <Col span={8}>
                <div className="stat-box">
                  <div className="stat-value">12</div>
                  <div className="stat-label">连续打卡</div>
                </div>
              </Col>
            </Row>
          </div>

          <div className="benefits-section">
            <h2 className="section-title">您的专属权益</h2>
            <Row gutter={[24, 24]}>
              {vipBenefits.map((benefit, index) => (
                <Col xs={24} md={12} lg={8} key={index}>
                  <div className="benefit-card">
                    <div className="benefit-icon">
                      <CheckCircleOutlined />
                    </div>
                    <div style={{ fontSize: 16, color: "#333", lineHeight: 1.6 }}>
                      {benefit}
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="vip-page">
      <div className="vip-header">
        <div className="vip-container">
          <h1>面试坤 VIP 会员</h1>
          <div className="subtitle">解锁全站海量面试题库，助您拿到心仪 Offer</div>
        </div>
      </div>

      <div className="vip-container" style={{ marginTop: -60 }}>
        <Row gutter={[32, 32]} justify="center">
          <Col xs={24} md={10} lg={8}>
            <div className="pricing-card">
              <div className="pricing-header">
                <h3 style={{ fontSize: 24, margin: 0 }}>月度会员</h3>
                <div className="pricing-price">
                  <span className="currency">¥</span>
                  <span className="amount">39</span>
                  <span className="period">/月</span>
                </div>
                <Button className="buy-btn" block onClick={() => message.info("暂未开放，请购买永久会员")}>
                  暂未开放
                </Button>
              </div>
              <div className="pricing-features">
                <div className="feature-item">
                  <CheckCircleOutlined className="feature-icon" />
                  <span>解锁全部题目和题解</span>
                </div>
                <div className="feature-item">
                  <CheckCircleOutlined className="feature-icon" />
                  <span>30天有效期</span>
                </div>
              </div>
            </div>
          </Col>

          <Col xs={24} md={10} lg={8}>
            <div className="pricing-card recommended">
              <div style={{ 
                position: "absolute", top: 0, right: 0, 
                background: "#f5a623", color: "white", 
                padding: "4px 12px", borderRadius: "0 0 0 12px",
                fontWeight: "bold", fontSize: 12
              }}>
                推荐
              </div>
              <div className="pricing-header">
                <h3 style={{ fontSize: 24, margin: 0, color: "#f5a623" }}>永久会员</h3>
                <div className="pricing-price">
                  <span className="currency" style={{ color: "#f5a623" }}>¥</span>
                  <span className="amount" style={{ color: "#f5a623" }}>129</span>
                  <span className="period">/永久</span>
                  <span className="original-price">原价 ¥399</span>
                </div>
                <Button 
                  type="primary" 
                  className="buy-btn" 
                  block 
                  style={{ background: "linear-gradient(90deg, #ffc500 0%, #ff9a00 100%)", border: "none" }}
                  onClick={() => setPaymentModalVisible(true)}
                >
                  立即开通
                </Button>
                <div style={{ marginTop: 16, textAlign: "center" }}>
                  <a onClick={() => setRedeemModalVisible(true)} style={{ color: "#666" }}>
                    使用兑换码
                  </a>
                </div>
              </div>
              <div className="pricing-features">
                <div className="feature-item">
                  <CheckCircleOutlined className="feature-icon" />
                  <span>永久解锁全部题目</span>
                </div>
                <div className="feature-item">
                  <CheckCircleOutlined className="feature-icon" />
                  <span>永久加入会员交流群</span>
                </div>
                <div className="feature-item">
                  <CheckCircleOutlined className="feature-icon" />
                  <span>优先获取新题更新</span>
                </div>
                <div className="feature-item">
                  <CheckCircleOutlined className="feature-icon" />
                  <span>专属客服支持</span>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        <div className="benefits-section">
          <h2 className="section-title">会员专属权益</h2>
          <Row gutter={[24, 24]}>
            {vipBenefits.map((benefit, index) => (
              <Col xs={24} md={12} lg={6} key={index}>
                <div className="benefit-card">
                  <div className="benefit-icon">
                    <CheckCircleOutlined />
                  </div>
                  <div style={{ fontSize: 15, color: "#666", lineHeight: 1.6 }}>
                    {benefit}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      <Modal
        title="兑换码开通"
        open={redeemModalVisible}
        onOk={handleRedeem}
        onCancel={() => setRedeemModalVisible(false)}
      >
        <Input
          placeholder="请输入兑换码"
          value={redeemCode}
          onChange={(e) => setRedeemCode(e.target.value)}
          size="large"
        />
      </Modal>

      <Modal
        title="微信支付"
        open={paymentModalVisible}
        onCancel={() => setPaymentModalVisible(false)}
        footer={null}
        width={360}
      >
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <img src="/assets/wechat_pay.png" alt="微信支付" style={{ width: 200, marginBottom: 16 }} />
          <p style={{ color: "#666" }}>请使用微信扫码支付</p>
          <div style={{ background: "#f5f7fa", padding: 16, borderRadius: 8, marginTop: 24 }}>
            <p style={{ margin: "0 0 8px", fontWeight: "bold" }}>支付完成后请添加客服微信</p>
            <img src="/assets/wechat_qr.png" alt="客服微信" style={{ width: 120 }} />
            <p style={{ margin: "8px 0 0", fontSize: 12, color: "#999" }}>备注：会员开通</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
