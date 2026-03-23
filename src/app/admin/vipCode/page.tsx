"use client";
import {
  generateVipCodeUsingPost,
  listVipCodeByPageUsingPost,
} from "@/src/api/vipCodeController";
import {
  ModalForm,
  PageContainer,
  ProColumns,
  ProFormDigit,
  ProFormSelect,
  ProTable,
} from "@ant-design/pro-components";
import { Button, message, Tag, Typography } from "antd";
import React, { useRef, useState } from "react";
import { ActionType } from "@ant-design/pro-components";

/**
 * VIP 兑换码管理页面
 *
 * @constructor
 */
const VipCodeAdminPage: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [createModalVisible, setCreateModalVisible] = useState<boolean>(false);
  const [generatedCodes, setGeneratedCodes] = useState<API.VipCode[]>([]);

  /**
   * 生成兑换码
   *
   * @param fields
   */
  const handleGenerate = async (fields: API.VipCodeAddRequest) => {
    const hide = message.loading("正在生成");
    try {
      const res = await generateVipCodeUsingPost(fields);
      hide();
      if (res.code === 0 && res.data) {
        message.success(`成功生成 ${res.data.length} 个兑换码`);
        setGeneratedCodes(res.data);
        actionRef.current?.reload();
        return true;
      } else {
        message.error("生成失败，" + res.message);
        return false;
      }
    } catch (error: any) {
      hide();
      message.error("生成失败，" + error.message);
      return false;
    }
  };

  const columns: ProColumns<API.VipCode>[] = [
    {
      title: "兑换码",
      dataIndex: "code",
      copyable: true,
      width: 200,
    },
    {
      title: "类型",
      dataIndex: "type",
      valueEnum: {
        Monthly: { text: "月度会员", status: "Processing" },
        Yearly: { text: "年度会员", status: "Success" },
        Permanent: { text: "永久会员", status: "Warning" },
      },
      width: 120,
    },
    {
      title: "状态",
      dataIndex: "status",
      valueEnum: {
        0: { text: "未使用", status: "Default" },
        1: { text: "已使用", status: "Success" },
      },
      width: 100,
    },
    {
      title: "使用用户ID",
      dataIndex: "userId",
      hideInSearch: true,
      width: 120,
      render: (_, record) => {
        return record.userId || "-";
      },
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      valueType: "dateTime",
      hideInSearch: true,
      width: 180,
    },
    {
      title: "使用时间",
      dataIndex: "updateTime",
      valueType: "dateTime",
      hideInSearch: true,
      width: 180,
      render: (_, record) => {
        return record.status === 1 ? _ : "-";
      },
    },
  ];

  return (
    <PageContainer>
      <ProTable<API.VipCode>
        headerTitle={"兑换码列表"}
        actionRef={actionRef}
        rowKey="id"
        search={{
          labelWidth: 120,
        }}
        toolBarRender={() => [
          <Button
            type="primary"
            key="primary"
            onClick={() => {
              setCreateModalVisible(true);
              setGeneratedCodes([]);
            }}
          >
            生成兑换码
          </Button>,
        ]}
        request={async (params, sort, filter) => {
          const sortField = Object.keys(sort)?.[0];
          const sortOrder = sort?.[sortField] ?? undefined;

          const { data, code } = await listVipCodeByPageUsingPost({
            ...params,
            sortField,
            sortOrder,
            ...filter,
          } as API.VipCodeQueryRequest);

          return {
            success: code === 0,
            data: data?.records || [],
            total: Number(data?.total) || 0,
          };
        }}
        columns={columns}
      />
      <ModalForm
        title="生成兑换码"
        width="400px"
        open={createModalVisible}
        onOpenChange={setCreateModalVisible}
        onFinish={async (value) => {
          const success = await handleGenerate(value as API.VipCodeAddRequest);
          if (success) {
            return true;
          }
          return false;
        }}
      >
        <ProFormSelect
          name="type"
          label="兑换码类型"
          valueEnum={{
            Monthly: "月度会员",
            Yearly: "年度会员",
            Permanent: "永久会员",
          }}
          rules={[{ required: true, message: "请选择兑换码类型" }]}
        />
        <ProFormDigit
          name="count"
          label="生成数量"
          min={1}
          max={100}
          initialValue={1}
          rules={[{ required: true, message: "请输入生成数量" }]}
          fieldProps={{ precision: 0 }}
        />
        {generatedCodes.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <Typography.Title level={5}>已生成兑换码：</Typography.Title>
            <div
              style={{
                maxHeight: 300,
                overflow: "auto",
                padding: 12,
                background: "#f5f5f5",
                borderRadius: 4,
              }}
            >
              {generatedCodes.map((code, index) => (
                <Typography.Paragraph
                  key={index}
                  copyable={{ text: code.code }}
                  style={{ marginBottom: 8 }}
                >
                  {code.code}
                </Typography.Paragraph>
              ))}
            </div>
          </div>
        )}
      </ModalForm>
    </PageContainer>
  );
};
export default VipCodeAdminPage;
