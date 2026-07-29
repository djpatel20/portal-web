/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from 'react'
import { Divider, Spin } from 'antd'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'

import { asyncGetResultView } from 'src/redux/slices/candidateSlice'
import { AppThunkDispatch, RootState } from 'src/redux/store'

const CandidateResult = () => {
  const dispatch = useDispatch<AppThunkDispatch>()
  const router = useRouter()

  const candidateGuid = router.query.candidateGuid as string

  const { data, loading } = useSelector((state: RootState) => ({
    data: state.candidate.getCandidateResultView.data,
    loading: state.candidate.getCandidateResultView.loading,
  }))

  useEffect(() => {
    if (candidateGuid) {
      dispatch(asyncGetResultView(candidateGuid))
    }
  }, [dispatch, router])

  return (
    <div className="container">
      {loading ? (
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
      ) : (
        <>
          <div>
            <div className="header">
              <h3 className="h3">Test Result</h3>
            </div>
            <div className="candidate-info-div">
              <div className="candidate-info">
                <p className="h5">
                  Candidate Name :{' '}
                  <span>
                    {data?.candidate?.first_name} {data?.candidate?.last_name}
                  </span>
                </p>
                <p className="h5">
                  Experience : {data?.candidate?.experiences.name}
                </p>
                <p className="h5">
                  Technology :{' '}
                  {data?.candidate?.Technology?.map(
                    (tech: { id: number; name: string }) => `${tech?.name} , `
                  )}
                </p>
              </div>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th className="th">Question no</th>
                  <th className="th" style={{ backgroundColor: '#f2f2f2' }}>
                    Question
                  </th>
                  <th className="th" style={{ backgroundColor: '#f2f2f2' }}>
                    Your answer
                  </th>
                  <th className="th" style={{ backgroundColor: '#f2f2f2' }}>
                    Correct answers
                  </th>
                </tr>
              </thead>
              <tbody>
                {data?.testResult?.map((result: any, index: number) => {
                  return (
                    <tr key={index}>
                      <td className="td">{index + 1}</td>
                      <td className="td">{result.question}</td>
                      <td
                        className="td"
                        style={{
                          color:
                            result?.selectedAnswer &&
                            result?.correctAnswer &&
                            result?.selectedAnswer.id ===
                              result?.correctAnswer.id
                              ? 'green'
                              : 'red',
                        }}
                      >
                        {result.selectedAnswer?.answer
                          ? result.selectedAnswer?.answer
                          : '-'}
                      </td>
                      <td className="td">{result.correctAnswer?.answer}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="centered-card">
            <div style={{ width: 664 }} className="total-result">
              <ul
                className="ul"
                style={{ paddingLeft: '15px', paddingRight: '15px' }}
              >
                <h3 className="h3">
                  Marks: {data?.totalresult?.correct_answers}/
                  {data?.totalresult?.total_questions}
                </h3>
                <Divider />
                <li className="li">
                  Total number of questions
                  <span> {data?.totalresult?.total_questions}</span>
                </li>
                <li className="li">
                  Number of answered questions
                  <span>
                    {parseInt(data?.totalresult?.correct_answers) +
                      parseInt(data?.totalresult?.wrong_answers)}
                  </span>
                </li>
                <li className="li">
                  Number of unanswered questions
                  <span> {data?.totalresult?.blank_responses}</span>
                </li>
                <li className="li">
                  Number of correct answered questions
                  <span> {data?.totalresult?.correct_answers}</span>
                </li>
                <li className="li">
                  Passing percentage
                  <span> {data?.totalresult?.passingPercentage}</span>
                </li>
                <li className="li">
                  Percentage
                  <span> {data?.totalresult?.percentage}</span>
                </li>
                <li className="li">
                  Result<span> {data?.totalresult?.pass_status}</span>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default CandidateResult
