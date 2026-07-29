import React, { useRef } from 'react'
import { Button, Divider, Input, Form, InputNumber } from 'antd'
import { Formik, FormikProps } from 'formik'
import { useDispatch, useSelector } from 'react-redux'
import { merge } from 'lodash'

import Modals from 'src/Components/modal'
import { RecruiterDataType, RecruiterModalType } from 'src/types/module'
import { ltrim } from 'src/util/helper'
import { recruiterEditFormSchema } from 'src/validators/admin'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncEditRecruiter,
  asyncGetRecruiter,
} from 'src/redux/slices/adminSlice'

const RecruiterEditModal = ({
  openModal,
  setOpenModal,
  messageApi,
  modalData,
}: {
  openModal: boolean
  setOpenModal: Function
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messageApi: any
  modalData: RecruiterModalType
}) => {
  const formRef = useRef<FormikProps<RecruiterDataType>>(null)
  const dispatch = useDispatch<AppThunkDispatch>()
  const { editLoading, pagination } = useSelector((state: RootState) => ({
    editLoading: state.admin.editRecruiter.loading,
    pagination: state.admin.getRecruiter.pagination,
  }))

  const footerElem = [
    <Button key="back" onClick={() => setOpenModal(false)}>
      Cancel
    </Button>,
    <Button
      type="primary"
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

  const initialValue: RecruiterDataType = {
    user_name: '',
    email_address: '',
    mobile_number: '',
  }

  return (
    <Modals
      title={'Edit Recruiter'}
      open={openModal}
      setOpen={setOpenModal}
      footer={footerElem}
      width={700}
    >
      <Formik
        innerRef={formRef}
        validationSchema={recruiterEditFormSchema}
        initialValues={merge(initialValue, { ...modalData.data })}
        onSubmit={(values: RecruiterDataType) => {
          const response = dispatch(asyncEditRecruiter(values))
          //  eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-explicit-any
          response?.then((res: any) => {
            if (res.payload?.data?.status === 200) {
              messageApi.open({
                type: 'success',
                content: res.payload?.data?.message,
              })
              dispatch(
                asyncGetRecruiter({
                  page: pagination.page,
                  pageSize: pagination.pageSize,
                })
              )
              setOpenModal(false)
            } else {
              messageApi.open({
                type: 'error',
                content: res.payload?.message || 'Something went wrong',
              })
            }
          })
        }}
      >
        {({
          handleChange,
          handleSubmit,
          setFieldValue,
          values,
          errors,
          touched,
        }) => (
          <div
            className="custom-scrollbar"
            style={{ maxHeight: '50vh', overflowY: 'auto' }}
          >
            <Divider style={{ margin: '10px 0' }} />
            <Form className="candidate-form" onFinish={handleSubmit}>
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="name" className="form-label required">
                  Name
                </label>
                <Input
                  type="text"
                  name="user_name"
                  className="form-input"
                  placeholder="Enter Name"
                  onChange={handleChange}
                  value={values?.user_name ? ltrim(values?.user_name) : ''}
                  status={`${
                    (errors.user_name && touched.user_name && 'error') || ''
                  }`}
                />
              </Form.Item>
              {errors.user_name && touched.user_name && (
                <small id="user_name-help" className="error-message">
                  {errors.user_name}
                </small>
              )}
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="email" className="form-label required">
                  Email
                </label>
                <Input
                  type="text"
                  name="email_address"
                  className="form-input"
                  placeholder="Enter Email"
                  onChange={handleChange}
                  value={
                    values?.email_address ? ltrim(values?.email_address) : ''
                  }
                  status={`${
                    (errors.email_address &&
                      touched.email_address &&
                      'error') ||
                    ''
                  }`}
                />
              </Form.Item>
              {errors.email_address && touched.email_address && (
                <small id="email_address-help" className="error-message">
                  {errors.email_address}
                </small>
              )}
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="phone" className="form-label required">
                  Phone Number
                </label>
                <InputNumber
                  id="phone"
                  name="mobile_number"
                  value={
                    values?.mobile_number
                      ? ltrim(values.mobile_number.toString())
                      : ''
                  }
                  onChange={(value) => setFieldValue('mobile_number', value)}
                  className="form-inputNumber"
                  placeholder="Enter phone number"
                  status={`${
                    (errors.mobile_number &&
                      touched.mobile_number &&
                      'error') ||
                    ''
                  }`}
                  onKeyDown={(e) => {
                    const isNumeric = /^[0-9]*$/
                    const isBackspace = e.key === 'Backspace'
                    if (!isNumeric.test(e.key) && !isBackspace) {
                      e.preventDefault()
                    }
                  }}
                />
              </Form.Item>
              {errors.mobile_number && touched.mobile_number && (
                <small id="mobile_number-help" className="error-message">
                  {errors.mobile_number}
                </small>
              )}
            </Form>
          </div>
        )}
      </Formik>
    </Modals>
  )
}

export default RecruiterEditModal
