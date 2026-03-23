import { Button, Form, message, Modal, Select, Spin } from "antd";
import React, { useEffect, useState } from "react";
import { listQuestionBankByPageUsingPost } from "@/src/api/questionBankController";
import { batchAddQuestionsToBankUsingPost } from "@/src/api/questionBankQuestionController";

interface Props {
  questionIdList?: number[];
  visible: boolean;
  onSubmit: () => void;
  onCancel: () => void;
}

/**
 * 批量向题库添加题目弹窗
 * @param props
 * @constructor
 */
const BatchAddQuestionsToBankModal: React.FC<Props> = (props) => {
  const { questionIdList = [], visible, onCancel, onSubmit } = props;
  const [form] = Form.useForm();
  const [questionBankList, setQuestionBankList] = useState<
    API.QuestionBank[]
  >([]);
  const [loading, setLoading] = useState(false);

  /**
   * 提交
   *
   * @param values
   */
  const doSubmit = async (values: API.QuestionBankQuestionBatchAddRequest) => {
    const hide = message.loading("正在操作");
    const questionBankId = values.questionBankId;
    if (!questionBankId) {
      return;
    }
    try {
      await batchAddQuestionsToBankUsingPost({
        questionBankId,
        questionIdList,
      });
      hide();
      message.success("操作成功");
      onSubmit?.();
    } catch (error: any) {
      hide();
      message.error("操作失败，" + error.message);
    }
  };

  // 获取题库列表
  const getQuestionBankList = async () => {
    // 题库数量不多，直接全量获取
    const pageSize = 200;
    setLoading(true);

    try {
      const res = await listQuestionBankByPageUsingPost({
        pageSize,
        sortField: "createTime",
        sortOrder: "descend",
      });
      
      console.log("题库列表API响应:", res);
      
      // 修复数据结构访问问题
      if (res && res.data && res.data.code === 0 && res.data.data) {
        const records = res.data.data.records ?? [];
        console.log("获取到的题库列表:", records);
        if (records.length > 0) {
          setQuestionBankList(records);
          message.success(`成功加载 ${records.length} 个题库`);
        } else {
          message.warning("暂无题库数据");
          setQuestionBankList([]);
        }
      } else {
        console.error("获取题库列表失败:", res);
        message.error("获取题库列表失败: " + (res?.data?.message || "未知错误"));
        setQuestionBankList([]);
      }
    } catch (e: any) {
      console.error("获取题库列表异常:", e);
      message.error("获取题库列表失败，" + (e.message || e));
      setQuestionBankList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (visible) {
      getQuestionBankList();
    } else {
      // 弹窗关闭时重置状态
      setQuestionBankList([]);
      setLoading(false);
      form.resetFields();
    }
  }, [visible]);

  return (
    <Modal
      destroyOnClose
      title={"批量向题库添加题目"}
      open={visible}
      footer={null}
      onCancel={() => {
        onCancel?.();
      }}
    >
      <Form form={form} style={{ marginTop: 24 }} onFinish={doSubmit}>
        <Form.Item 
          label="选择题库" 
          name="questionBankId"
          rules={[{ required: true, message: '请选择题库' }]}
        >
          <Spin spinning={loading}>
            <Select
              style={{ width: "100%" }}
              placeholder={loading ? "正在加载题库..." : "请选择题库"}
              showSearch
              optionFilterProp="children"
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
              }
              options={questionBankList.map((questionBank) => {
                return {
                  label: questionBank.title || `题库${questionBank.id}`,
                  value: questionBank.id,
                };
              })}
              notFoundContent={loading ? "正在加载..." : (questionBankList.length === 0 ? "暂无题库数据" : "未找到匹配的题库")}
            />
          </Spin>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            提交
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};
export default BatchAddQuestionsToBankModal;
