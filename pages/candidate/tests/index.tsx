/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useRef, useCallback } from 'react'
import {
  Button,
  Checkbox,
  Divider,
  Radio,
  Spin,
  Statistic,
  message,
} from 'antd'
import { useSelector, useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { Formik } from 'formik'

import { AppThunkDispatch, RootState } from '../../../src/redux/store'
import {
  asyncCandidateTest,
  asyncCandidateTestResult,
  asyncGetSetting,
  setCandidateAnswer,
} from 'src/redux/slices/candidateSlice'
import { routes } from 'src/util/helper'
import SubmitModal from 'src/modules/admin/submitModal'

// eslint-disable-next-line react/display-name
const Tests: React.FC = React.memo(() => {
  const router = useRouter()
  const dispatch = useDispatch<AppThunkDispatch>()
  const {
    questionsData,
    candidateAnswers,
    loading,
    minuteData,
    questionLoading,
  } = useSelector((state: RootState) => ({
    questionsData: state.candidate.candidateTest.data,
    candidateAnswers: state.candidate.candidateAnswer,
    loading: state.candidate.candidateResult.loading,
    minuteData: state.candidate.getSetting?.data,
    questionLoading: state.candidate.candidateTest.loading,
  }))

  const data: any = []
  const [timerValue] = useState(
    Date.now() + minuteData?.questionTime * 60 * 1000
  )

  const { Countdown } = Statistic

  const [shouldSubmit, setShouldSubmit] = useState(false)
  const isUpdating = useRef(false)

  const [getError, setGetError] = useState(null)
  const [messageApi, contextHolder] = message.useMessage()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [openSubmitModal, setOpenSubmitModal] = useState(false)
  const [initialValue, setInitialValue] = useState({
    answer:
      candidateAnswers[currentQuestionIndex]?.selectedAnswers !== undefined
        ? candidateAnswers[currentQuestionIndex]?.selectedAnswers
        : '',
  })

  const handleNextQuestion = (
    values: { answer: string },
    setFieldValue: any
  ) => {
    const { answer } = values
    const nextQuestionId = questionsData[currentQuestionIndex + 1]?.id
    const question_id = currentQuestion?.id
    dispatch(setCandidateAnswer({ question_id, selectedAnswers: answer || '' }))
    if (currentQuestionIndex < questionsData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
    const nextAnswer = candidateAnswers.find(
      (ca: any) => ca?.question_id === nextQuestionId
    )?.selectedAnswers
    const nextAnswerToSet = nextAnswer !== undefined ? nextAnswer : ''

    dispatch(
      setCandidateAnswer({
        question_id: nextQuestionId,
        selectedAnswers: nextAnswer ? nextAnswer : '',
      })
    )

    setFieldValue('answer', nextAnswerToSet)
    setInitialValue({
      answer: nextAnswerToSet,
    })
  }

  const handlePreviousQuestion = (setFieldValue: any) => {
    if (currentQuestionIndex > 0) {
      const prevQuestionId = questionsData[currentQuestionIndex - 1]?.id
      setCurrentQuestionIndex(currentQuestionIndex - 1)
      const prevAnswer = candidateAnswers.find(
        (ca: any) => ca?.question_id === prevQuestionId
      )?.selectedAnswers
      dispatch(
        setCandidateAnswer({
          question_id: prevQuestionId,
          selectedAnswers: prevAnswer ? prevAnswer : '',
        })
      )
      setInitialValue({
        answer: prevAnswer !== undefined ? prevAnswer : '',
      })
      setFieldValue('answer', prevAnswer !== undefined ? prevAnswer : '')
    }
  }

  const handleSubmitCallback = useCallback(async () => {
    if (!isUpdating.current) {
      isUpdating.current = true
      const mergedArray: any = Array.from(candidateAnswers).concat(data)
      const allData = { testResult: mergedArray, questionsData: questionsData }
      try {
        const res: any = await dispatch(asyncCandidateTestResult(allData))
        // console.log(res,"responseeee")
        if (res.payload?.data?.status === 200) {
          messageApi.open({
            type: 'success',
            content:
              res.payload?.data?.message || 'Test completed successfully',
            duration: 5,
          })
          router.push(routes.candidateSuccess)
        } else {
          messageApi.open({
            type: 'error',
            content: res.payload?.message || 'Something went wrong',
            duration: 5,
          })
          router.push(routes.candidateTestFail)
        }
      } catch (error) {
        messageApi.open({
          type: 'error',
          content: 'Something went wrong',
          duration: 5,
        })
        router.push(routes.candidateTestFail)
      } finally {
        isUpdating.current = false
      }
    }
  }, [candidateAnswers, data, dispatch, messageApi, questionsData, router])

  useEffect(() => {
    if (shouldSubmit) {
      handleSubmitCallback()
    }
  }, [shouldSubmit])

  const onFinish = async () => {
    const isTimeUp = Date.now() > timerValue
    if (isTimeUp) {
      setShouldSubmit(true)
    } else {
      setOpenSubmitModal(true)
    }
  }

  const currentQuestion = questionsData[currentQuestionIndex]

  const getQuestionButtonClass = (questionId: number): string => {
    const answer = candidateAnswers?.find(
      (ca: any) => ca?.question_id === questionId
    )?.selectedAnswers

    if (answer) {
      return 'answered'
    } else if (answer === '') {
      return 'unanswered'
    } else {
      return 'question-button'
    }
  }

  const handleQuestionButtonClick = (
    index: number,
    id: string,
    setFieldValue: any
  ) => {
    setCurrentQuestionIndex(index)

    const prevAnswer = candidateAnswers?.find(
      (ca: any) => ca?.question_id === id
    )?.selectedAnswers

    dispatch(
      setCandidateAnswer({
        question_id: id,
        selectedAnswers: prevAnswer ? prevAnswer : '',
      })
    )

    setFieldValue('answer', prevAnswer !== undefined ? prevAnswer : '')
    setInitialValue({
      answer: prevAnswer !== undefined ? prevAnswer : '',
    })
  }

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        localStorage.removeItem('candToken')
        router.push(routes.candidateTestFail)
      }
    }

    const checkCandTokenAndRedirect = () => {
      const candToken = localStorage.getItem('candToken')
      if (!candToken) {
        router.push(routes.candidateTestFail)
      }
    }

    const handleBeforeUnload = () => {
      localStorage.removeItem('candToken')
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('beforeunload', handleBeforeUnload)
    checkCandTokenAndRedirect()

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [router])

  useEffect(() => {
    const techId = router?.query?.technologyId
    const expId = router?.query?.experienceId
    if (techId && expId) {
      dispatch(
        asyncCandidateTest({
          technology_id: Array.isArray(techId)
            ? techId
            : techId
            ? [techId]
            : [],
          experience_id: expId as string,
        })
      ).then((res: any) => {
        if (res.payload?.data?.status !== 200) {
          setGetError(res.payload?.message)
        } else {
          setGetError(null)
        }
      })
      dispatch(asyncGetSetting())
    }
  }, [])

  return (
    <>
      {contextHolder}
      {questionLoading ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '5rem 0',
          }}
        >
          <Spin size="large" />
        </div>
      ) : getError ? (
        <h2
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'red',
            margin: '5rem 0',
          }}
        >
          {getError}
        </h2>
      ) : (
        <>
          <header className="navbar">
            <Link href="/admin/assessments">
              <img src="/images/logo.webp" alt="Logo" className="logo-image" />
            </Link>
            <div className="timer">
              <Countdown
                value={timerValue}
                onFinish={onFinish}
                format="mm:ss"
              />
            </div>
          </header>
          <Formik
            initialValues={initialValue}
            onSubmit={(values, { setFieldValue }) => {
              if (currentQuestionIndex === questionsData?.length - 1) {
                const { answer } = values
                const question_id = currentQuestion?.id
                data.push({ question_id, selectedAnswers: answer })
                dispatch(
                  setCandidateAnswer({
                    question_id,
                    selectedAnswers: answer || '',
                  })
                )

                setOpenSubmitModal(true)
              } else {
                handleNextQuestion(values, setFieldValue)
              }
            }}
          >
            {({ values, setFieldValue, handleSubmit }) => (
              <form onSubmit={handleSubmit}>
                <div className="tests-container">
                  <div className="tests-left">
                    <div key={currentQuestion?.id} className="tests-ans">
                      <p className="tests-qno">
                        Question no: {currentQuestionIndex + 1}
                      </p>
                      <Divider />
                      <p>{currentQuestion?.Question}</p>
                      {currentQuestion?.questiontype_id === 2 ? (
                        <Checkbox.Group
                          options={currentQuestion?.answers.map(
                            (option: any) => ({
                              label: option.answer,
                              value: option.id.toString(),
                            })
                          )}
                          onChange={(checkedValues) => {
                            const answer = checkedValues.join(',')
                            setFieldValue('answer', answer)
                            const question_id = currentQuestion?.id
                            dispatch(
                              setCandidateAnswer({
                                question_id,
                                selectedAnswers: answer || '',
                              })
                            )
                          }}
                          value={values.answer ? values.answer.split(',') : []}
                          style={{ display: 'flex', flexDirection: 'column' }}
                        />
                      ) : (
                        <Radio.Group
                          onChange={(e) => {
                            setFieldValue('answer', e.target.value)
                            const answer = e.target.value
                            const question_id = currentQuestion?.id
                            dispatch(
                              setCandidateAnswer({
                                question_id,
                                selectedAnswers: answer || '',
                              })
                            )
                          }}
                          value={values?.answer}
                        >
                          {currentQuestion?.answers?.map(
                            (option: { id: number; answer: string }) => (
                              <div key={option.id}>
                                <Radio key={option.id} value={option.id}>
                                  {option.answer}
                                </Radio>
                              </div>
                            )
                          )}
                        </Radio.Group>
                      )}
                    </div>
                    <Divider />
                    <div className="tests-btn">
                      <Button
                        type="primary"
                        htmlType="button"
                        className="back-btn"
                        onClick={() => handlePreviousQuestion(setFieldValue)}
                      >
                        Back
                      </Button>
                      {currentQuestionIndex === questionsData?.length - 1 ? (
                        <Button
                          type="primary"
                          htmlType="submit"
                          className="submit-btn"
                          loading={loading}
                        >
                          Submit
                        </Button>
                      ) : (
                        <Button
                          type="primary"
                          htmlType="submit"
                          className="next-btn"
                        >
                          Next
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="tests-right">
                    <div className="tests-info">
                      <p
                        className="tests-box"
                        style={{ backgroundColor: 'green' }}
                      />
                      <p className="tests-text">Answered</p>
                    </div>
                    <div className="tests-info">
                      <p
                        className="tests-box"
                        style={{ backgroundColor: 'red' }}
                      />
                      <p className="tests-text">Not Answered</p>
                    </div>
                    <div className="tests-info">
                      <p className="tests-box" />
                      <p className="tests-text">Not Visited</p>
                    </div>
                    <h3>Questions</h3>
                    <div className="tests-table">
                      {questionsData?.map((question: any, index: number) => (
                        <Button
                          key={question.id}
                          htmlType="button"
                          className={getQuestionButtonClass(question?.id)}
                          onClick={() =>
                            handleQuestionButtonClick(
                              index,
                              question?.id,
                              setFieldValue
                            )
                          }
                        >
                          {index + 1}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </form>
            )}
          </Formik>
          {openSubmitModal && (
            <SubmitModal
              openModal={openSubmitModal}
              setOpenModal={setOpenSubmitModal}
              onSubmit={handleSubmitCallback}
            />
          )}
        </>
      )}
    </>
  )
})

export default Tests
