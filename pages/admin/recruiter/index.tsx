/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react'
import { Button, Input, Table, Tooltip, message } from 'antd'
import { AiFillDelete, AiFillEdit } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'
import { getSession, signOut } from 'next-auth/react'
import { GetServerSidePropsContext } from 'next'
import { Session } from 'next-auth'
import { BsSearch, BsX } from 'react-icons/bs'

import { AppThunkDispatch, RootState } from 'src/redux/store'
import { RecruiterAddModal, RecruiterEditModal } from 'src/modules/admin'
import { RecruiterDataType } from 'src/types/module'
import ConfirmationModal from 'src/Components/confirmationModal'
import {
  asyncDeleteRecruiter,
  asyncGetRecruiter,
} from 'src/redux/slices/adminSlice'
import { routes, userType } from 'src/util/helper'

const { Column } = Table

const Recruiter = () => {
  const dispatch = useDispatch<AppThunkDispatch>()
  const { data, loading, pagination, deleteLoading } = useSelector(
    (state: RootState) => ({
      data: state.admin.getRecruiter.data,
      loading: state.admin.getRecruiter.loading,
      pagination: state.admin.getRecruiter.pagination,
      deleteLoading: state.admin.deleteRecruiter.loading,
    })
  )
  const [messageApi, contextHolder] = message.useMessage()

  const initModalData: RecruiterDataType = {
    user_name: '',
    email_address: '',
    mobile_number: '',
  }

  const [searchText, setSearchText] = useState('')
  const [confirmation, setConfirmation] = useState(false)
  const [deleteId, setDeleteId] = useState(0)
  const [openAddModal, setOpenAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [modalData, setModalData] = useState({
    mode: '',
    data: initModalData,
  })

  // const data: any = [
  //   {
  //     name: 'Vijay narola',
  //     email: 'vnarola@sigmasolve.net',
  //     phone: '7046178392',
  //   },
  //   {
  //     name: 'Nitin bhalani',
  //     email: 'nbhalani@sigmasolve.net',
  //     phone: '7046178392',
  //   },
  //   {
  //     name: 'Deep sorathiya',
  //     email: 'dsorathiya@sigmasolve.net',
  //     phone: '7046178392',
  //   },
  // ]

  const SearchBar = () => {
    return (
      <div className="search-main">
        <p>Total Records: {pagination.totalItems}</p>
        <div>
          <Input
            placeholder={'Search Name or Email'}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ margin: '0', border: '1px solid black' }}
            prefix={<BsSearch />}
            suffix={
              searchText && (
                <BsX
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSearchText('')}
                />
              )
            }
          />
        </div>
      </div>
    )
  }

  useEffect(() => {
    const delay = 500
    const timeoutId = setTimeout(() => {
      dispatch(
        asyncGetRecruiter({
          page: 1,
          pageSize: 10,
          search: searchText,
        })
      )
    }, delay)
    return () => clearTimeout(timeoutId)
  }, [searchText])

  const header = () => {
    return (
      <div className="cand-header">
        <div className="cand-title">
          <h1>Recruiters</h1>
        </div>
        <div>
          <Button
            type="primary"
            onClick={() => {
              setOpenAddModal(true)
            }}
            className="gap-2"
          >
            Add Recruiter
          </Button>
        </div>
      </div>
    )
  }

  const handleDelete = () => {
    dispatch(asyncDeleteRecruiter(deleteId)).then((res: any) => {
      if (res.payload?.data?.status === 200) {
        setConfirmation(false)
        messageApi.open({
          type: 'success',
          content:
            res.payload?.data?.message || 'Recruiter deleted successfully',
        })
        dispatch(
          asyncGetRecruiter({
            page: pagination.page || 1,
            pageSize: pagination.pageSize || 10,
            search: searchText,
          })
        )
        setDeleteId(0)
      } else {
        messageApi.open({
          type: 'error',
          content: res.payload?.message || 'Something went wrong',
        })
        setConfirmation(false)
      }
    })
  }

  const onPageChange = (page: number, pageSize: number) => {
    dispatch(
      asyncGetRecruiter({
        page: page,
        pageSize: pageSize,
        search: searchText,
      })
    )
  }

  useEffect(() => {
    dispatch(
      asyncGetRecruiter({
        page: pagination.page || 1,
        pageSize: pagination.pageSize || 10,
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
    <div className="table-container">
      <h4 className="header-global">{header()}</h4>
      {contextHolder}
      <Table
        title={SearchBar}
        dataSource={data}
        bordered
        loading={loading}
        className="table-padding cand-table"
        pagination={{
          current: pagination.page,
          pageSize: pagination.pageSize,
          total: pagination?.totalItems,
          onChange: (page, pageSize) => {
            onPageChange(page, pageSize)
          },
          showSizeChanger: true,
          pageSizeOptions: ['5', '10', '20', '50'],
          locale: { items_per_page: 'per page' },
        }}
      >
        <Column
          title="Name"
          key="user_name"
          render={(record) => record?.user_name}
        />
        <Column
          title="Email"
          key="email_address"
          render={(record) => record?.email_address}
        />
        <Column
          title="Phone"
          key="mobile_number"
          render={(record) => record?.mobile_number}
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
                    setOpenEditModal(true)
                    setModalData({
                      mode: 'edit',
                      data: rowData,
                    })
                  }}
                >
                  <AiFillEdit size={20} color="blue" />
                </i>
              </Tooltip>
              <Tooltip title="Delete">
                <i
                  className="action"
                  onClick={() => {
                    setConfirmation(true)
                    setDeleteId(rowData.userGuid)
                  }}
                >
                  <AiFillDelete size={20} color="red" />
                </i>
              </Tooltip>
            </div>
          )}
        />
      </Table>
      {openAddModal && (
        <RecruiterAddModal
          openModal={openAddModal}
          setOpenModal={setOpenAddModal}
          messageApi={messageApi}
        />
      )}
      {openEditModal && (
        <RecruiterEditModal
          openModal={openEditModal}
          setOpenModal={setOpenEditModal}
          messageApi={messageApi}
          modalData={modalData}
        />
      )}
      {confirmation && (
        <ConfirmationModal
          title={'Delete Recruiter'}
          open={confirmation}
          setOpen={setConfirmation}
          onYes={handleDelete}
          loading={deleteLoading}
        />
      )}
    </div>
  )
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session: Session | null = await getSession(context)
  if (
    !session ||
    !session.access_token ||
    session.user.data?.user_type === userType.recruiter
  ) {
    return {
      redirect: {
        destination: '/auth/login',
        permanent: false,
      },
    }
  }
  return {
    props: {},
  }
}

export default Recruiter
