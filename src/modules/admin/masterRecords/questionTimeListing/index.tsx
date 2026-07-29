import React, { useEffect, useState } from 'react'
import { Table, Tooltip, message } from 'antd'
import { AiFillEdit } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'
import { signOut } from 'next-auth/react'

import QuestionTimeModal from './questionTimeListingModal'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import { asyncGetQuestionTime } from 'src/redux/slices/masterRecordSlice'
import { routes } from 'src/util/helper'

const { Column } = Table

const QuestionTimeListing = () => {
  const dispatch = useDispatch<AppThunkDispatch>()
  const { data, loading, pagination } = useSelector((state: RootState) => ({
    data: state.masterRecord.getQuestionTime.data,
    loading: state.masterRecord.getQuestionTime.loading,
    pagination: state.masterRecord.getQuestionTime.pagination,
  }))

  const transformedData = data ? [data] : []

  const [messageApi, contextHolder] = message.useMessage()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const initModalData: any = {
    noOfQuestion: '',
    questionTime: '',
  }

  const [openModal, setOpenModal] = useState(false)
  const [modalData, setModalData] = useState({
    data: initModalData,
  })

  const header = () => {
    return (
      <div>
        <div className="tech-header">
          <p className="master-title">Question and Time Management</p>
        </div>
      </div>
    )
  }

  // const onPageChange = (page: number, pageSize: number) => {
  //   dispatch(
  //     asyncGetQuestionTime({
  //       page: page,
  //       pageSize: pageSize,
  //       // search: searchText,
  //     })
  //   )
  // }

  useEffect(() => {
    dispatch(
      asyncGetQuestionTime({
        page: pagination.page || 1,
        pageSize: pagination.pageSize || 5,
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ).then(async (res: any) => {
      if (res.payload?.data?.status === 401) {
        await signOut({
          callbackUrl: routes.login,
          redirect: false,
        }).then(() => {
          window.location.href = routes.login
          localStorage.clear()
        })
      }
    })
  }, [])

  return (
    <div>
      {contextHolder}
      <h4 className="header-global">{header()}</h4>
      <Table
        // title={SearchBar}
        dataSource={transformedData}
        bordered
        className="table-padding"
        loading={loading}
        size="middle"
        pagination={{ position: ['none', 'none'] }}
        // pagination={{
        //   current: pagination.page,
        //   pageSize: pagination.pageSize,
        //   total: pagination.totalItems,
        //   onChange: (page, pageSize) => {
        //     onPageChange(page, pageSize)
        //   },
        //   showSizeChanger: true,
        //   pageSizeOptions: ['5', '10', '20', '50'],
        // }}
      >
        <Column
          title="Number of questions"
          dataIndex="noOfQuestion"
          key="noOfQuestion"
        />
        <Column
          title="Time"
          dataIndex="questionTime"
          key="questionTime"
          width="40%"
        />
        <Column
          title="Action"
          key="action"
          width="20%"
          align="center"
          render={(rowData) => (
            <div className="action-icons">
              <Tooltip title="Edit">
                <i
                  onClick={() => {
                    setOpenModal(true)
                    setModalData({
                      data: rowData,
                    })
                  }}
                >
                  <AiFillEdit size={20} color="blue" />
                </i>
              </Tooltip>
            </div>
          )}
        />
      </Table>
      {openModal && (
        <QuestionTimeModal
          openModal={openModal}
          setOpenModal={setOpenModal}
          modalData={modalData}
          messageApi={messageApi}
        />
      )}
    </div>
  )
}

export default QuestionTimeListing
