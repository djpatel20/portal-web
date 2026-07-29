import React from 'react'
import { Button } from 'antd'
import { HiOutlineFolderDownload } from 'react-icons/hi'

const DownloadGoogleSheetButton = () => {
  // const handleDownloadClick = () => {

  // const googleSheetUrl =
  //   'https://docs.google.com/spreadsheets/d/1QozMsF65jteOwKX5fclmcqTe9zW65FsNn6UKUkq1UaE/edit#gid=0'

  //   window.open(googleSheetUrl, '_blank')
  // }

  const handleDownloadClick = () => {
    const filePath = '/document/Sample_Interview_Question_Bank.xlsx'
    window.open(filePath, '_blank')
  }

  return (
    <Button
      onClick={handleDownloadClick}
      type="primary"
      className="gap-2"
      style={{ display: 'flex', alignItems: 'center' }}
      icon={<HiOutlineFolderDownload size={18} />}
    >
      Sample Sheet
    </Button>
  )
}

export default DownloadGoogleSheetButton
