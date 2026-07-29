/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react'
import {
  Card,
  Button,
  Input,
  Form,
  Space,
  Checkbox,
  Pagination,
  Radio,
  message,
  Spin,
  Empty,
} from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/router'

import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncDeleteAssessmentQuestion,
  asyncEditAssessment,
  asyncGetAssessment,
} from 'src/redux/slices/adminSlice'
import { QuestionAnswerType, QuestionDataType } from 'src/types/module'
import Link from 'next/link'
import { routes } from 'src/util/helper'
import ConfirmationModal from 'src/Components/confirmationModal'

const ViewAssessment = () => {
  const router = useRouter()
  const dispatch = useDispatch<AppThunkDispatch>()
  const { questions, loading, pagination, deleteLoading, editLoading } =
    useSelector((state: RootState) => ({
      questions: state.admin.getAssessment.data,
      loading: state.admin.getAssessment.loading,
      pagination: state.admin.getAssessment.pagination,
      deleteLoading: state.admin.deleteAssessmentQuestion.loading,
      editLoading: state.admin.editAssessment.loading,
    }))

  const [form] = Form.useForm()

  const [messageApi, contextHolder] = message.useMessage()

  const [editQuestionMode, setEditQuestionMode] = useState<boolean[]>([])
  const [isMobileView, setIsMobileView] = useState(false)
  const [editableData, setEditableData] = useState<QuestionDataType | null>(
    null
  )
  const [confirmation, setConfirmation] = useState(false)
  const [deleteId, setDeleteId] = useState(0)

  useEffect(() => {
    setEditQuestionMode(Array(questions?.length).fill(false))
  }, [questions])

  const handleSubmit = () => {
    form.validateFields().then(() => {
      if (editableData) {
        const updatedOptions = editableData?.answers?.slice(0, 4)

        const selectedOptions = updatedOptions?.filter(
          (option) => option?.is_correct === 1
        )

        const selectedOptionIds = selectedOptions?.map((option) => option.id)

        const updatedData = {
          question_id: editableData?.id || '',
          technology: editableData?.technology_id || '',
          experience: editableData?.experience_id || '',
          question_type: editableData?.questiontype_id || '',
          questions: editableData?.question || '',
          option_one_id: updatedOptions[0]?.id || '',
          option_one: updatedOptions[0]?.answer || '',
          option_two_id: updatedOptions[1]?.id || '',
          option_two: updatedOptions[1]?.answer || '',
          option_three_id: updatedOptions[2]?.id || '',
          option_three: updatedOptions[2]?.answer || '',
          option_four_id: updatedOptions[3]?.id || '',
          option_four: updatedOptions[3]?.answer || '',
          correct_answer: selectedOptionIds?.join(','),
        }

        dispatch(asyncEditAssessment(updatedData)).then((res: any) => {
          if (res.payload?.data?.status === 200) {
            messageApi.open({
              type: 'success',
              content: res.payload?.data?.message,
            })
            dispatch(
              asyncGetAssessment({
                page: pagination.page || 1,
                pageSize: pagination.pageSize || 10,
                technology_id: router?.query?.technologyId as string,
                experience_id: router?.query?.experienceId as string,
              })
            )
          } else {
            messageApi.open({
              type: 'error',
              content: res.payload?.message || 'Something went wrong',
            })
          }
        })
      }
    })
  }

  const handleDelete = () => {
    dispatch(asyncDeleteAssessmentQuestion(deleteId)).then((res: any) => {
      if (res.payload?.data?.status === 200) {
        messageApi.open({
          type: 'success',
          content: res.payload?.data?.message,
        })
        dispatch(
          asyncGetAssessment({
            page: pagination.page || 1,
            pageSize: pagination.pageSize || 10,
            technology_id: router?.query?.technologyId as string,
            experience_id: router?.query?.experienceId as string,
          })
        )
        setConfirmation(false)
      } else {
        messageApi.open({
          type: 'error',
          content: res.payload?.message || 'Something went wrong',
        })
        setConfirmation(false)
      }
    })
  }

  const handleEdit = (question: QuestionDataType, index: number) => {
    form.resetFields()
    setEditableData(question)

    setEditQuestionMode((prevModes) =>
      prevModes?.map((value, i) => (i === index ? true : false))
    )
  }

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 460)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const onPageChange = (page: number, pageSize: number) => {
    dispatch(
      asyncGetAssessment({
        page: page || 1,
        pageSize: pageSize || 10,
        technology_id: router?.query?.technologyId as string,
        experience_id: router?.query?.experienceId as string,
      })
    )
  }

  useEffect(() => {
    const techId = router?.query?.technologyId
    const expId = router?.query?.experienceId
    if (techId && expId) {
      dispatch(
        asyncGetAssessment({
          page: 1 || pagination.page,
          pageSize: 10 || pagination.pageSize,
          technology_id: techId as string,
          experience_id: expId as string,
        })
      )
    }
  }, [router])

  useEffect(() => {
    if (editableData) {
      // form.resetFields()
      const formattedAnswers = (editableData.answers || []).map((option) => ({
        answer: option.answer || '',
        id: option.id,
        is_correct: option.is_correct || 0,
      }))

      form.setFieldsValue({
        question: editableData.question || '',
        answers: formattedAnswers,
      })
    }
  }, [editableData])

  const validateOptions = (_: any, value: any) => {
    if (value && value.some((option: any) => option.is_correct === 1)) {
      return Promise.resolve()
    } else {
      return Promise.reject(new Error('Please select at least one option'))
    }
  }

  return (
    <div className="viewAssessmentContainer">
      {contextHolder}
      {loading ? (
        <Spin size="large" />
      ) : questions?.length === 0 ? (
        <Empty />
      ) : (
        <>
          <Button>
            <Link href={routes.assessment}>Go back</Link>
          </Button>
          <Pagination
            showTotal={(total) => `Total ${total} Questions`}
            showSizeChanger
            pageSizeOptions={['10', '20', '30', '50'].filter(
              (option) => option <= pagination.totalItems
            )}
            onChange={(page, pageSize) => {
              onPageChange(page, pageSize)
            }}
            current={pagination.page}
            pageSize={pagination.pageSize}
            total={pagination.totalItems}
            locale={{ items_per_page: 'per page' }}
          />

          {questions?.map((question: QuestionDataType, index: number) => (
            <Card
              key={index}
              title={
                <div className="card-title">
                  <span>Question {index + 1}</span>
                  {isMobileView ? (
                    ''
                  ) : (
                    <Space className="button-container">
                      {editQuestionMode[index] ? (
                        <>
                          <Button
                            type="primary"
                            htmlType="submit"
                            loading={editLoading}
                            onClick={handleSubmit}
                          >
                            Save
                          </Button>
                          <Button
                            type="default"
                            htmlType="button"
                            onClick={() => {
                              setEditableData(null)
                              form.resetFields()
                              setEditQuestionMode((prevModes) =>
                                prevModes?.map((value, i) =>
                                  i === index ? false : value
                                )
                              )
                            }}
                          >
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <Button
                          type="primary"
                          htmlType="button"
                          onClick={() => {
                            handleEdit(question, index)
                            setEditQuestionMode((prevModes) =>
                              prevModes?.map((value, i) =>
                                i === index ? true : value
                              )
                            )
                          }}
                          disabled={editQuestionMode.some((mode) => mode)}
                        >
                          Edit
                        </Button>
                      )}
                      <Button
                        type="default"
                        htmlType="button"
                        onClick={() => {
                          setConfirmation(true)
                          setDeleteId(question?.id)
                        }}
                      >
                        Delete
                      </Button>
                    </Space>
                  )}
                </div>
              }
              className={`card ${
                editQuestionMode[index] ? 'editQuestionMode' : ''
              }`}
            >
              <Form form={form} onFinish={handleSubmit}>
                {!editQuestionMode[index] && (
                  <Form.Item>
                    <Input
                      placeholder="Question"
                      disabled={!editQuestionMode[index]}
                      value={question?.question}
                      style={{ color: 'black' }}
                      className={`question-input ${
                        editQuestionMode[index] ? 'editQuestionMode' : ''
                      }`}
                    />
                  </Form.Item>
                )}
                {editQuestionMode[index] && (
                  <>
                    <Form.Item
                      name="question"
                      rules={[
                        { required: true, message: 'Please enter a question' },
                        {
                          validator: (_, value) => {
                            if (value && value.trimStart() !== value) {
                              return Promise.reject(
                                new Error('Cannot start with a space.')
                              )
                            }
                            return Promise.resolve()
                          },
                        },
                      ]}
                    >
                      <Input
                        placeholder="Question"
                        value={editableData?.question}
                        onChange={(e) => {
                          setEditableData((prevData: any) => ({
                            ...prevData,
                            question: e.target.value,
                          }))
                        }}
                        className={`question-input`}
                      />
                    </Form.Item>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent:
                          editableData?.questiontype_id === 3
                            ? 'space-evenly'
                            : 'space-between',
                        flexWrap: 'wrap',
                      }}
                    >
                      {editableData?.answers?.map(
                        (option: QuestionAnswerType, optionIndex): any => (
                          <div key={optionIndex} style={{ display: 'flex' }}>
                            <Form.Item
                              name="answers"
                              rules={[
                                {
                                  validator: validateOptions,
                                },
                              ]}
                            >
                              {editableData?.questiontype_id === 2 ? (
                                <Checkbox
                                  onChange={(e) => {
                                    const updatedOptions =
                                      editableData?.answers?.map((o) => ({
                                        ...o,
                                        is_correct:
                                          o.id === option.id
                                            ? e.target.checked
                                              ? 1
                                              : 0
                                            : o.is_correct,
                                      })) || []
                                    setEditableData((prevData) => ({
                                      ...prevData!,
                                      answers: updatedOptions,
                                    }))
                                  }}
                                  checked={
                                    option?.is_correct === 1 ? true : false
                                  }
                                  style={{ marginRight: '10px' }}
                                ></Checkbox>
                              ) : (
                                <Radio
                                  value={option?.id}
                                  onChange={() => {
                                    const updatedOptions = (
                                      editableData?.answers || []
                                    ).map((o) => ({
                                      ...o,
                                      is_correct: o.id === option.id ? 1 : 0,
                                    }))

                                    setEditableData((prevData: any) => ({
                                      ...prevData,
                                      answers: updatedOptions,
                                    }))
                                  }}
                                  checked={
                                    option?.is_correct === 1 ? true : false
                                  }
                                  style={{ marginRight: '10px' }}
                                ></Radio>
                              )}
                            </Form.Item>
                            <Form.Item
                              name={`answers[${optionIndex}].answer`}
                              rules={[
                                {
                                  required: true,
                                  message: `Please enter Option ${
                                    optionIndex + 1
                                  }`,
                                },
                                {
                                  validator: (_, value) => {
                                    if (value && value.trimStart() !== value) {
                                      return Promise.reject(
                                        new Error('Cannot start with a space.')
                                      )
                                    }
                                    return Promise.resolve()
                                  },
                                },
                              ]}
                              initialValue={option.answer}
                            >
                              <Input
                                placeholder={`Option ${optionIndex + 1}`}
                                value={option?.answer ? option?.answer : ''}
                                onChange={(e) => {
                                  const updatedOptions = JSON.parse(
                                    JSON.stringify(editableData?.answers)
                                  )
                                  updatedOptions[optionIndex].answer =
                                    e.target.value

                                  setEditableData((prevData: any) => ({
                                    ...prevData,
                                    answers: updatedOptions,
                                  }))
                                }}
                                style={{ width: 'fit-content' }}
                              />
                            </Form.Item>
                          </div>
                        )
                      )}
                    </div>
                  </>
                )}

                {!editQuestionMode[index] && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent:
                        question?.questiontype_id === 3
                          ? 'space-evenly'
                          : 'space-between',
                      flexWrap: 'wrap',
                    }}
                  >
                    {question?.answers?.map(
                      (option: QuestionAnswerType, optionIndex) => (
                        <Form.Item key={optionIndex}>
                          {!editQuestionMode[index] && (
                            <>
                              {question?.questiontype_id === 2 ? (
                                <Checkbox
                                  disabled
                                  checked={
                                    option?.is_correct === 1 ? true : false
                                  }
                                  style={{
                                    marginRight: '10px',
                                    color: 'black',
                                  }}
                                ></Checkbox>
                              ) : (
                                <Radio
                                  disabled
                                  checked={
                                    option?.is_correct === 1 ? true : false
                                  }
                                  style={{
                                    marginRight: '10px',
                                    color: 'black',
                                  }}
                                ></Radio>
                              )}

                              <Input
                                placeholder={`Option ${optionIndex + 1}`}
                                value={option?.answer}
                                disabled={!editQuestionMode[index]}
                                style={{
                                  width: 'fit-content',
                                  color: 'black',
                                }}
                              />
                            </>
                          )}
                        </Form.Item>
                      )
                    )}
                  </div>
                )}

                {isMobileView ? (
                  <Space className="button-container">
                    {editQuestionMode[index] ? (
                      <>
                        <Button
                          type="primary"
                          htmlType="submit"
                          loading={editLoading}
                          onClick={handleSubmit}
                        >
                          Save
                        </Button>
                        <Button
                          type="default"
                          htmlType="button"
                          onClick={() => {
                            setEditableData(null)
                            form.resetFields()
                            setEditQuestionMode((prevModes) =>
                              prevModes?.map((value, i) =>
                                i === index ? false : value
                              )
                            )
                          }}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button
                        type="primary"
                        htmlType="button"
                        onClick={() => {
                          handleEdit(question, index)
                          setEditQuestionMode((prevModes) =>
                            prevModes?.map((value, i) =>
                              i === index ? true : value
                            )
                          )
                        }}
                        disabled={editQuestionMode.some((mode) => mode)}
                      >
                        Edit
                      </Button>
                    )}
                    <Button
                      type="default"
                      htmlType="button"
                      onClick={() => {
                        setConfirmation(true)
                        setDeleteId(question?.id)
                      }}
                    >
                      Delete
                    </Button>
                  </Space>
                ) : (
                  ''
                )}
              </Form>
            </Card>
          ))}
        </>
      )}
      {confirmation && (
        <ConfirmationModal
          title={'Delete Assessment'}
          open={confirmation}
          setOpen={setConfirmation}
          onYes={handleDelete}
          loading={deleteLoading}
        />
      )}
    </div>
  )
}

export default ViewAssessment
