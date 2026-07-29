import React, { useEffect, useState } from 'react'
import { Button, Row, Col, Input, Form, message, Alert } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { SignInResponse, getSession, signIn } from 'next-auth/react'
import { Formik, FormikProps } from 'formik'
import { NextRouter, useRouter } from 'next/router'
import Link from 'next/link'
import { GetServerSidePropsContext } from 'next'
import { Session } from 'next-auth'

import { LoginDetails } from 'src/types/module'
import { routes } from 'src/util/helper'
import { loginUser } from 'src/validators/admin'

const LoginForm = () => {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverSuccess, setServerSuccess] = useState('')
  const [serverError, setServerError] = useState('')

  const [messageApi, contextHolder] = message.useMessage()
  const router: NextRouter = useRouter()

  const initialValues: LoginDetails = {
    username: '',
    password: '',
  }

  useEffect(() => {
    setServerError('')
  }, [])

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={loginUser}
      onSubmit={async (values: LoginDetails) => {
        const { username, password } = values
        setLoading(true)
        setServerError('')
        setServerSuccess('')
        await signIn('sigma_login', {
          password,
          email: username,
          redirect: false,
          callbackUrl: `${window.location.origin}`,
        }).then((res: SignInResponse | undefined) => {
          setLoading(false)
          if (res?.error) {
            messageApi.open({
              type: 'error',
              content: 'Invalid Credentials',
            })
          } else {
            router.push(routes.candidateListing)
          }
        })
      }}
    >
      {({
        handleSubmit,
        handleChange,
        values,
        errors,
        touched,
      }: FormikProps<LoginDetails>) => (
        <div className="login-form-row">
          {contextHolder}
          <Row>
            <Col span={12} className="text-center">
              <img src="/images/login.jpg" alt="Logo" className="login-img" />
            </Col>
            <div className="login-form-main">
              <Col span={12}>
                <Form name="normal_login" onFinish={handleSubmit}>
                  <div className="login-header">
                    <h1>Sigma Solve Inc</h1>
                  </div>
                  <div>
                    <label htmlFor="username" className="email-label required">
                      Username
                    </label>
                    <Input
                      name="username"
                      prefix={<UserOutlined className="site-form-item-icon" />}
                      placeholder="Username"
                      style={{ width: '150%', padding: '8px' }}
                      value={values.username}
                      onChange={handleChange}
                    />
                    {errors.username && touched.username && (
                      <small id="email1-help" style={{ color: 'red' }}>
                        {errors.username}
                      </small>
                    )}
                  </div>

                  <div>
                    <label htmlFor="password" className="email-label required">
                      Password
                    </label>
                    <Input.Password
                      name="password"
                      prefix={<LockOutlined className="site-form-item-icon " />}
                      placeholder="Input password"
                      style={{ width: '150%', padding: '8px' }}
                      value={values.password}
                      onChange={handleChange}
                      visibilityToggle={{
                        visible: passwordVisible,
                        onVisibleChange: setPasswordVisible,
                      }}
                    />
                    {errors.password && touched.password && (
                      <small id="password-help" style={{ color: 'red' }}>
                        {errors.password}
                      </small>
                    )}
                  </div>
                  <Link href={routes.forgotPassword}>Forgot password ?</Link>
                  {(serverError || serverSuccess) && (
                    <Alert
                      message={serverError || serverSuccess}
                      type={serverError ? 'error' : 'success'}
                      showIcon
                      closable
                      // onClose={onClose}
                      style={{ marginTop: '1rem' }}
                    />
                  )}
                  <div>
                    <Button
                      type="primary"
                      htmlType="submit"
                      className="login-form-button"
                      loading={loading}
                    >
                      Log in
                    </Button>
                  </div>
                </Form>
              </Col>
            </div>
          </Row>
        </div>
      )}
    </Formik>
  )
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session: Session | null = await getSession(context)
  if (session && session?.access_token) {
    return {
      redirect: {
        destination: '/admin/candidateListing',
        permanent: false,
      },
    }
  }
  return {
    props: {},
  }
}

export default LoginForm
