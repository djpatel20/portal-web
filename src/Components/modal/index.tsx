import React, { ReactNode } from 'react'
import { Modal } from 'antd'

const Modals = ({
  title,
  open,
  setOpen,
  children,
  footer,
  width,
}: {
  title: string
  open: boolean
  setOpen: Function
  children?: ReactNode
  footer?: ReactNode[] | false
  width?: number
}) => {
  const handleCancel = () => {
    setOpen(false)
  }
  return (
    <Modal
      title={title || 'Modal Demo'}
      open={open}
      onCancel={handleCancel}
      footer={footer}
      width={width ?? 700}
    >
      {children ?? (
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aspernatur
          sunt natus, temporibus quidem quo quibusdam. Repudiandae reiciendis
          iste consectetur consequatur, sed, iusto fugiat vitae porro illum
          nobis at, obcaecati neque.
        </p>
      )}
    </Modal>
  )
}

export default Modals
