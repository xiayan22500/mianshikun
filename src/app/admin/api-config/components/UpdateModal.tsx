import { ProColumns, ProTable } from "@ant-design/pro-components";
import { Modal } from "antd";
import React from "react";
import { updateApiConfigUsingPost } from "@/src/api/apiConfigController";
import { message } from "antd";

interface UpdateModalProps {
  visible: boolean;
  columns: ProColumns<API.ApiConfig>[];
  oldData?: API.ApiConfig;
  onSubmit: () => void;
  onCancel: () => void;
}

const UpdateModal: React.FC<UpdateModalProps> = (props) => {
  const { visible, columns, oldData, onSubmit, onCancel } = props;

  if (!oldData) {
    return <></>;
  }

  return (
    <Modal
      destroyOnClose
      title="更新 API 配置"
      open={visible}
      footer={null}
      onCancel={() => {
        onCancel?.();
      }}
    >
      <ProTable
        type="form"
        columns={columns}
        form={{
          initialValues: oldData,
        }}
        onSubmit={async (values: API.ApiConfigUpdateRequest) => {
          const success = await updateApiConfigUsingPost({
            ...values,
            id: oldData.id,
          });
          if (success.code === 0) {
            message.success("更新成功");
            onSubmit?.();
          } else {
            message.error("更新失败，" + success.message);
          }
        }}
      />
    </Modal>
  );
};
export default UpdateModal;
