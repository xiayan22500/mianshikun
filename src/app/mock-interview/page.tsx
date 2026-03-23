'use client';

import { UploadOutlined } from '@ant-design/icons';
import {
  PageContainer,
  ProForm,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { Button, Card, Form, Upload, message } from 'antd';
import React, { useState } from 'react';
import { addMockInterviewUsingPost } from '@/src/api/mockInterview';
import { useRouter } from 'next/navigation';

/**
 * 创建模拟面试页面
 * @constructor
 */
const CreateMockInterviewPage: React.FC = () => {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const [fileList, setFileList] = useState<any[]>([]);

  /**
   * 提交表单
   * @param values
   */
  const handleSubmit = async (values: any) => {
    if (!fileList || fileList.length === 0) {
      message.error('请上传简历文件');
      return;
    }
    setSubmitting(true);
    try {
      const res = await addMockInterviewUsingPost(
        {
          jobPosition: values.jobPosition,
          workExperience: values.workExperience,
        },
        fileList[0].originFileObj,
      );
      if (res.code === 0 && res.data) {
        message.success('面试创建成功，即将开始面试');
        router.push(`/mock-interview/${res.data}`);
      } else {
        message.error('创建失败，' + res.message);
      }
    } catch (error: any) {
      message.error('创建失败，' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer
        title="AI 模拟面试"
        extra={
            <Button onClick={() => router.push('/mock-interview/my')}>
                我的面试记录
            </Button>
        }
    >
      <Card>
        <ProForm
          form={form}
          onFinish={handleSubmit}
          submitter={{
            searchConfig: {
              submitText: '开始面试',
            },
            submitButtonProps: {
              loading: submitting,
            },
          }}
        >
          <ProFormText
            name="jobPosition"
            label="面试岗位"
            placeholder="请输入你想面试的岗位，例如：Java 高级开发工程师"
            rules={[{ required: true, message: '请输入面试岗位' }]}
          />
          <ProFormSelect
            name="workExperience"
            label="工作经验"
            placeholder="请选择你的工作经验"
            options={[
              { label: '应届生', value: '应届生' },
              { label: '1-3年', value: '1-3年' },
              { label: '3-5年', value: '3-5年' },
              { label: '5-10年', value: '5-10年' },
              { label: '10年以上', value: '10年以上' },
            ]}
            rules={[{ required: true, message: '请选择工作经验' }]}
          />
          <Form.Item
            label="上传简历 (PDF)"
            required
            tooltip="仅支持 PDF 格式"
          >
            <Upload
              maxCount={1}
              accept=".pdf"
              beforeUpload={() => false}
              onChange={({ fileList }) => setFileList(fileList)}
            >
              <Button icon={<UploadOutlined />}>选择简历文件</Button>
            </Upload>
          </Form.Item>
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default CreateMockInterviewPage;
