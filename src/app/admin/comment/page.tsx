"use client";
import {
  deleteCommentUsingPost,
  getCommentListForAdminUsingPost,
} from "@/src/api/questionCommentController";
import { DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { PageContainer, ProTable } from "@ant-design/pro-components";
import { Button, message, Space, Typography, Popconfirm, Tag, Tooltip } from "antd";
import React, { useRef } from "react";
import { formatDistanceToNow } from "date-fns";
import { zhCN } from "date-fns/locale";

const { Text, Paragraph } = Typography;

/**
 * 评论管理页面
 *
 * @constructor
 */
const CommentAdminPage: React.FC = () => {
  const actionRef = useRef<ActionType>();

  /**
   * 删除评论
   *
   * @param row
   */
  const handleDelete = async (row: API.QuestionCommentVO) => {
    const hide = message.loading("正在删除");
    if (!row) return true;
    try {
      await deleteCommentUsingPost({
        commentId: row.id as any,
      });
      hide();
      message.success("评论已从数据库中永久删除");
      actionRef?.current?.reload();
      return true;
    } catch (error: any) {
      hide();
      message.error("删除失败，" + error.message);
      return false;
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

  /**
   * 表格列配置
   */
  const columns: ProColumns<API.QuestionCommentVO>[] = [
    {
      title: "ID",
      dataIndex: "id",
      valueType: "text",
      hideInForm: true,
      width: 80,
    },
    {
      title: "题目标题",
      dataIndex: "questionTitle",
      valueType: "text",
      width: 200,
      ellipsis: true,
      render: (_, record) => (
        <Tooltip title={record.questionTitle}>
          <div style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {record.questionTitle || `题目ID: ${record.questionId}`}
          </div>
        </Tooltip>
      ),
    },
    {
      title: "用户",
      dataIndex: "user",
      valueType: "text",
      width: 120,
      render: (_, record) => (
        <div>
          <div>{record.user?.userName || '匿名用户'}</div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            ID: {record.user?.id}
          </Text>
        </div>
      ),
    },
    {
      title: "评论内容",
      dataIndex: "content",
      valueType: "textarea",
      ellipsis: true,
      width: 300,
      render: (_, record) => (
        <Tooltip title={record.content}>
          <Paragraph 
            ellipsis={{ rows: 2, expandable: false }}
            style={{ margin: 0, maxWidth: 280 }}
          >
            {record.content}
          </Paragraph>
        </Tooltip>
      ),
    },
    {
      title: "父评论ID",
      dataIndex: "parentId",
      valueType: "text",
      width: 100,
      hideInSearch: true,
      render: (_, record) => record.parentId ? (
        <Tag color="blue">回复 #{record.parentId}</Tag>
      ) : (
        <Tag color="green">主评论</Tag>
      ),
    },
    {
      title: "点赞数",
      dataIndex: "likeCount",
      valueType: "text",
      width: 80,
      hideInSearch: true,
      render: (_, record) => (
        <Tag color="red">{record.likeCount || 0}</Tag>
      ),
    },
    {
      title: "收藏数",
      dataIndex: "collectCount",
      valueType: "text",
      width: 80,
      hideInSearch: true,
      render: (_, record) => (
        <Tag color="orange">{record.collectCount || 0}</Tag>
      ),
    },
    {
      title: "回复数",
      dataIndex: "replyCount",
      valueType: "text",
      width: 80,
      hideInSearch: true,
      render: (_, record) => (
        <Tag color="purple">{record.replyCount || 0}</Tag>
      ),
    },
    {
      title: "创建时间",
      sorter: true,
      dataIndex: "createTime",
      valueType: "dateTime",
      hideInSearch: true,
      width: 120,
      render: (_, record) => (
        <div>
          <div>{formatTime(record.createTime || '')}</div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {record.createTime}
          </Text>
        </div>
      ),
    },
    {
      title: "操作",
      dataIndex: "option",
      valueType: "option",
      width: 120,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => {
              // 可以添加查看详情功能
              message.info(`查看评论详情: ${record.id}`);
            }}
          >
            查看
          </Button>
          <Popconfirm
            title="确认物理删除该评论？"
            description="此操作将从数据库中永久删除该评论及其所有子评论、点赞、收藏记录，无法恢复！"
            okText="确认删除"
            cancelText="取消"
            onConfirm={() => handleDelete(record)}
          >
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer>
      <ProTable<API.QuestionCommentVO>
        headerTitle={"评论管理"}
        actionRef={actionRef}
        rowKey="id"
        search={{
          labelWidth: 120,
        }}
        request={async (params, sort, filter) => {
          const sortField = Object.keys(sort)?.[0];
          const sortOrder = sort?.[sortField] ?? 'desc';
          // @ts-ignore
          const { data, code } = await getCommentListForAdminUsingPost({
            ...params,
            sortField: sortField || 'createTime',
            sortOrder: sortOrder || 'desc',
            ...filter,
          } as API.CommentQueryRequest);

          return {
            success: code === 0,
            // @ts-ignore
            data: data?.records || [],
            // @ts-ignore
            total: Number(data?.total) || 0,
          };
        }}
        columns={columns}
        scroll={{ x: 1200 }}
      />
    </PageContainer>
  );
};

export default CommentAdminPage;
