import React, { useEffect } from 'react'
import { Button, Card, Col, Divider, Row } from 'antd'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useDispatch, useSelector } from 'react-redux'

import { routes } from 'src/util/helper'
import { asyncGetSetting } from 'src/redux/slices/candidateSlice'
import { AppThunkDispatch, RootState } from 'src/redux/store'

const CandidateInstruction = () => {
  const router = useRouter()
  const dispatch = useDispatch<AppThunkDispatch>()
  const { data } = useSelector((state: RootState) => ({
    data: state.candidate.getSetting.data,
  }))

  const session = useSession()
  useEffect(() => {
    if (session?.data) {
      localStorage.setItem('candToken', session.data?.user?.getToken ?? '')
    }
  }, [session])

  useEffect(() => {
    dispatch(asyncGetSetting())
  }, [])

  return (
    <div>
      <div className="candidate-instruction-row">
        <Row>
          <div className="candidate-instruction-col">
            <Col span={24}>
              <div className="candidate-instruction-card">
                <Card className="candidate-instruction-card-1">
                  <h5 className="candidate-header">Instruction</h5>
                  <Divider />
                  <ul className="candidate-ul">
                    <li>
                      Total number of questions: {data && data?.noOfQuestion}
                    </li>
                    <li>Time allotted: {data && data?.questionTime} Minute</li>
                    <li>
                      Each question carries 1 mark; there are no negative marks.
                    </li>
                    <li>DO NOT refresh the page.</li>
                    <li>DO NOT change the tab.</li>
                    <li>All the best!</li>
                  </ul>
                  <div className="candidate-button">
                    <Button
                      type="primary"
                      onClick={() => {
                        router.push({
                          pathname: routes.candidateTest,
                          query: {
                            technologyId: router?.query?.technologyId,
                            experienceId: router?.query?.experienceId,
                          },
                        })
                      }}
                    >
                      Start Test
                    </Button>
                  </div>
                </Card>
              </div>
            </Col>
          </div>
        </Row>
      </div>
    </div>
  )
}

export default CandidateInstruction
