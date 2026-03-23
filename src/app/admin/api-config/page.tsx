"use client";
import CreateModal from "./components/CreateModal";
import UpdateModal from "./components/UpdateModal";
import {
  deleteApiConfigUsingPost,
  listApiConfigByPageUsingPost,
  testConnectionUsingPost,
} from "@/src/api/apiConfigController";
import { switchConfigUsingPost } from "@/src/api/apiStatsController";
import { PlusOutlined, DashboardOutlined } from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { PageContainer, ProTable } from "@ant-design/pro-components";
import { Button, message, Space, Typography, Popconfirm, Tag, Badge, Switch, Tooltip } from "antd";
import React, { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

// 厂商与模型的联动配置
const VENDOR_CONFIG = {
  OpenAI: {
    baseUrl: "https://api.openai.com/v1",
    models: ["gpt-4o", "gpt-4o-mini", "o1-preview"],
  },
  DeepSeek: {
    baseUrl: "https://api.deepseek.com",
    models: ["deepseek-reasoner", "deepseek-chat"],
  },
  Kimi: {
    baseUrl: "https://api.moonshot.cn/v1",
    models: ["moonshot-v1-128k", "moonshot-v1-32k"],
  },
  通义千问: {
    baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    models: ["qwen-vl-max", "qwen-plus"],
  },
  智谱清言: {
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    models: ["glm-4v", "glm-4"],
  },
};

/**
 * API 配置管理页面
 *
 * @constructor
 */
const ApiConfigAdminPage: React.FC = () => {
  // 是否显示新建窗口
  const [createModalVisible, setCreateModalVisible] = useState<boolean>(false);
  // 是否显示更新窗口
  const [updateModalVisible, setUpdateModalVisible] = useState<boolean>(false);
  const actionRef = useRef<ActionType>();
  // 当前用户点击的数据
  const [currentRow, setCurrentRow] = useState<API.ApiConfig>();
  const router = useRouter();

  const vendorOptions = useMemo(() => Object.keys(VENDOR_CONFIG), []);

  const getVendorByUrl = (url?: string) => {
    if (!url) return undefined;
    const normalized = url.trim();
    for (const vendor of Object.keys(VENDOR_CONFIG)) {
      const baseUrl = (VENDOR_CONFIG as any)[vendor].baseUrl as string;
      if (normalized.startsWith(baseUrl)) {
        return vendor;
      }
    }
    return undefined;
  };

  /**
   * 删除节点
   *
   * @param row
   */
  const handleDelete = async (row: API.ApiConfig) => {
    const hide = message.loading("正在删除");
    if (!row) return true;
    try {
      await deleteApiConfigUsingPost({
        id: row.id as any,
      });
      hide();
      message.success("删除成功");
      actionRef?.current?.reload();
      return true;
    } catch (error: any) {
      hide();
      message.error("删除失败，" + error.message);
      return false;
    }
  };

  /**
   * 测试连接
   * @param row
   */
  const handleTestConnection = async (row: API.ApiConfig) => {
    const hide = message.loading("正在测试连接...");
    try {
        // 构造请求参数，复用 ApiConfigAddRequest
        const request: API.ApiConfigAddRequest = {
            url: row.url,
            apiKey: row.apiKey,
            model: row.model,
            // 其他参数可选
        };
        const res = await testConnectionUsingPost(request);
        hide();
        if (res.data) {
            message.success("✅ 连接成功");
        } else {
            message.error("❌ 连接失败");
        }
    } catch (error: any) {
        hide();
        message.error("连接异常，" + error.message);
    }
  };

  /**
   * 切换配置状态
   * @param row
   */
  const handleSwitchConfig = async (checked: boolean, row: API.ApiConfig) => {
    // 如果已经是启用状态，不允许直接点击关闭（必须通过开启另一个来关闭当前）
    if (!checked && row.status === 1) {
      message.info("必须保留一个启用的模型，请开启另一个模型来切换状态");
      return;
    }

    if (checked) {
      const hide = message.loading("正在切换配置...");
      try {
        const res = await switchConfigUsingPost(row.id as number);
        hide();
        if (res.data) {
          message.success("✅ 已切换到 " + row.name);
          // 强制刷新表格以同步所有行的开关状态
          actionRef?.current?.reload();
        } else {
          message.error("切换失败");
        }
      } catch (error: any) {
        hide();
        message.error("切换失败，" + error.message);
      }
    }
  };

  /**
   * 表格列配置
   */
  const columns: ProColumns<API.ApiConfig>[] = [
    {
      title: "ID",
      dataIndex: "id",
      valueType: "text",
      hideInForm: true,
      width: 60,
    },
    {
      title: "厂商",
      dataIndex: "vendor",
      valueType: "select",
      hideInTable: true,
      hideInSearch: true,
      fieldProps: (form: any) => ({
        options: vendorOptions.map((v) => ({ label: v, value: v })),
        onChange: (value: string) => {
          const config = (VENDOR_CONFIG as any)[value];
          if (config && form?.setFieldsValue) {
            form.setFieldsValue({
              url: config.baseUrl,
              model: config.models[0],
              name: `${value}-${config.models[0]}`,
            });
          }
        },
      }),
    },
    {
      title: "模型名称",
      dataIndex: "name",
      valueType: "text",
      formItemProps: {
        rules: [{ required: true, message: "请输入模型名称" }],
      },
      render: (_, record) => (
        <Space>
          <Typography.Text strong>{record.name}</Typography.Text>
          {record.status === 1 && <Badge status="processing" text="" />}
        </Space>
      ),
    },
    {
      title: "接口地址",
      dataIndex: "url",
      valueType: "text",
      formItemProps: {
        rules: [{ required: true, message: "请输入接口地址" }],
      },
      initialValue: VENDOR_CONFIG.DeepSeek.baseUrl,
      hideInTable: true,
    },
    {
      title: "模型",
      dataIndex: "model",
      valueType: "select",
      formItemProps: {
        rules: [{ required: true, message: "请选择模型" }],
      },
      fieldProps: (form: any) => {
        if (!form) return {};
        const url = form.getFieldValue?.("url");
        const vendor = getVendorByUrl(url);
        const models = vendor ? (VENDOR_CONFIG as any)[vendor].models : [];
        return {
          options: models.map((m: string) => ({ label: m, value: m })),
          showSearch: true,
          onChange: (value: string) => {
            const currentName = form.getFieldValue?.("name");
            if (!currentName || vendorOptions.some(v => currentName.startsWith(v))) {
              form.setFieldsValue?.({ name: `${vendor}-${value}` });
            }
          }
        };
      },
      render: (_, record) => <Tag color="blue">{record.model}</Tag>,
    },
    {
      title: "API Key",
      dataIndex: "apiKey",
      valueType: "password",
      hideInTable: true,
      hideInSearch: true,
      formItemProps: {
        rules: [{ required: true, message: "请输入 API Key" }],
      },
    },
    {
      title: "最大Token",
      dataIndex: "maxTokens",
      valueType: "digit",
      hideInSearch: true,
      width: 100,
    },
    {
      title: "温度",
      dataIndex: "temperature",
      valueType: "digit",
      hideInSearch: true,
      fieldProps: {
        step: 0.1,
        min: 0,
        max: 2,
      },
      initialValue: 0.7,
      width: 80,
    },
    {
      title: "状态",
      dataIndex: "status",
      valueType: "select",
      valueEnum: {
        0: { text: "停用", status: "Default" },
        1: { text: "启用", status: "Processing" },
      },
      initialValue: 1,
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          onChange={(checked) => handleSwitchConfig(checked, record)}
          checkedChildren="启用"
          unCheckedChildren="停用"
        />
      ),
    },
    {
        title: "使用统计",
        hideInForm: true,
        hideInSearch: true,
        render: (_, record) => (
          <Space direction="vertical" size="small">
            <Tooltip title="总调用次数">
              <Tag>{record.totalUsage || 0} 次</Tag>
            </Tooltip>
            <Tooltip title="总Token消耗">
              <Tag>{record.totalTokens || 0} Tokens</Tag>
            </Tooltip>
          </Space>
        ),
    },
    {
      title: "更新时间",
      sorter: true,
      dataIndex: "updateTime",
      valueType: "dateTime",
      hideInSearch: true,
      hideInForm: true,
      width: 160,
    },
    {
      title: "操作",
      dataIndex: "option",
      valueType: "option",
      width: 200,
      render: (_, record) => (
        <Space size="middle">
          <Typography.Link
            onClick={() => handleTestConnection(record)}
          >
            测试
          </Typography.Link>
          <Typography.Link
            onClick={() => {
              setCurrentRow(record);
              setUpdateModalVisible(true);
            }}
          >
            修改
          </Typography.Link>
          <Popconfirm
            title="确认删除该配置？"
            okText="删除"
            cancelText="取消"
            onConfirm={() => handleDelete(record)}
          >
            <Typography.Link type="danger">删除</Typography.Link>
          </Popconfirm>
        </Space>
      ),
    },
  ];
  return (
    <PageContainer>
      <ProTable<API.ApiConfig>
        headerTitle={"API 配置列表"}
        actionRef={actionRef}
        rowKey="id"
        search={{
          labelWidth: 120,
        }}
        toolBarRender={() => [
          <Button
            key="dashboard"
            icon={<DashboardOutlined />}
            onClick={() => router.push("/admin/api-dashboard")}
          >
            监控面板
          </Button>,
          <Button
            type="primary"
            key="primary"
            onClick={() => {
              setCreateModalVisible(true);
            }}
          >
            <PlusOutlined /> 新建配置
          </Button>,
        ]}
        request={async (params, sort, filter) => {
          const sortField = Object.keys(sort)?.[0];
          const sortOrder = sort?.[sortField] ?? undefined;
          const { data, code } = await listApiConfigByPageUsingPost({
            ...params,
            sortField,
            sortOrder,
            ...filter,
          } as API.ApiConfigQueryRequest);

          return {
            success: code === 0,
            data: data?.records || [],
            total: Number(data?.total) || 0,
          };
        }}
        columns={columns}
        rowClassName={(record) => 
          record.status === 1 ? "active-row" : ""
        }
      />
      <CreateModal
        visible={createModalVisible}
        columns={columns}
        onSubmit={() => {
          setCreateModalVisible(false);
          actionRef.current?.reload();
        }}
        onCancel={() => {
          setCreateModalVisible(false);
        }}
      />
      <UpdateModal
        visible={updateModalVisible}
        columns={columns}
        oldData={currentRow}
        onSubmit={() => {
          setUpdateModalVisible(false);
          setCurrentRow(undefined);
          actionRef.current?.reload();
        }}
        onCancel={() => {
          setUpdateModalVisible(false);
        }}
      />
      <style jsx global>{`
        .active-row {
          background: linear-gradient(90deg, rgba(0, 212, 255, 0.05), rgba(0, 102, 255, 0.05));
        }
        .ant-pro-table {
          background: rgba(255, 255, 255, 0.98);
        }
      `}</style>
    </PageContainer>
  );
};
export default ApiConfigAdminPage;
