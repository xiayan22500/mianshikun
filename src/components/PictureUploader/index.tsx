import React, { useState } from 'react';
import { Upload, message, Button } from 'antd';
import { UploadOutlined, LoadingOutlined, PlusOutlined } from '@ant-design/icons';
import type { UploadChangeParam } from 'antd/es/upload';
import type { RcFile, UploadFile, UploadProps } from 'antd/es/upload/interface';
import { uploadFileUsingPost } from '@/src/api/fileController';
import Image from 'next/image';

interface PictureUploaderProps {
  biz: string;
  value?: string;
  onChange?: (url: string) => void;
  disabled?: boolean;
}

const PictureUploader: React.FC<PictureUploaderProps> = ({ biz, value, onChange, disabled }) => {
  const [loading, setLoading] = useState(false);

  const handleChange: UploadProps['onChange'] = async (info: UploadChangeParam<UploadFile>) => {
    if (info.file.status === 'uploading') {
      setLoading(true);
      return;
    }
    if (info.file.status === 'done') {
      setLoading(false);
    }
  };

  const customRequest = async (option: any) => {
    const { onSuccess, onError, file } = option;
    setLoading(true);
    try {
      const res = await uploadFileUsingPost({ biz }, {}, file as File);
      if (res.code === 0 && res.data) {
        onChange?.(res.data);
        onSuccess?.(res.data);
        message.success('上传成功');
      } else {
        onError?.(new Error('上传失败'));
        message.error('上传失败：' + res.message);
      }
    } catch (error: any) {
      onError?.(error);
      message.error('上传失败：' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const uploadButton = (
    <div>
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>上传</div>
    </div>
  );

  return (
    <Upload
      name="file"
      listType="picture-card"
      className="avatar-uploader"
      showUploadList={false}
      customRequest={customRequest}
      onChange={handleChange}
      disabled={disabled}
    >
      {value ? (
        <img src={value} alt="picture" style={{ width: '100%' }} />
      ) : (
        uploadButton
      )}
    </Upload>
  );
};

export default PictureUploader;
