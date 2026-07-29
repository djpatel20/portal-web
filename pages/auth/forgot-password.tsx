import React, { useEffect, useState } from 'react'
import { Alert, Button, Card, Col, Form, Input, Row, message } from 'antd'
import Link from 'next/link'
import { Formik } from 'formik'
import { AiOutlineMail } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'

import { emailResetPassword } from 'src/validators/admin'
import { routes } from 'src/util/helper'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import { asyncForgotPassword } from 'src/redux/slices/authSlice'

const ForgotPassword = () => {
  const dispatch = useDispatch<AppThunkDispatch>()
  const { loading } = useSelector((state: RootState) => ({
    loading: state.auth.forgotPassword.loading,
  }))

  const [serverError, setServerError] = useState('')
  const [serverSuccess, setServerSuccess] = useState('')

  const initialValues = {
    email: '',
  }

  const onClose = () => {
    setServerError('')
    setServerSuccess('')
  }

  useEffect(() => {
    setServerError('')
    setServerSuccess('')
  }, [])

  return (
    <div>
      <Formik
        initialValues={initialValues}
        validationSchema={emailResetPassword}
        onSubmit={(values: { email: string }) => {
          setServerError('')
          setServerSuccess('')
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          dispatch(asyncForgotPassword(values)).then((res: any) => {
            if (res.payload?.data?.status === 200) {
              setServerSuccess(res.payload?.data?.message)
            } else {
              // setServerError(res.payload?.message || 'Something went wrong')
              message.error('User not found. Please check your email.')
            }
          })
        }}
      >
        {({ handleChange, handleSubmit, values, errors, touched }) => (
          <div className="forgot-container">
            <Row
              justify="center"
              align="middle"
              style={{ minHeight: 'calc(100vh - 70px)' }}
            >
              <Col span={24}>
                <Card className="forgot-password-card">
                  <h3 className="forgot-header">Reset Your Password</h3>
                  <Form onFinish={handleSubmit}>
                    <Form.Item style={{ margin: '0' }}>
                      <label
                        htmlFor="username"
                        className="email-label required"
                      >
                        Username
                      </label>
                      <Input
                        name="email"
                        prefix={
                          <AiOutlineMail
                            className="site-form-item-icon"
                            style={{ marginRight: '7px' }}
                          />
                        }
                        placeholder="Please enter email"
                        style={{ width: '100%', padding: '8px' }}
                        value={values.email}
                        onChange={handleChange}
                        status={`${
                          (errors.email && touched.email && 'error') || ''
                        }`}
                      />
                    </Form.Item>
                    {errors.email && touched.email && (
                      <small id="name-help" className="error-message">
                        {errors.email}
                      </small>
                    )}
                    {(serverError || serverSuccess) && (
                      <Alert
                        message={serverError || serverSuccess}
                        type={serverError ? 'error' : 'success'}
                        showIcon
                        closable
                        onClose={onClose}
                        style={{ marginTop: '1rem' }}
                      />
                    )}
                    <Form.Item>
                      <Button
                        type="primary"
                        className="link-button"
                        htmlType="submit"
                        loading={loading}
                      >
                        Send Me Link
                      </Button>
                      <Link href={routes.login} className="go-back">
                        Go Back To Login
                      </Link>
                    </Form.Item>
                  </Form>
                </Card>
              </Col>
            </Row>
          </div>
        )}
      </Formik>
    </div>
  )
}

export default ForgotPassword
