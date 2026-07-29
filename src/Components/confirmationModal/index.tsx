import React, { MouseEventHandler } from 'react'
import { Button, Modal } from 'antd'
import { BsExclamationTriangleFill } from 'react-icons/bs'

const ConfirmationModal = ({
  width,
  open,
  title,
  message,
  setOpen,
  onYes,
  loading,
}: {
  width?: number
  open: boolean
  title?: string
  message?: string
  setOpen: Function
  onYes: MouseEventHandler<HTMLButtonElement>
  loading?: boolean
}) => {
  const footerElem = [
    <Button key="back" onClick={() => setOpen(false)}>
      Cancel
    </Button>,
    <Button
      type="primary"
      key="submit"
      loading={loading ?? false}
      onClick={onYes}
    >
      Delete
    </Button>,
  ]

  const handleCancel = () => {
    setOpen(false)
  }

  return (
    <Modal
      title={title}
      open={open}
      onCancel={handleCancel}
      footer={footerElem}
      width={width ?? 500}
    >
      {message ?? (
        <h2 className="confirmationModal">
          <BsExclamationTriangleFill
            style={{
              margin: '8px 10px 10px 0',
            }}
          />
          Are you sure you want to proceed?
        </h2>
      )}
    </Modal>
  )
}

export default ConfirmationModal
