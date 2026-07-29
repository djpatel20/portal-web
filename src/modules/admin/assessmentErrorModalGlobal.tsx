import React from 'react'
import { Button, Modal, Spin, Table } from 'antd'

const { Column } = Table

const AssessmentErrorModalGlobal = ({
  open,
  title,
  setOpen,
  apiData,
}: {
  open: boolean
  title?: string
  setOpen: Function
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  apiData: any[]
}) => {
  const footerElem = [
    <Button key="back" onClick={() => setOpen(false)}>
      Cancel
    </Button>,
    <Button type="primary" key="submit" onClick={() => setOpen(false)}>
      OK
    </Button>,
  ]

  const handleCancel = () => {
    setOpen(false)
  }

  return (
    <Modal
      title={title}
      visible={open}
      onCancel={handleCancel}
      footer={footerElem}
      width={700}
    >
      {Array.isArray(apiData) && apiData.length > 0 ? (
        <Table
          dataSource={apiData}
          bordered
          pagination={false}
          // scroll={{ y: 100 }}
        >
          {/* <Column title="Index No" dataIndex="index_no" key="index_no" />
          <Column
            title="Technology"
            dataIndex="technology_id"
            key="technology_id"
          />
          <Column
            title="Experience"
            dataIndex="experience_id"
            key="experience_id"
          /> */}
          <Column title="Error Message" dataIndex="message" key="message" />
        </Table>
      ) : (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Spin size="large" />
        </div>
      )}
    </Modal>
  )
}

export default AssessmentErrorModalGlobal
