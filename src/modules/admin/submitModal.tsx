/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { Button } from 'antd'

import Modals from 'src/Components/modal'

const SubmitModal = ({
  openModal,
  setOpenModal,
  onSubmit,
}: {
  openModal: boolean
  setOpenModal: Function
  onSubmit: Function
}) => {
  const footerElem = [
    <Button key="back" htmlType="button" onClick={() => setOpenModal(false)}>
      No
    </Button>,
    <Button
      type="primary"
      htmlType="submit"
      key="submit"
      onClick={() => {
        onSubmit()
        setOpenModal(false)
      }}
    >
      Yes
    </Button>,
  ]

  return (
    <Modals
      title="Submit Test"
      open={openModal}
      setOpen={setOpenModal}
      footer={footerElem}
      width={500}
    >
      <h2>Are you sure you want to submit exam?</h2>
    </Modals>
  )
}

export default SubmitModal
