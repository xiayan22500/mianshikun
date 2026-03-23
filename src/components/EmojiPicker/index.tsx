"use client";
import React, { useState } from 'react';
import { Button, Popover } from 'antd';
import { SmileOutlined } from '@ant-design/icons';
import EmojiPicker from 'emoji-picker-react';
import './index.css';

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  disabled?: boolean;
}

const EmojiPickerComponent: React.FC<EmojiPickerProps> = ({ onEmojiSelect, disabled = false }) => {
  const [open, setOpen] = useState(false);

  const handleEmojiClick = (emojiData: any) => {
    onEmojiSelect(emojiData.emoji);
    setOpen(false);
  };

  const emojiButton = (
    <Button
      type="text"
      icon={<SmileOutlined />}
      disabled={disabled}
      className="emoji-picker-button"
    >
      表情
    </Button>
  );

  return (
    <Popover
      content={
        <div className="emoji-picker-container">
          <EmojiPicker
            onEmojiClick={handleEmojiClick}
            width={300}
            height={350}
            searchDisabled={false}
            skinTonesDisabled={false}
            previewConfig={{
              showPreview: true,
              defaultEmoji: '1f60a',
            }}
          />
        </div>
      }
      title="选择表情"
      trigger="click"
      open={open}
      onOpenChange={setOpen}
      placement="topLeft"
    >
      {emojiButton}
    </Popover>
  );
};

export default EmojiPickerComponent;
