import React, { useEffect } from 'react'
import { Card, Col, Divider, Row } from 'antd'
import { useRouter } from 'next/router'

const CandidateTestFail = () => {
  const router = useRouter()

  useEffect(() => {
    const newLocation = {
      ...window.location,
      state: { from: 'CandidateTestFail' },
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
        <Row justify="center" align="middle" style={{ minHeight: '80vh' }}>
          <div className="candidate-instruction-col">
            <Col span={24}>
              <div className="candidate-instruction-card">
                <Card
                  className="candidate-instruction-card-1"
                  style={{ color: 'red' }}
                >
                  <h5 className="candidate-header">Failure</h5>
                  <Divider />
                  <ul className="candidate-ul" style={{ fontSize: '18px' }}>
                    <li>
                      Its look like you change tab or page reload or internet
                      failure.
                    </li>
                    <li>Please contact HR for new link & try again.</li>
                    {/* <li>If there is any problem please contact HR</li> */}
                  </ul>
                  <div className="candidate-button"></div>
                </Card>
              </div>
            </Col>
          </div>
        </Row>
      </div>
    </div>
  )
}

export default CandidateTestFail
