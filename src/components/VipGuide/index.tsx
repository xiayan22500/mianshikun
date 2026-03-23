"use client";
import React from 'react';
import { Button, Card } from 'antd';
import { CrownOutlined, LockOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import './index.css';

interface VipGuideProps {
  title?: string;
  description?: string;
  buttonText?: string;
  className?: string;
}

const VipGuide: React.FC<VipGuideProps> = ({
  title = "开通会员查看完整内容",
  description = "此内容为VIP专享，开通会员即可查看完整内容",
  buttonText = "开通会员",
  className = ""
}) => {
  const router = useRouter();

  const handleVipClick = () => {
    router.push('/vip');
  };

  return (
    <Card className={`vip-guide-card ${className}`}>
      <div className="vip-guide-content">
        <div className="vip-guide-icon">
          <LockOutlined />
        </div>
        <div className="vip-guide-text">
          <h3 className="vip-guide-title">{title}</h3>
          <p className="vip-guide-description">{description}</p>
        </div>
        <Button 
          type="primary" 
          size="large"
          icon={<CrownOutlined />}
          onClick={handleVipClick}
          className="vip-guide-button"
        >
          {buttonText}
        </Button>
      </div>
    </Card>
  );
};

export default VipGuide;
