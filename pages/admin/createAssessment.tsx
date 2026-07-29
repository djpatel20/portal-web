import React, { useState, useEffect } from 'react'
import {
  Steps,
  Form,
  Input,
  Select,
  Button,
  Radio,
  message,
  Checkbox,
} from 'antd'
import { LeftOutlined } from '@ant-design/icons'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import { FieldArray, Formik } from 'formik'

import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncGetExperience,
  asyncGetTechnology,
} from 'src/redux/slices/masterRecordSlice'
import { AssessmentDataType, DynamicQuestionsType } from 'src/types/module'
import {
  asyncAddAssessment,
  asyncGetQuestionsType,
} from 'src/redux/slices/adminSlice'
import { routes } from 'src/util/helper'

const { Step } = Steps
const { Option } = Select
const { Group } = Checkbox

const CreateAssessment = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [form] = Form.useForm()
  const router = useRouter()

  const [messageApi, contextHolder] = message.useMessage()

  const dispatch = useDispatch<AppThunkDispatch>()
  const { technologyData, experienceData, loading, QuestionsTypeData } =
    useSelector((state: RootState) => ({
      technologyData: state.masterRecord.getTechnology.data,
      experienceData: state.masterRecord.getExperience.data,
      loading: state.admin.addAssessment.loading,
      QuestionsTypeData: state.admin.getQuestionsType.data,
    }))

  const templateDetails: DynamicQuestionsType = {
    question_type: 1,
    questions: '',
    option_one: '',
    option_two: '',
    option_three: '',
    option_four: '',
    correct_answer: '',
    correct_answer_checkbox: '',
  }

  const initialValues: AssessmentDataType = {
    technology: null,
    experience: null,
    dynamicQuestion: [{ ...templateDetails }],
  }

  useEffect(() => {
    dispatch(asyncGetTechnology({}))
    dispatch(asyncGetExperience({}))
    dispatch(asyncGetQuestionsType())
  }, [])

  return (
    <>
      <Formik
        initialValues={initialValues}
        onSubmit={(values: AssessmentDataType, { resetForm }) => {
          const newValue = {
            ...values,
            dynamicQuestion: values.dynamicQuestion.map((item) => {
              const { correct_answer_checkbox, ...rest } = item
              return {
                ...rest,
                correct_answer:
                  item.question_type === 2
                    ? correct_answer_checkbox
                    : item.correct_answer,
              }
            }),
          }

          form.validateFields().then(() => {
            if (currentStep < 1) {
              setCurrentStep(currentStep + 1)
            } else {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              dispatch(asyncAddAssessment(newValue)).then((res: any) => {
                if (res.payload?.data?.status === 200) {
                  messageApi.open({
                    type: 'success',
                    content: res.payload?.data?.message,
                  })
                  router.push(routes.assessment)
                  resetForm()
                  form.resetFields()
                } else {
                  messageApi.open({
                    type: 'error',
                    content: res.payload?.message || 'Something went wrong',
                  })
                }
              })
            }
          })
        }}
      >
        {({ handleChange, handleSubmit, values, setFieldValue }) => (
          <div className="create-assessment-container">
            {contextHolder}
            <div className="create-assessment-header">
              <div className="create-assessment-content">
                <Button
                  type="default"
                  className="create-assessment-header-button"
                  onClick={() => router.back()}
                >
                  <LeftOutlined />
                </Button>
                <h2 style={{ marginLeft: '1rem' }}>Create new assessment</h2>
              </div>
              <Button
                type="primary"
                className="create-assessment-header-button"
                loading={loading}
                disabled={
                  currentStep === 0 &&
                  (!values.technology || !values.experience)
                }
                onClick={() => handleSubmit()}
              >
                {currentStep < 1 ? 'Next Step' : 'Submit'}
              </Button>
            </div>
            <div className="create-assessment-steps">
              <Steps current={currentStep}>
                <Step title="Step 1" />
                <Step title="Step 2" />
              </Steps>
            </div>
            <div
              className="create-assessment-form"
              style={{ textAlign: 'center' }}
            >
              <Form
                form={form}
                onFinish={handleSubmit}
                initialValues={initialValues}
                scrollToFirstError
              >
                {currentStep === 0 && (
                  <div
                    style={{
                      display: 'inline-block',
                      textAlign: 'left',
                      marginBottom: '20px',
                    }}
                  >
                    <Form.Item
                      label="Technology"
                      name="technology"
                      rules={[
                        { required: true, message: 'Please select an option.' },
                      ]}
                    >
                      <Select
                        style={{ width: '250px' }}
                        placeholder="Select a technology"
                        onChange={(value) => setFieldValue('technology', value)}
                        showSearch
                        optionFilterProp="children"
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        filterOption={(input, option: any) =>
                          option?.children
                            ?.toLowerCase()
                            ?.indexOf(input?.toLowerCase()) >= 0
                        }
                      >
                        {technologyData?.map(
                          (option: { id: number; name: string }) => (
                            <Option key={option.id} value={option.id}>
                              {option.name}
                            </Option>
                          )
                        )}
                      </Select>
                    </Form.Item>
                    <Form.Item
                      label="Experience"
                      name="experience"
                      rules={[
                        { required: true, message: 'Please select an option.' },
                      ]}
                    >
                      <Select
                        style={{ width: '250px', marginLeft: '0.3rem' }}
                        placeholder="Select an experience"
                        onChange={(value) => setFieldValue('experience', value)}
                        showSearch
                        optionFilterProp="children"
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        filterOption={(input, option: any) =>
                          option?.children
                            ?.toLowerCase()
                            ?.indexOf(input?.toLowerCase()) >= 0
                        }
                      >
                        {experienceData?.map(
                          (option: { id: number; name: string }) => (
                            <Option key={option.id} value={option.id}>
                              {option.name}
                            </Option>
                          )
                        )}
                      </Select>
                    </Form.Item>
                  </div>
                )}
                {currentStep === 1 && (
                  <FieldArray
                    name="dynamicQuestion"
                    render={({ push, remove }) => {
                      const templates = values.dynamicQuestion

                      return (
                        <>
                          {templates &&
                            templates.map((_, index: number) => (
                              <div
                                style={{
                                  textAlign: 'left',
                                  border: '1px dotted #D0D0D0	',
                                  borderRadius: '5px',
                                  padding: '1rem',
                                  marginBottom: '0.5rem',
                                }}
                                key={index}
                              >
                                <div className="assessment-question-title">
                                  <p>Question {index + 1}</p>
                                  {index >= 1 ? (
                                    <Button
                                      danger
                                      onClick={() => {
                                        form.setFieldValue(
                                          `dynamicQuestion.${index}.questions`,
                                          ''
                                        )
                                        form.setFieldValue(
                                          `dynamicQuestion.${index}.question_type`,
                                          1
                                        )
                                        form.setFieldValue(
                                          `dynamicQuestion.${index}.option_one`,
                                          ''
                                        )
                                        form.setFieldValue(
                                          `dynamicQuestion.${index}.option_two`,
                                          ''
                                        )
                                        form.setFieldValue(
                                          `dynamicQuestion.${index}.option_three`,
                                          ''
                                        )
                                        form.setFieldValue(
                                          `dynamicQuestion.${index}.option_four`,
                                          ''
                                        )
                                        form.setFieldValue(
                                          `dynamicQuestion.${index}.correct_answer`,
                                          ''
                                        )
                                        form.setFieldValue(
                                          `dynamicQuestion.${index}.correct_answer_checkbox`,
                                          ''
                                        )
                                        remove(index)
                                      }}
                                    >
                                      Remove Template
                                    </Button>
                                  ) : null}
                                </div>
                                <Form.Item
                                  label="Question"
                                  name={`dynamicQuestion.${index}.questions`}
                                  rules={[
                                    {
                                      required: true,
                                      message: 'Please enter a question.',
                                    },
                                    {
                                      validator: (_, value) => {
                                        if (
                                          value &&
                                          value.trimStart() !== value
                                        ) {
                                          return Promise.reject(
                                            new Error(
                                              'Cannot start with a space.'
                                            )
                                          )
                                        }
                                        return Promise.resolve()
                                      },
                                    },
                                  ]}
                                >
                                  <Input.TextArea
                                    autoSize={true}
                                    name={`dynamicQuestion.${index}.questions`}
                                    value={templates[index].questions}
                                    onChange={handleChange}
                                  />
                                </Form.Item>
                                <Form.Item
                                  className="assessment-question-type"
                                  label="Question Type"
                                  name={`dynamicQuestion.${index}.question_type`}
                                  // name="question_type"
                                  // rules={[
                                  //   {
                                  //     required: true,
                                  //     message: 'Please select a question type.',
                                  //   },
                                  // ]}
                                >
                                  <Select
                                    defaultValue={1}
                                    value={templates[index].question_type}
                                    onChange={(value) => {
                                      form.setFieldValue(
                                        `dynamicQuestion.${index}.correct_answer`,
                                        ''
                                      )
                                      form.setFieldValue(
                                        `dynamicQuestion.${index}.correct_answer_checkbox`,
                                        ''
                                      )
                                      form.setFieldValue(
                                        `dynamicQuestion.${index}.option_one`,
                                        ''
                                      )
                                      form.setFieldValue(
                                        `dynamicQuestion.${index}.option_two`,
                                        ''
                                      )
                                      form.setFieldValue(
                                        `dynamicQuestion.${index}.option_three`,
                                        ''
                                      )
                                      form.setFieldValue(
                                        `dynamicQuestion.${index}.option_four`,
                                        ''
                                      )
                                      setFieldValue(
                                        `dynamicQuestion.${index}.correct_answer`,
                                        ''
                                      )
                                      setFieldValue(
                                        `dynamicQuestion.${index}.correct_answer_checkbox`,
                                        ''
                                      )
                                      setFieldValue(
                                        `dynamicQuestion.${index}.option_one`,
                                        ''
                                      )
                                      setFieldValue(
                                        `dynamicQuestion.${index}.option_two`,
                                        ''
                                      )
                                      setFieldValue(
                                        `dynamicQuestion.${index}.option_three`,
                                        ''
                                      )
                                      setFieldValue(
                                        `dynamicQuestion.${index}.option_four`,
                                        ''
                                      )
                                      setFieldValue(
                                        `dynamicQuestion.${index}.question_type`,
                                        value
                                      )
                                    }}
                                    placeholder="Select a type"
                                    showSearch
                                    optionFilterProp="children"
                                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                    filterOption={(input, option: any) =>
                                      option?.children
                                        ?.toLowerCase()
                                        ?.indexOf(input?.toLowerCase()) >= 0
                                    }
                                  >
                                    {QuestionsTypeData?.map(
                                      (option: {
                                        id: number
                                        name: string
                                      }) => (
                                        <Option
                                          key={option.id}
                                          value={option.id}
                                        >
                                          {option.name}
                                        </Option>
                                      )
                                    )}
                                    {/* <Option value={1}>Single Select</Option>
                                    <Option value={2}>Multi Select</Option>
                                    <Option value={3}>True/False</Option> */}
                                  </Select>
                                </Form.Item>
                                {templates[index].question_type === 1 && (
                                  <>
                                    <Form.Item
                                      label="Option 1"
                                      name={`dynamicQuestion.${index}.option_one`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter a option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input
                                        name={`dynamicQuestion.${index}.option_one`}
                                        value={templates[index].option_one}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    <Form.Item
                                      label="Option 2"
                                      name={`dynamicQuestion.${index}.option_two`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter a option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input
                                        name={`dynamicQuestion.${index}.option_two`}
                                        value={templates[index].option_two}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    <Form.Item
                                      label="Option 3"
                                      name={`dynamicQuestion.${index}.option_three`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter your option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input
                                        name={`dynamicQuestion.${index}.option_three`}
                                        value={templates[index].option_three}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    <Form.Item
                                      label="Option 4"
                                      name={`dynamicQuestion.${index}.option_four`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter your option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input
                                        name={`dynamicQuestion.${index}.option_four`}
                                        value={templates[index].option_four}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    {templates[index].question_type === 1 && (
                                      <Form.Item
                                        label="Correct Option"
                                        name={`dynamicQuestion.${index}.correct_answer`}
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              'Please select at least one option.',
                                          },
                                        ]}
                                      >
                                        <Radio.Group
                                          value={
                                            templates[index].correct_answer
                                          }
                                          onChange={(e) =>
                                            setFieldValue(
                                              `dynamicQuestion.${index}.correct_answer`,
                                              e.target.value
                                            )
                                          }
                                        >
                                          <Radio value={1}>Option 1</Radio>
                                          <Radio value={2}>Option 2</Radio>
                                          <Radio value={3}>Option 3</Radio>
                                          <Radio value={4}>Option 4</Radio>
                                        </Radio.Group>
                                      </Form.Item>
                                    )}
                                  </>
                                )}

                                {templates[index].question_type === 2 && (
                                  <>
                                    <Form.Item
                                      label="Option 1"
                                      name={`dynamicQuestion.${index}.option_one`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter an option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input.TextArea
                                        autoSize={true}
                                        name={`dynamicQuestion.${index}.option_one`}
                                        value={templates[index].option_one}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    <Form.Item
                                      label="Option 2"
                                      name={`dynamicQuestion.${index}.option_two`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter an option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input.TextArea
                                        autoSize={true}
                                        name={`dynamicQuestion.${index}.option_two`}
                                        value={templates[index].option_two}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    <Form.Item
                                      label="Option 3"
                                      name={`dynamicQuestion.${index}.option_three`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter an option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input.TextArea
                                        autoSize={true}
                                        name={`dynamicQuestion.${index}.option_three`}
                                        value={templates[index].option_three}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    <Form.Item
                                      label="Option 4"
                                      name={`dynamicQuestion.${index}.option_four`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter an option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input.TextArea
                                        autoSize={true}
                                        name={`dynamicQuestion.${index}.option_four`}
                                        value={templates[index].option_four}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    {templates[index].question_type === 2 && (
                                      <Form.Item
                                        label="Correct Option"
                                        name={`dynamicQuestion.${index}.correct_answer_checkbox`}
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              'Please select the correct option.',
                                          },
                                        ]}
                                      >
                                        <Group
                                          onChange={(value) => {
                                            const newValue = value.join(',')
                                            setFieldValue(
                                              `dynamicQuestion.${index}.correct_answer_checkbox`,
                                              newValue
                                            )
                                          }}
                                        >
                                          <Checkbox value={1}>
                                            Option 1
                                          </Checkbox>
                                          <Checkbox value={2}>
                                            Option 2
                                          </Checkbox>
                                          <Checkbox value={3}>
                                            Option 3
                                          </Checkbox>
                                          <Checkbox value={4}>
                                            Option 4
                                          </Checkbox>
                                        </Group>
                                      </Form.Item>
                                    )}
                                  </>
                                )}
                                {templates[index].question_type === 3 && (
                                  <>
                                    <Form.Item
                                      label="Option 1"
                                      name={`dynamicQuestion.${index}.option_one`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter an option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input
                                        name={`dynamicQuestion.${index}.option_one`}
                                        value={templates[index].option_one}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    <Form.Item
                                      label="Option 2"
                                      name={`dynamicQuestion.${index}.option_two`}
                                      rules={[
                                        {
                                          required: true,
                                          message: 'Please enter an option.',
                                        },
                                        {
                                          validator: (_, value) => {
                                            if (
                                              value &&
                                              value.trimStart() !== value
                                            ) {
                                              return Promise.reject(
                                                new Error(
                                                  'Cannot start with a space.'
                                                )
                                              )
                                            }
                                            return Promise.resolve()
                                          },
                                        },
                                      ]}
                                    >
                                      <Input
                                        name={`dynamicQuestion.${index}.option_two`}
                                        value={templates[index].option_two}
                                        onChange={handleChange}
                                      />
                                    </Form.Item>
                                    {templates[index].question_type === 3 && (
                                      <Form.Item
                                        label="Correct Option"
                                        name={`dynamicQuestion.${index}.correct_answer`}
                                        rules={[
                                          {
                                            required: true,
                                            message:
                                              'Please select the correct option.',
                                          },
                                        ]}
                                      >
                                        <Radio.Group
                                          value={
                                            templates[index].correct_answer
                                          }
                                          onChange={(e) =>
                                            setFieldValue(
                                              `dynamicQuestion.${index}.correct_answer`,
                                              e.target.value
                                            )
                                          }
                                        >
                                          <Radio value={1}>Option 1</Radio>
                                          <Radio value={2}>Option 2</Radio>
                                        </Radio.Group>
                                      </Form.Item>
                                    )}
                                  </>
                                )}
                              </div>
                            ))}
                          <div style={{ margin: '1rem 0' }}>
                            <Button
                              type="primary"
                              onClick={() => {
                                push({ ...templateDetails })
                              }}
                            >
                              Add More Questions
                            </Button>
                          </div>
                        </>
                      )
                    }}
                  />
                )}
              </Form>
            </div>
          </div>
        )}
      </Formik>
    </>
  )
}

export default CreateAssessment
