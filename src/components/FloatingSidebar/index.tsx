"use client";
import React from "react";
import { FloatButton, Popover, Modal } from "antd";
import {
  MessageOutlined,
  PhoneOutlined,
  WechatOutlined,
  PayCircleOutlined,
} from "@ant-design/icons";

interface FloatingSidebarProps {
  wechatQrSrc?: string;
  wechatPayQrSrc?: string;
  feedbackUrl?: string;
  contactLink?: string;
}

const QRImage: React.FC<{ src?: string; alt: string; size?: number }> = ({ src, alt, size = 200 }) => {
  return (
    <div style={{ width: size + 20, height: size + 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {src ? (
        // next/image 不适用于非 App Router 客户端弹层，这里直接用 img
        <img src={src} alt={alt} style={{ width: size, height: size, objectFit: "contain" }} />
      ) : (
        <div style={{ color: "#999" }}>未配置 {alt}</div>
      )}
    </div>
  );
};

const FloatingSidebar: React.FC<FloatingSidebarProps> = ({
  wechatQrSrc = "/assets/wechat_qr.png",
  wechatPayQrSrc = "/assets/wechat_pay.png",
  feedbackUrl = "https://gitee.com/chen22500/mianshikun/issues",
  contactLink = "2250059534@qq.com",
}) => {
  const [contactOpen, setContactOpen] = React.useState(false);
  const [wechatOpen, setWechatOpen] = React.useState(false);
  const [wechatPayOpen, setWechatPayOpen] = React.useState(false);
  return (
    <FloatButton.Group
      shape="square"
      style={{ right: 24 }}
      type="default"
      trigger={undefined}
    >
      <Popover
        placement="left"
        trigger="hover"
        content={<QRImage src={wechatQrSrc} alt="微信二维码" size={240} />}
      >
        <FloatButton icon={<WechatOutlined />} onClick={() => setWechatOpen(true)} />
      </Popover>

      <Popover
        placement="left"
        trigger="hover"
        content={<QRImage src={wechatPayQrSrc} alt="微信收款码" size={240} />}
      >
        <FloatButton icon={<PayCircleOutlined />} onClick={() => setWechatPayOpen(true)} />
      </Popover>

      <a href={feedbackUrl} target="_blank" rel="noreferrer">
        <FloatButton icon={<MessageOutlined />} />
      </a>

      <FloatButton icon={<PhoneOutlined />} onClick={() => setContactOpen(true)} />

      <Modal
        title="联系我们"
        open={contactOpen}
        onCancel={() => setContactOpen(false)}
        onOk={() => setContactOpen(false)}
        okText="知道了"
      >
        <div style={{ lineHeight: 1.8 }}>
          <div>邮箱：<a href={`mailto:${contactLink}`}>{contactLink}</a></div>
          <div>微信：扫码左侧微信二维码添加</div>
          <div>QQ1：2250059534</div>
          <div>QQ2：201314377</div>
          <div>反馈：<a href={feedbackUrl} target="_blank" rel="noreferrer">Gitee Issues</a></div>
        </div>
      </Modal>

      <Modal
        footer={null}
        open={wechatOpen}
        onCancel={() => setWechatOpen(false)}
        title="微信二维码"
        width={420}
      >
        <QRImage src={wechatQrSrc} alt="微信二维码" size={360} />
      </Modal>

      <Modal
        footer={null}
        open={wechatPayOpen}
        onCancel={() => setWechatPayOpen(false)}
        title="微信收款码"
        width={420}
      >
        <QRImage src={wechatPayQrSrc} alt="微信收款码" size={360} />
      </Modal>
    </FloatButton.Group>
  );
};

export default FloatingSidebar;


