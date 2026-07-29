import React, { useEffect } from 'react'
import { Card, Col, Divider, Row } from 'antd'
import { useRouter } from 'next/router'

const CandidateSuccess = () => {
  const router = useRouter()

  useEffect(() => {
    const newLocation = {
      ...window.location,
      state: { from: 'CandidateSuccess' },
    }
    router.replace(newLocation)

    window.history.pushState(null, '', window.location.href)
    window.onpopstate = function () {
      window.history.pushState(null, '', window.location.href)
    }
  }, [])

  return (
    <div>
      <div className="candidate-instruction-row">
        <Row>
          <div className="candidate-instruction-col">
            <Col span={24}>
              <div className="candidate-instruction-card">
                <Card className="candidate-instruction-card-1">
                  <h5 className="candidate-header">Success</h5>
                  <Divider />
                  <ul className="candidate-ul">
                    <li>
                      Congratulations! Your test has been successfully
                      completed.
                    </li>
                    <li>
                      Our HR team will be reviewing your results and will get in
                      touch with you shortly.
                    </li>
                  </ul>
                </Card>
              </div>
            </Col>
          </div>
        </Row>
      </div>
    </div>
  )
}

export default CandidateSuccess
