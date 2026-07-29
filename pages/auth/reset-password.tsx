import React from 'react'
import { Form, Input, Button, Row, Col, Card, message } from 'antd'
import { LockOutlined } from '@ant-design/icons'
import Link from 'next/link'
import { Formik } from 'formik'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'

import { ResetPasswordUser } from 'src/types/module'
import { passwordValidationSchema } from 'src/validators/admin'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import { asyncResetPassword } from 'src/redux/slices/authSlice'
import { routes } from 'src/util/helper'

const ResetPasswordForm = () => {
  const router = useRouter()
  const token = router.query.token as string
  const dispatch = useDispatch<AppThunkDispatch>()
  const { loading } = useSelector((state: RootState) => ({
    loading: state.auth.resetPassword.loading,
  }))

  const [messageApi, contextHolder] = message.useMessage()

  const initialValues: ResetPasswordUser = {
    newPassword: '',
    confirmPassword: '',
  }

  return (
    <div className="reset-password-main">
      <Formik
        initialValues={initialValues}
        validationSchema={passwordValidationSchema}
        onSubmit={(values) => {
          dispatch(
            asyncResetPassword({
              password: values.newPassword,
              token: token,
            })
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ).then((res: any) => {
            if (res.payload?.status === 200) {
              messageApi.open({
                type: 'success',
                content: res.payload?.data?.message,
              })
              router.push(routes.login)
            } else {
              messageApi.open({
                type: 'error',
                content: res.payload?.message || 'Something went wrong',
              })
            }
          })
        }}
      >
        {({ handleSubmit, handleChange, values, errors, touched }) => (
          <Row
            justify="center"
            align="middle"
            style={{ minHeight: 'calc(100vh - 70px)' }}
          >
            {contextHolder}
            <Col span={24}>
              <div className="reset-password-col">
                <Card className="reset-password-card">
                  <h2>Change Password</h2>
                  <Form
                    name="reset_password"
                    className="reset-password-form"
                    onFinish={handleSubmit}
                  >
                    <Form.Item style={{ margin: '0' }}>
                      <div>
                        <label
                          htmlFor="newPassword"
                          className="password-label required"
                        >
                          New Password
                        </label>
                        <Input.Password
                          id="newPassword"
                          prefix={
                            <LockOutlined className="site-form-item-icon" />
                          }
                          placeholder="New Password"
                          onChange={handleChange}
                          value={values.newPassword}
                          status={`${
                            (errors.newPassword &&
                              touched.newPassword &&
                              'error') ||
                            ''
                          }`}
                        />
                      </div>
                    </Form.Item>
                    {errors.newPassword && touched.newPassword && (
                      <small id="name-help" className="error-message">
                        {errors.newPassword}
                      </small>
                    )}
                    <Form.Item style={{ margin: '1rem 0 0 0' }}>
                      <div>
                        <label htmlFor="confirm-password" className="required">
                          Confirm Password
                        </label>
                        <Input.Password
                          name="confirmPassword"
                          prefix={
                            <LockOutlined className="site-form-item-icon" />
                          }
                          placeholder="Confirm Password"
                          onChange={handleChange}
                          value={values.confirmPassword}
                          status={`${
                            (errors.confirmPassword &&
                              touched.confirmPassword &&
                              'error') ||
                            ''
                          }`}
                        />
                      </div>
                    </Form.Item>
                    {errors.confirmPassword && touched.confirmPassword && (
                      <small id="name-help" className="error-message">
                        {errors.confirmPassword}
                      </small>
                    )}
                    <Form.Item>
                      <Button
                        type="primary"
                        htmlType="submit"
                        className="reset-password-button"
                        loading={loading}
                      >
                        Reset Password
                      </Button>
                    </Form.Item>
                    <Link href="/auth/login">Go Back to Login</Link>
                  </Form>
                </Card>
              </div>
            </Col>
          </Row>
        )}
      </Formik>
    </div>
  )
}

export default ResetPasswordForm
