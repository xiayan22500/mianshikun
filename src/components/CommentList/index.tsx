"use client";
import React, { useState, useEffect } from 'react';
import { Tabs, Button, Spin, Empty, message } from 'antd';
import { FireOutlined, ClockCircleOutlined, StarOutlined } from '@ant-design/icons';
import { 
  getCommentTreeUsingGet,
  getMyCommentsUsingPost,
  getMyCollectedCommentsUsingPost
} from '@/src/api/questionCommentController';
import CommentItem from '@/src/components/CommentItem';
import CommentInput from '@/src/components/CommentInput';
import './index.css';

const { TabPane } = Tabs;

interface CommentListProps {
  questionId: number;
}

type SortType = 'hot' | 'newest';

const CommentList: React.FC<CommentListProps> = ({ questionId }) => {
  const [activeTab, setActiveTab] = useState('discussion');
  const [sortType, setSortType] = useState<SortType>('hot');
  const [comments, setComments] = useState<API.QuestionCommentVO[]>([]);
  const [loading, setLoading] = useState(false);
  const [replyToComment, setReplyToComment] = useState<API.QuestionCommentVO | null>(null);
  const [totalCounts, setTotalCounts] = useState({
    discussion: 0,
    my: 0,
    collected: 0
  });

  // 获取评论数据
  const fetchComments = async () => {
    try {
      setLoading(true);
      let response;
      
      if (activeTab === 'discussion') {
        response = await getCommentTreeUsingGet({ 
          questionId, 
          sortType: sortType === 'hot' ? 'hot' : 'newest' 
        });
        setComments(response.data || []);
      } else if (activeTab === 'my') {
        response = await getMyCommentsUsingPost({
          questionId,
          current: 1,
          pageSize: 20,
          sortField: sortType === 'hot' ? 'collectCount' : 'createTime',
          sortOrder: 'desc'
        });
        setComments(response.data?.records || []);
      } else if (activeTab === 'collected') {
        response = await getMyCollectedCommentsUsingPost({
          questionId,
          current: 1,
          pageSize: 20,
          sortField: sortType === 'hot' ? 'collectCount' : 'createTime',
          sortOrder: 'desc'
        });
        setComments(response.data?.records || []);
      }
    } catch (error: any) {
      console.error('获取评论失败:', error);
      message.error('获取评论失败：' + (error.message || '未知错误'));
    } finally {
      setLoading(false);
    }
  };

  // 初始化时获取所有标签页的数量
  const fetchAllCounts = async () => {
    try {
      // 获取讨论数量
      const discussionResponse = await getCommentTreeUsingGet({ 
        questionId, 
        sortType: 'newest' 
      });
      const discussionComments = discussionResponse.data || [];
      const countAllComments = (commentList: API.QuestionCommentVO[]): number => {
        let count = 0;
        for (const comment of commentList) {
          count += 1;
          if (comment.children && comment.children.length > 0) {
            count += countAllComments(comment.children);
          }
        }
        return count;
      };
      
      // 获取我的回答数量
      const myResponse = await getMyCommentsUsingPost({
        questionId,
        current: 1,
        pageSize: 1, // 只需要获取总数
        sortField: 'createTime',
        sortOrder: 'desc'
      });
      
      // 获取我的收藏数量
      const collectedResponse = await getMyCollectedCommentsUsingPost({
        questionId,
        current: 1,
        pageSize: 1, // 只需要获取总数
        sortField: 'createTime',
        sortOrder: 'desc'
      });
      
      setTotalCounts({
        discussion: countAllComments(discussionComments),
        my: myResponse.data?.total || 0,
        collected: collectedResponse.data?.total || 0
      });
    } catch (error) {
      console.error('获取评论数量失败:', error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [questionId, activeTab, sortType]);

  // 只在题目ID变化时获取所有数量
  useEffect(() => {
    fetchAllCounts();
  }, [questionId]);

  const handleCommentAdded = () => {
    fetchComments();
    fetchAllCounts(); // 重新获取所有数量
    setReplyToComment(null);
  };

  const handleReply = (comment: API.QuestionCommentVO) => {
    setReplyToComment(comment);
  };

  const getTabTitle = (key: string, count: number) => {
    const titles = {
      discussion: '回答讨论',
      my: '我的回答',
      collected: '我的收藏'
    };
    return `${titles[key as keyof typeof titles]}${count > 0 ? ` (${count})` : ''}`;
  };

  const getTotalCount = () => {
    return totalCounts[activeTab as keyof typeof totalCounts] || 0;
  };

  return (
    <div className="comment-list">
      <div className="comment-list-header">
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          className="comment-tabs"
        >
          <TabPane 
            tab={getTabTitle('discussion', getTotalCount())} 
            key="discussion"
          />
          <TabPane 
            tab={getTabTitle('my', getTotalCount())} 
            key="my"
          />
          <TabPane 
            tab={getTabTitle('collected', getTotalCount())} 
            key="collected"
          />
        </Tabs>
        
        <div className="comment-sort">
          <Button
            type={sortType === 'hot' ? 'primary' : 'default'}
            size="small"
            icon={<FireOutlined />}
            onClick={() => setSortType('hot')}
          >
            最热
          </Button>
          <Button
            type={sortType === 'newest' ? 'primary' : 'default'}
            size="small"
            icon={<ClockCircleOutlined />}
            onClick={() => setSortType('newest')}
          >
            最新
          </Button>
        </div>
      </div>

      <div className="comment-list-content">
        {/* 评论输入框 */}
        {activeTab === 'discussion' && (
          <CommentInput
            questionId={questionId}
            parentId={replyToComment?.id}
            onCommentAdded={handleCommentAdded}
            placeholder={replyToComment ? `回复 @${replyToComment.user?.userName}：` : ""}
          />
        )}

        {/* 评论列表 */}
        <Spin spinning={loading}>
          {comments.length === 0 ? (
            <Empty 
              description={activeTab === 'discussion' ? '暂无评论，快来抢沙发吧！' : '暂无数据'}
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          ) : (
            <div className="comment-items">
              {comments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  onReply={handleReply}
                  onCommentUpdated={fetchComments}
                  showDeleteButton={activeTab === 'my'}
                  isMyComment={activeTab === 'my'}
                />
              ))}
            </div>
          )}
        </Spin>
      </div>
    </div>
  );
};

export default CommentList;
