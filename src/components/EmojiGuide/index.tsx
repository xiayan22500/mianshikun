"use client";
import React, { useState } from 'react';
import { Button, Tooltip } from 'antd';
import { QuestionCircleOutlined } from '@ant-design/icons';
import './index.css';

const EmojiGuide: React.FC = () => {
  const [visible, setVisible] = useState(false);

  const emojiExamples = [
    { emoji: '😊', desc: '开心' },
    { emoji: '👍', desc: '点赞' },
    { emoji: '❤️', desc: '爱心' },
    { emoji: '🎉', desc: '庆祝' },
    { emoji: '💡', desc: '想法' },
    { emoji: '🔥', desc: '热门' },
    { emoji: '✨', desc: '精彩' },
    { emoji: '👏', desc: '鼓掌' },
  ];

  const guideContent = (
    <div className="emoji-guide-content">
      <div className="emoji-guide-title">💡 使用表情让评论更生动</div>
      <div className="emoji-guide-tips">
        <p>• 点击评论框下方的&ldquo;表情&rdquo;按钮选择表情</p>
        <p>• 表情会自动插入到光标位置</p>
        <p>• 支持搜索表情，输入关键词快速找到想要的表情</p>
      </div>
      <div className="emoji-guide-examples">
        <div className="emoji-guide-examples-title">常用表情：</div>
        <div className="emoji-guide-examples-list">
          {emojiExamples.map((item, index) => (
            <div key={index} className="emoji-guide-example-item">
              <span className="emoji-guide-emoji">{item.emoji}</span>
              <span className="emoji-guide-desc">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Tooltip
      title={guideContent}
      placement="topLeft"
      trigger="click"
      visible={visible}
      onVisibleChange={setVisible}
    >
      <Button
        type="text"
        icon={<QuestionCircleOutlined />}
        className="emoji-guide-button"
        size="small"
      >
        表情使用帮助
      </Button>
    </Tooltip>
  );
};

export default EmojiGuide;
