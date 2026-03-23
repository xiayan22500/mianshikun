"use client";
import React, { useState } from 'react';
import { Avatar, Button, message, Dropdown, Menu } from 'antd';
import { 
  LikeOutlined, 
  StarOutlined, 
  MessageOutlined, 
  MoreOutlined,
  LikeFilled,
  StarFilled
} from '@ant-design/icons';
import { 
  likeCommentUsingPost, 
  unlikeCommentUsingPost,
  collectCommentUsingPost,
  uncollectCommentUsingPost,
  deleteMyCommentUsingPost
} from '@/src/api/questionCommentController';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import './index.css';

interface CommentItemProps {
  comment: API.QuestionCommentVO;
  onReply?: (comment: API.QuestionCommentVO) => void;
  onCommentUpdated?: () => void;
  showReplyButton?: boolean;
  showDeleteButton?: boolean;
  isMyComment?: boolean;
}

const CommentItem: React.FC<CommentItemProps> = ({ 
  comment, 
  onReply, 
  onCommentUpdated,
  showReplyButton = true,
  showDeleteButton = false,
  isMyComment = false
}) => {
  const [liking, setLiking] = useState(false);
  const [collecting, setCollecting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleLike = async () => {
    if (liking) return;
    
    try {
      setLiking(true);
      if (comment.isLiked) {
        await unlikeCommentUsingPost({ commentId: comment.id! });
        message.success('取消点赞');
      } else {
        await likeCommentUsingPost({ commentId: comment.id! });
        message.success('点赞成功');
      }
      onCommentUpdated?.();
    } catch (error: any) {
      console.error('点赞操作失败:', error);
      message.error('操作失败：' + (error.message || '未知错误'));
    } finally {
      setLiking(false);
    }
  };

  const handleCollect = async () => {
    if (collecting) return;
    
    try {
      setCollecting(true);
      if (comment.isCollected) {
        await uncollectCommentUsingPost({ commentId: comment.id! });
        message.success('取消收藏');
      } else {
        await collectCommentUsingPost({ commentId: comment.id! });
        message.success('收藏成功');
      }
      onCommentUpdated?.();
    } catch (error: any) {
      console.error('收藏操作失败:', error);
      message.error('操作失败：' + (error.message || '未知错误'));
    } finally {
      setCollecting(false);
    }
  };

  const handleReply = () => {
    onReply?.(comment);
  };

  const handleDelete = async () => {
    if (deleting) return;
    
    try {
      setDeleting(true);
      await deleteMyCommentUsingPost({
        commentId: comment.id as any,
      });
      message.success('评论已删除');
      onCommentUpdated?.();
    } catch (error: any) {
      console.error('删除评论失败:', error);
      message.error('删除失败：' + (error.message || '未知错误'));
    } finally {
      setDeleting(false);
    }
  };

  const formatTime = (timeStr: string) => {
    try {
      return formatDistanceToNow(new Date(timeStr), { 
        addSuffix: true, 
        locale: zhCN 
      });
    } catch {
      return timeStr;
    }
  };

  const getMoreMenu = () => (
    <Menu>
      <Menu.Item key="report" onClick={() => message.info('举报功能开发中')}>
        举报
      </Menu.Item>
      {showDeleteButton && isMyComment && (
        <Menu.Item key="delete" onClick={handleDelete} danger>
          删除
        </Menu.Item>
      )}
    </Menu>
  );

  return (
    <div className="comment-item">
      <div className="comment-item-header">
        <Avatar 
          src={comment.user?.userAvatar || "/assets/notLoginUser.png"} 
          size={40}
        />
        <div className="comment-item-info">
          <div className="comment-user-info">
            <span className="comment-username">{comment.user?.userName || '匿名用户'}</span>
          </div>
          <div className="comment-time">
            {formatTime(comment.createTime || '')}
          </div>
        </div>
        <Dropdown overlay={getMoreMenu()} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} className="comment-more" />
        </Dropdown>
      </div>
      
      <div className="comment-content">
        <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {comment.content}
        </span>
      </div>
      
      <div className="comment-actions">
        <Button 
          type="text" 
          icon={comment.isLiked ? <LikeFilled /> : <LikeOutlined />}
          onClick={handleLike}
          loading={liking}
          className={`comment-action ${comment.isLiked ? 'liked' : ''}`}
        >
          {comment.likeCount || 0}
        </Button>
        
        <Button 
          type="text" 
          icon={comment.isCollected ? <StarFilled /> : <StarOutlined />}
          onClick={handleCollect}
          loading={collecting}
          className={`comment-action ${comment.isCollected ? 'collected' : ''}`}
        >
          {comment.collectCount || 0}
        </Button>
        
        {showReplyButton && (
          <Button 
            type="text" 
            icon={<MessageOutlined />}
            onClick={handleReply}
            className="comment-action"
          >
            回复
          </Button>
        )}
      </div>
      
      {/* 子评论 */}
      {comment.children && comment.children.length > 0 && (
        <div className="comment-children">
          {comment.children.map((child) => (
            <CommentItem
              key={child.id}
              comment={child}
              onReply={onReply}
              onCommentUpdated={onCommentUpdated}
              showReplyButton={false}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentItem;
