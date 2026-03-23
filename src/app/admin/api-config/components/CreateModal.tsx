import { ProColumns, ProTable } from "@ant-design/pro-components";
import { Modal } from "antd";
import React from "react";
import { addApiConfigUsingPost } from "@/src/api/apiConfigController";
import { message } from "antd";

interface CreateModalProps {
  visible: boolean;
  columns: ProColumns<API.ApiConfig>[];
  onSubmit: () => void;
  onCancel: () => void;
}

const CreateModal: React.FC<CreateModalProps> = (props) => {
  const { visible, columns, onSubmit, onCancel } = props;

  return (
    <Modal
      destroyOnClose
      title="新建 API 配置"
      open={visible}
      footer={null}
      onCancel={() => {
        onCancel?.();
      }}
    >
      <ProTable
        type="form"
        columns={columns}
        onSubmit={async (values: API.ApiConfigAddRequest) => {
          const success = await addApiConfigUsingPost(values);
          if (success.code === 0) {
            message.success("创建成功");
            onSubmit?.();
          } else {
            message.error("创建失败，" + success.message);
          }
        }}
      />
    </Modal>
  );
};
export default CreateModal;
