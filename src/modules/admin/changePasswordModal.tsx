/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useRef } from 'react'
import { Button, Input, Form } from 'antd'
import { LockOutlined } from '@ant-design/icons'
import { Formik, FormikProps } from 'formik'

import Modals from 'src/Components/modal'
import { ChangePasswordType } from 'src/types/module'
import { changePasswordSchema } from 'src/validators/admin'
import { ltrim } from 'src/util/helper'
import { useDispatch, useSelector } from 'react-redux'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import { asyncChangePassword } from 'src/redux/slices/authSlice'

const ChangePasswordModal = ({
  openModal,
  setOpenModal,
  messageApi,
}: {
  openModal: boolean
  setOpenModal: Function
  messageApi: any
}) => {
  const formRef = useRef<FormikProps<ChangePasswordType>>(null)
  const dispatch = useDispatch<AppThunkDispatch>()
  const { loading } = useSelector((state: RootState) => ({
    loading: state.auth.changePassword.loading,
  }))

  const footerElem = [
    <Button key="back" htmlType="button" onClick={() => setOpenModal(false)}>
      Cancel
    </Button>,
    <Button
      type="primary"
      htmlType="submit"
      key="submit"
      loading={loading}
      onClick={() => {
        if (formRef.current) {
          formRef.current.handleSubmit()
        }
      }}
    >
      Submit
    </Button>,
  ]

  const initialValues: ChangePasswordType = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }

  return (
    <Modals
      title="Change Password"
      open={openModal}
      setOpen={setOpenModal}
      footer={footerElem}
      width={500}
    >
      <Formik
        innerRef={formRef}
        initialValues={initialValues}
        validationSchema={changePasswordSchema}
        onSubmit={(values, { resetForm }) => {
          const newValue: any = { ...values }
          delete newValue?.confirmPassword
          if (newValue) {
            dispatch(asyncChangePassword(newValue)).then((res: any) => {
              if (res.payload?.status === 200) {
                messageApi.open({
                  type: 'success',
                  content: res.payload?.data?.message,
                })
                setOpenModal(false)
                resetForm()
              } else {
                messageApi.open({
                  type: 'error',
                  content: res.payload?.message || 'Something went wrong',
                })
              }
            })
          }
        }}
      >
        {({ handleSubmit, handleChange, values, errors, touched }) => (
          <Form onFinish={handleSubmit} style={{ margin: '2rem 0 2rem 0' }}>
            <div style={{ margin: '0.5rem 0' }}>
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="currentPassword1" className="required">
                  Current Password
                </label>
                <Input.Password
                  id="currentPassword1"
                  name="currentPassword"
                  prefix={<LockOutlined className="site-form-item-icon" />}
                  placeholder="Current Password"
                  value={
                    values?.currentPassword
                      ? ltrim(values?.currentPassword)
                      : ''
                  }
                  onChange={handleChange}
                  status={`${
                    (errors.currentPassword &&
                      touched.currentPassword &&
                      'error') ||
                    ''
                  }`}
                />
              </Form.Item>
              {errors.currentPassword && touched.currentPassword && (
                <small id="name-help" className="error-message">
                  {errors.currentPassword}
                </small>
              )}
            </div>
            <div style={{ margin: '1rem 0' }}>
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="newPassword1" className="required">
                  New Password
                </label>
                <Input.Password
                  id="newPassword1"
                  name="newPassword"
                  prefix={<LockOutlined className="site-form-item-icon" />}
                  placeholder="New Password"
                  value={values?.newPassword ? ltrim(values?.newPassword) : ''}
                  onChange={handleChange}
                  status={`${
                    (errors.newPassword && touched.newPassword && 'error') || ''
                  }`}
                />
              </Form.Item>
              {errors.newPassword && touched.newPassword && (
                <small id="name-help" className="error-message">
                  {errors.newPassword}
                </small>
              )}
            </div>
            <div style={{ margin: '1rem 0' }}>
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="confirmPassword1" className="required">
                  Confirm Password
                </label>
                <Input.Password
                  id="confirmPassword1"
                  name="confirmPassword"
                  prefix={<LockOutlined className="site-form-item-icon" />}
                  placeholder="Confirm Password"
                  value={
                    values?.confirmPassword
                      ? ltrim(values?.confirmPassword)
                      : ''
                  }
                  onChange={handleChange}
                  status={`${
                    (errors.confirmPassword &&
                      touched.confirmPassword &&
                      'error') ||
                    ''
                  }`}
                />
              </Form.Item>
              {errors.confirmPassword && touched.confirmPassword && (
                <small id="name-help" className="error-message">
                  {errors.confirmPassword}
                </small>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </Modals>
  )
}

export default ChangePasswordModal
