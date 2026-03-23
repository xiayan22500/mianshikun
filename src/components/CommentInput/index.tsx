"use client";
import React, { useState } from 'react';
import { Button, Input, message, Avatar } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { addCommentUsingPost } from '@/src/api/questionCommentController';
import { useSelector } from 'react-redux';
import { RootState } from '@/src/stores';
import EmojiPickerComponent from '@/src/components/EmojiPicker';
import EmojiGuide from '@/src/components/EmojiGuide';
import './index.css';

const { TextArea } = Input;

interface CommentInputProps {
  questionId: number;
  parentId?: number;
  onCommentAdded?: () => void;
  placeholder?: string;
}

const CommentInput: React.FC<CommentInputProps> = ({ 
  questionId, 
  parentId, 
  onCommentAdded,
  placeholder = ""
}) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const loginUser = useSelector((state: RootState) => state.loginUser);

  const handleEmojiSelect = (emoji: string) => {
    setContent(prev => prev + emoji);
  };

  const handleSubmit = async () => {
    if (!content.trim()) {
      message.warning('请输入评论内容');
      return;
    }

    if (!loginUser.id) {
      message.warning('请先登录');
      return;
    }

    try {
      setLoading(true);
      await addCommentUsingPost({
        questionId,
        content: content.trim(),
        parentId
      });
      message.success(parentId ? '回复成功' : '评论成功');
      setContent('');
      onCommentAdded?.();
    } catch (error: any) {
      console.error('发表评论失败:', error);
      message.error('发表评论失败：' + (error.message || '未知错误'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="comment-input">
      <div className="comment-input-header">
        <Avatar 
          src={loginUser.userAvatar || "/assets/notLoginUser.png"} 
          size={32}
        />
        <div className="comment-input-content">
          <TextArea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={placeholder}
            autoSize={{ minRows: 3, maxRows: 6 }}
            className="comment-textarea"
          />
          <div className="comment-input-actions">
            <div className="comment-input-tools">
              <EmojiPickerComponent 
                onEmojiSelect={handleEmojiSelect}
                disabled={!loginUser.id}
              />
              <EmojiGuide />
            </div>
            <Button 
              type="primary" 
              icon={<SendOutlined />}
              onClick={handleSubmit}
              loading={loading}
              disabled={!content.trim()}
            >
              {parentId ? '回复' : '发表评论'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentInput;
