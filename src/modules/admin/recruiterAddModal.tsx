import React, { useRef } from 'react'
import { Button, Divider, Input, Form, InputNumber } from 'antd'
import { Formik, FormikProps } from 'formik'
import { LockOutlined } from '@ant-design/icons'
import { useDispatch, useSelector } from 'react-redux'

import Modals from 'src/Components/modal'
import { RecruiterDataType } from 'src/types/module'
import { ltrim } from 'src/util/helper'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncAddRecruiter,
  asyncGetRecruiter,
} from 'src/redux/slices/adminSlice'
import { recruiterAddFormSchema } from 'src/validators/admin'

const RecruiterAddModal = ({
  openModal,
  setOpenModal,
  messageApi,
}: {
  openModal: boolean
  setOpenModal: Function
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messageApi: any
}) => {
  const formRef = useRef<FormikProps<RecruiterDataType>>(null)
  const dispatch = useDispatch<AppThunkDispatch>()
  const { addLoading, pagination } = useSelector((state: RootState) => ({
    addLoading: state.admin.addRecruiter.loading,
    pagination: state.admin.getRecruiter.pagination,
  }))

  const footerElem = [
    <Button key="back" onClick={() => setOpenModal(false)}>
      Cancel
    </Button>,
    <Button
      type="primary"
      key="submit"
      loading={addLoading}
      onClick={() => {
        if (formRef.current) {
          formRef.current.handleSubmit()
        }
      }}
    >
      Submit
    </Button>,
  ]

  const initialValue: RecruiterDataType = {
    user_name: '',
    email_address: '',
    mobile_number: '',
    password: '',
  }

  return (
    <Modals
      title={'Add Recruiter'}
      open={openModal}
      setOpen={setOpenModal}
      footer={footerElem}
      width={700}
    >
      <Formik
        innerRef={formRef}
        validationSchema={recruiterAddFormSchema}
        initialValues={initialValue}
        onSubmit={(values: RecruiterDataType) => {
          const response = dispatch(asyncAddRecruiter(values))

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
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="password" className="form-label required">
                  Password
                </label>
                <Input.Password
                  id="password"
                  name="password"
                  prefix={<LockOutlined className="site-form-item-icon" />}
                  placeholder="Enter Password"
                  value={values?.password ? ltrim(values?.password) : ''}
                  onChange={handleChange}
                  status={`${
                    (errors.password && touched.password && 'error') || ''
                  }`}
                  style={{ padding: '10px' }}
                />
              </Form.Item>
              {errors.password && touched.password && (
                <small id="password-help" className="error-message">
                  {errors.password}
                </small>
              )}
            </Form>
          </div>
        )}
      </Formik>
    </Modals>
  )
}

export default RecruiterAddModal
