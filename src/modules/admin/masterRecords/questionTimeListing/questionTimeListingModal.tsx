/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useRef } from 'react'
import { Formik, FormikProps } from 'formik'
import { Button, Input, Divider, Form } from 'antd'
import { merge } from 'lodash'
import { useDispatch, useSelector } from 'react-redux'

import { QueTimeFormType } from 'src/types/module'
import Modals from 'src/Components/modal'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncEditQuestionTime,
  asyncGetQuestionTime,
} from 'src/redux/slices/masterRecordSlice'
import { queTimeFormSchema } from 'src/validators/admin'

const QuestionTimeModal = ({
  openModal,
  setOpenModal,
  modalData,
  messageApi,
}: {
  openModal: boolean
  setOpenModal: Function
  modalData: any
  messageApi: any
}) => {
  const dispatch = useDispatch<AppThunkDispatch>()
  const { editLoading, pagination } = useSelector((state: RootState) => ({
    editLoading: state.masterRecord.editQuestionTime.editLoading,
    pagination: state.masterRecord.getQuestionTime.pagination,
  }))
  const formRef = useRef<FormikProps<QueTimeFormType>>(null)

  const footerElem = [
    <Button key="back" onClick={() => setOpenModal(false)}>
      Cancel
    </Button>,
    <Button
      type="primary"
      htmlType="submit"
      key="submit"
      loading={editLoading}
      onClick={() => {
        if (formRef.current) {
          formRef.current.handleSubmit()
        }
      }}
    >
      Update
    </Button>,
  ]

  const initialValue: QueTimeFormType = {
    noOfQuestion: modalData.data?.noOfQuestion,
    questionTime: modalData.data?.questionTime,
  }

  return (
    <Modals
      title={'Edit Question and Time'}
      open={openModal}
      setOpen={setOpenModal}
      footer={footerElem}
      width={500}
    >
      <Formik
        innerRef={formRef}
        validationSchema={queTimeFormSchema}
        initialValues={merge(initialValue, { ...modalData?.data })}
        onSubmit={(values: QueTimeFormType) => {
          dispatch(asyncEditQuestionTime({ id: modalData.data.id, ...values }))
            .unwrap()
            .then((res: any) => {
              if (res.data.status === 200) {
                messageApi.open({
                  type: 'success',
                  content: res.data.message,
                })
                dispatch(
                  asyncGetQuestionTime({
                    page: pagination.page || 1,
                    pageSize: pagination.pageSize || 5,
                  })
                )
                setOpenModal(false)
              } else {
                messageApi.open({
                  type: 'error',
                  content: res.data.message || 'Something went wrong',
                })
              }
            })
        }}
      >
        {({ handleChange, handleSubmit, values, errors, touched }) => (
          <div
            className="custom-scrollbar"
            style={{ maxHeight: '50vh', overflowY: 'auto' }}
          >
            <Divider style={{ margin: '10px 0' }} />
            <Form onFinish={handleSubmit}>
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="noOfQuestion" className="form-label required">
                  Number of questions
                </label>
                <Input
                  type="number"
                  name="noOfQuestion"
                  className="form-input"
                  placeholder="Enter Number of questions"
                  onChange={handleChange}
                  value={values?.noOfQuestion}
                  status={`${
                    (errors.noOfQuestion && touched.noOfQuestion && 'error') ||
                    ''
                  }`}
                />
              </Form.Item>
              {errors.noOfQuestion && touched.noOfQuestion && (
                <small id="name-help" className="error-message">
                  {errors.noOfQuestion}
                </small>
              )}
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="questionTime" className="form-label required">
                  Question Time (minutes)
                </label>
                <Input
                  type="number"
                  name="questionTime"
                  className="form-input"
                  placeholder="Enter time "
                  onChange={handleChange}
                  value={values.questionTime}
                  status={`${
                    (errors.questionTime && touched.questionTime && 'error') ||
                    ''
                  }`}
                />
              </Form.Item>
              {errors.questionTime && touched.questionTime && (
                <small id="name-help" className="error-message">
                  {errors.questionTime}
                </small>
              )}
            </Form>
          </div>
        )}
      </Formik>
    </Modals>
  )
}

export default QuestionTimeModal
