import React from 'react'
import { useRouter } from 'next/router'
import { Button, Result } from 'antd'

const Custom404 = () => {
  const router = useRouter()

  return (
    <>
      <Result
        status="404"
        title="404"
        subTitle="Sorry, the page you visited does not exist."
        style={{ height: 'auto' }}
        extra={
          <Button type="primary" onClick={() => router.back()}>
            Go to Previous Page
          </Button>
        }
      />
    </>
  )
}

export default Custom404
