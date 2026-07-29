import React, { useEffect, useState } from 'react'
import { Table, Button, Tooltip, message, Input } from 'antd'
import { AiFillEdit, AiFillDelete } from 'react-icons/ai'
import { BsSearch, BsX } from 'react-icons/bs'
import { useDispatch, useSelector } from 'react-redux'
import { signOut } from 'next-auth/react'

import TechnologyModal from './technologyModal'
import { TechnologyFormType } from '../../../../types/module'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncDeleteTechnology,
  asyncGetTechnology,
} from 'src/redux/slices/masterRecordSlice'
import ConfirmationModal from 'src/Components/confirmationModal'
import { routes } from 'src/util/helper'

const { Column } = Table

const TechnologyListing = () => {
  const dispatch = useDispatch<AppThunkDispatch>()
  const { data, loading, deleteLoading, pagination } = useSelector(
    (state: RootState) => ({
      data: state.masterRecord.getTechnology.data,
      loading: state.masterRecord.getTechnology.loading,
      deleteLoading: state.masterRecord.deleteTechnology.deleteLoading,
      pagination: state.masterRecord.getTechnology.pagination,
    })
  )

  const [messageApi, contextHolder] = message.useMessage()

  const initModalData: TechnologyFormType = {
    name: '',
    passingPercentage: '',
  }

  const [currentColumn, setCurrentColumn] = useState('')
  const [sortOrder, setSortOrder] = useState('')
  const [searchText, setSearchText] = useState('')
  const [confirmation, setConfirmation] = useState(false)
  const [deleteId, setDeleteId] = useState(0)
  const [openModal, setOpenModal] = useState(false)
  const [modalData, setModalData] = useState({
    mode: '',
    data: initModalData,
  })

  const header = () => {
    return (
      <div>
        <div className="tech-header">
          <p className="master-title">Technology</p>
          <Button
            type="primary"
            onClick={() => {
              setOpenModal(true)
              setModalData({
                mode: 'add',
                data: initModalData,
              })
            }}
            id="button-class1"
          >
            Add Technology
          </Button>
        </div>
      </div>
    )
  }

  const SearchBar = () => {
    return (
      <div className="search-main">
        <p>Total Records: {pagination.totalItems}</p>
        <div>
          <Input
            placeholder={'Search Technology'}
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
        asyncGetTechnology({
          page: 1,
          pageSize: 5,
          search: searchText,
        })
      )
    }, delay)
    return () => clearTimeout(timeoutId)
  }, [searchText])

  const handleDelete = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dispatch(asyncDeleteTechnology({ id: deleteId })).then((res: any) => {
      if (res.payload?.data?.status === 200) {
        setConfirmation(false)
        messageApi.open({
          type: 'success',
          content:
            res.payload?.data?.message || 'Technology deleted successfully',
        })
        const totalItemsAfterDeletion = pagination.totalItems - 1

        if (totalItemsAfterDeletion <= pagination.pageSize) {
          dispatch(
            asyncGetTechnology({
              page: pagination.page - 1 || 1,
              pageSize: pagination.pageSize || 5,
              search: searchText,
            })
          )
        } else {
          dispatch(
            asyncGetTechnology({
              page: pagination.page || 1,
              pageSize: pagination.pageSize || 5,
              search: searchText,
            })
          )
        }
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

  const fetchData = (
    page: number,
    pageSize: number,
    sortOrder?: string,
    column?: string
  ) => {
    dispatch(
      asyncGetTechnology({
        page,
        pageSize,
        order: sortOrder,
        orderBy: column,
        search: searchText,
      })
    )
  }

  const handleSort = (column: string) => {
    let newSortOrder

    if (column !== currentColumn) {
      newSortOrder = 'ASC'
    } else {
      if (sortOrder === 'ASC') {
        newSortOrder = 'DESC'
      } else if (sortOrder === 'DESC') {
        newSortOrder = ''
      } else {
        newSortOrder = 'ASC'
      }
    }

    setSortOrder(newSortOrder)
    setCurrentColumn(column)
    fetchData(1, 5, newSortOrder, column)
  }

  const onPageChange = (page: number, pageSize: number) => {
    fetchData(page, pageSize, sortOrder, currentColumn)
  }

  // const handleSort = (column: string) => {
  //   let newSortOrder
  //   if (column === 'name') {
  //     newSortOrder = !sort ? 'ASC' : 'DESC'
  //     setSort(!sort)
  //   } else if (column === 'passingPercentage') {
  //     newSortOrder = !sortPercentage ? 'ASC' : 'DESC'
  //     setSortPercentage(!sortPercentage)
  //   }

  //   dispatch(
  //     asyncGetTechnology({
  //       page: pagination.page || 1,
  //       pageSize: pagination.pageSize || 5,
  //       order: newSortOrder,
  //       orderBy: column,
  //       search: searchText,
  //     })
  //   )
  // }

  // const onPageChange = (page: number, pageSize: number) => {
  //   dispatch(
  //     asyncGetTechnology({
  //       page: page,
  //       pageSize: pageSize,
  //       search: searchText,
  //     })
  //   )
  // }

  useEffect(() => {
    dispatch(
      asyncGetTechnology({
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
        title={SearchBar}
        dataSource={data}
        bordered
        className="table-padding"
        loading={loading}
        size="middle"
        pagination={{
          current: pagination.page,
          pageSize: pagination.pageSize,
          total: pagination.totalItems,
          onChange: (page, pageSize) => {
            onPageChange(page, pageSize)
          },
          showSizeChanger: true,
          pageSizeOptions: ['5', '10', '20', '50'],
          locale: { items_per_page: 'per page' },
        }}
      >
        <Column
          title="Technology"
          dataIndex="name"
          key="name"
          sorter={true}
          onHeaderCell={() => ({
            onClick: () => handleSort('name'),
          })}
        />
        <Column
          title="Passing percentage"
          dataIndex="passingPercentage"
          key="passingPercentage"
          width="40%"
          sorter={true}
          onHeaderCell={() => ({
            onClick: () => handleSort('passingPercentage'),
          })}
          render={(passingPercentage) => (
            <div style={{ textAlign: 'center' }}>
              {passingPercentage !== null ? `${passingPercentage}%` : ''}
            </div>
          )}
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
                    setDeleteId(rowData.id)
                  }}
                >
                  <AiFillDelete size={20} color="red" />
                </i>
              </Tooltip>
            </div>
          )}
        />
      </Table>
      {openModal && (
        <TechnologyModal
          openModal={openModal}
          setOpenModal={setOpenModal}
          modalData={modalData}
          messageApi={messageApi}
        />
      )}
      {confirmation && (
        <ConfirmationModal
          title={'Delete Technology'}
          open={confirmation}
          setOpen={setConfirmation}
          onYes={handleDelete}
          loading={deleteLoading}
        />
      )}
    </div>
  )
}

export default TechnologyListing
