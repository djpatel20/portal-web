import React, { useRef } from 'react'
import { Button } from 'antd'
import Modals from 'src/Components/modal'

const GenerateLinkModal = ({
  linkModal,
  setLinkModal,
  messageApi,
  link,
}: {
  linkModal: boolean
  setLinkModal: Function
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messageApi: any
  link: string
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const copyToClipboard = () => {
    if (textareaRef.current) {
      textareaRef.current.select()
      document.execCommand('copy')
      messageApi.open({
        type: 'success',
        content: 'Link copied to clipboard!',
      })
      setLinkModal(false)
    } else {
      messageApi.open({
        type: 'error',
        content: 'Error copying link to clipboard',
      })
    }
  }

  const footerElem = [
    <Button key="back" onClick={() => setLinkModal(false)}>
      Cancel
    </Button>,
    <Button type="primary" key="submit" onClick={copyToClipboard}>
      Copy Link
    </Button>,
  ]

  const candidateLoginURL = `${process.env.NEXT_PUBLIC_URL}/auth/candidatelogin/${link}`

  return (
    <Modals
      title="Generated Link"
      open={linkModal}
      setOpen={setLinkModal}
      footer={footerElem}
      width={700}
    >
      <textarea
        ref={textareaRef}
        readOnly
        style={{ position: 'absolute', left: '-9999px' }}
        value={candidateLoginURL}
      />
      <h3>{candidateLoginURL}</h3>
    </Modals>
  )
}

export default GenerateLinkModal
