import React, { useEffect, useState } from 'react'
import {
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  Row,
  Select,
  Spin,
  message,
} from 'antd'
import { Formik } from 'formik'
import { useRouter } from 'next/router'
import { signIn } from 'next-auth/react'

import { CandidateLoginUser } from 'src/types/module'
import { useDispatch } from 'react-redux'
import { asyncFetchCandidateLoginDetails } from 'src/redux/slices/authSlice'
import { routes } from 'src/util/helper'
import { AppThunkDispatch } from 'src/redux/store'

const CandidateLogin = () => {
  const router = useRouter()
  const dispatch = useDispatch<AppThunkDispatch>()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [candidateDetails, setCandidateDetails] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [messageApi, contextHolder] = message.useMessage()

  const token = router.query.token

  const initialValues: CandidateLoginUser = {
    firstname: candidateDetails?.first_name || '',
    lastname: candidateDetails?.last_name || '',
    email: candidateDetails?.email || '',
    technology: candidateDetails?.Technology?.map(
      (tech: { id: string; name: string }) => tech?.name || ''
    ),
    experience: candidateDetails?.experiences?.name || undefined,
  }

  useEffect(() => {
    if (token) {
      dispatch(
        asyncFetchCandidateLoginDetails(token as string)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ).then((res: any) => {
        if (res.payload?.status === 200) {
          setCandidateDetails(res?.payload?.data?.candidateDetails?.[0])
        }
      })
    }
  }, [token])

  return (
    <div>
      <div className="candidate-login-main">
        <Row>
          <div className="candidate-login-col">
            <Col span={24}>
              {candidateDetails ? (
                <Formik
                  initialValues={initialValues}
                  onSubmit={async (values) => {
                    const { email } = values
                    setLoading(true)
                    await signIn('candidate_login', {
                      email: email,
                      token: router?.query?.token,
                      redirect: false,
                      callbackUrl: `${window.location.origin}`,
                    }).then((res) => {
                      setLoading(false)
                      if (res?.error) {
                        messageApi.open({
                          type: 'error',
                          content: res?.error || 'Invalid Credentials',
                        })
                      } else {
                        const tech = candidateDetails?.Technology?.map(
                          (tech: { id: number; name: string }) => tech?.id
                        )
                        const exp = candidateDetails?.experiences?.id
                        if (tech && exp) {
                          router.push({
                            pathname: routes.candidateInstruction,
                            query: {
                              technologyId: tech,
                              experienceId: exp,
                            },
                          })
                        }
                      }
                    })
                  }}
                >
                  {({ values, handleChange, handleSubmit, setFieldValue }) => (
                    <div className="candidate-login-card">
                      {contextHolder}
                      <Card
                        className=" custom-scrollbar"
                        style={{ maxHeight: '85vh', overflowY: 'auto' }}
                      >
                        <Form
                          name="normal_login"
                          initialValues={initialValues}
                          onFinish={handleSubmit}
                          className="candidate-login-form"
                        >
                          <h1 className="header">Candidate Login</h1>
                          <Divider />
                          {/* <label htmlFor="text">FirstName</label>
                          <Form.Item
                            name="firstname"
                            rules={[
                              {
                                required: true,
                                message: 'First Name is required.',
                              },
                            ]}
                          >
                            <Input
                              name="firstname"
                              placeholder="Firstname"
                              onChange={handleChange}
                              value={values.firstname}
                            />
                          </Form.Item>
                          <label htmlFor="lastname">LastName</label>
                          <Form.Item
                            name="lastname"
                            rules={[
                              {
                                required: true,
                                message: 'Last Name is required.',
                              },
                            ]}
                          >
                            <Input
                              name="lastname"
                              placeholder="Lastname"
                              onChange={handleChange}
                              value={values.lastname}
                            />
                          </Form.Item> */}
                          <label htmlFor="email" className="required">
                            Email
                          </label>
                          <Form.Item
                            name="email"
                            rules={[
                              {
                                required: true,
                                message: 'Email is required.',
                              },
                            ]}
                          >
                            <Input
                              name="email"
                              placeholder="Enter Your Email"
                              onChange={handleChange}
                              value={values.email}
                            />
                          </Form.Item>
                          <label htmlFor="select" className="required">
                            Technology
                          </label>
                          <Form.Item
                            name="technology"
                            rules={[
                              {
                                required: true,
                                message: 'Technology is required.',
                              },
                            ]}
                          >
                            <Select
                              placeholder="Select a Technology"
                              onChange={(value) =>
                                setFieldValue('technology', value)
                              }
                              disabled
                              value={values?.technology}
                              mode="multiple"
                            ></Select>
                          </Form.Item>
                          <label className="required">Experience</label>
                          <Form.Item
                            name="experience"
                            rules={[
                              {
                                required: true,
                                message: 'Exprerience is required.',
                              },
                            ]}
                          >
                            <Select
                              placeholder="Enter Your Experience"
                              onChange={(value) =>
                                setFieldValue('experience', value)
                              }
                              value={values?.experience}
                              disabled
                            ></Select>
                          </Form.Item>
                          <Form.Item>
                            <Button
                              type="primary"
                              htmlType="submit"
                              className="candidate-button"
                              loading={loading}
                            >
                              Submit
                            </Button>
                          </Form.Item>
                        </Form>
                      </Card>
                    </div>
                  )}
                </Formik>
              ) : (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100vh',
                  }}
                >
                  <Spin size="large" />
                </div>
              )}
            </Col>
          </div>
        </Row>
      </div>
    </div>
  )}
export default CandidateLogin
