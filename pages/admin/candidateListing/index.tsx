/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react'
import { Table, Button, Tooltip, message, Input, Checkbox, Spin } from 'antd'
import { AiFillEdit, AiFillDelete } from 'react-icons/ai'
import { BsFillEyeFill, BsSearch, BsX, BsFiletypePdf } from 'react-icons/bs'
import { GetServerSidePropsContext } from 'next'
import { Session } from 'next-auth'
import { getSession, signOut } from 'next-auth/react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import { MdFilterAlt } from 'react-icons/md'
import { FilterDropdownProps } from 'antd/es/table/interface'
import moment from 'moment'
import { LoadingOutlined } from '@ant-design/icons'

import { CandidateModal, GenerateLinkModal } from 'src/modules/admin'
import { CandidateFormType } from 'src/types/module'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncDeleteCandidate,
  asyncGenerateLink,
  asyncGetCandidate,
  asyncGetResume,
} from 'src/redux/slices/adminSlice'
import ConfirmationModal from 'src/Components/confirmationModal'
import {
  asyncGetExperience,
  asyncGetHiringStatus,
  asyncGetTechnology,
} from 'src/redux/slices/masterRecordSlice'
import { routes } from 'src/util/helper'

const { Column } = Table

const CandidateListing = () => {
  const router = useRouter()
  const dispatch = useDispatch<AppThunkDispatch>()
  const {
    loading,
    data,
    pagination,
    deleteLoading,
    linkLoading,
    link,
    experienceData,
    technologyData,
    hiringStatusData,
    resumeLink,
    resumeLoading,
  } = useSelector((state: RootState) => ({
    loading: state.admin.getCandidate.loading,
    data: state.admin.getCandidate.data,
    pagination: state.admin.getCandidate.pagination,
    deleteLoading: state.admin.deleteCandidate.deleteLoading,
    linkLoading: state.admin.generateLink.loading,
    link: state.admin.generateLink.data,
    experienceData: state.masterRecord.getExperience,
    technologyData: state.masterRecord.getTechnology,
    hiringStatusData: state.masterRecord.getHiringStatus,
    resumeLink: state.admin.getResume.data,
    resumeLoading: state.admin.getResume.loading,
  }))

  const [messageApi, contextHolder] = message.useMessage()

  const initModalData: CandidateFormType = {
    last_name: '',
    email: '',
    mobile_number: '',
    technologies: [],
    experience: '',
    hiring_status: '',
    document: '',
    invited_on: null,
    applied_on: null,
    first_name: '',
  }

  const [clickId, setClickId] = useState('')
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [searchText, setSearchText] = useState('')
  const [confirmation, setConfirmation] = useState(false)
  const [deleteId, setDeleteId] = useState(0)
  const [linkModal, setLinkModal] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [modalData, setModalData] = useState({
    mode: '',
    data: initModalData,
  })
  // const [sortName, setSortName] = useState(true)
  // const [sortEmail, setSortEmail] = useState(true)
  // const [sortInviteOn, setSortInviteOn] = useState(true)
  // const [sortAppliedOn, setSortAppliedOn] = useState(true)
  // const [sortStartTime, setSortStartTime] = useState(true)
  // const [sortEndTime, setSortEndTime] = useState(true)
  const [currentColumn, setCurrentColumn] = useState('')
  const [sortOrder, setSortOrder] = useState('')
  const [selectedFilters, setSelectedFilters] = useState<any>({
    technologies: [],
    experience: [],
    hiring_status: [],
  })

  useEffect(() => {
    dispatch(asyncGetExperience({}))
    dispatch(asyncGetTechnology({}))
    dispatch(asyncGetHiringStatus({}))
  }, [dispatch])

  const getColumnFilterProps = (dataIndex: string) => ({
    filterDropdown: ({ confirm, clearFilters }: FilterDropdownProps) => (
      <div
        className="custom-scrollbar"
        style={{
          padding: 8,
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '300px',
          overflowY: 'auto',
          position: 'relative',
        }}
      >
        {dataIndex === 'technologies' && (
          <>
            <Checkbox.Group
              options={technologyData?.data?.map(
                (technologyItem: {
                  name: string
                  id: { toString: () => number }
                }) => ({
                  label: technologyItem.name,
                  value: technologyItem.id.toString(),
                })
              )}
              value={selectedFilters?.technologies}
              onChange={(values) =>
                setSelectedFilters({ ...selectedFilters, technologies: values })
              }
              style={{ padding: 12, display: 'flex', flexDirection: 'column' }}
            />
            <div
              style={{
                position: 'sticky',
                bottom: -8,
                padding: '4px',
                textAlign: 'center',
                backgroundColor: 'white',
              }}
            >
              <div
                style={{
                  marginTop: 4,
                  gap: 4,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <Button
                  type="primary"
                  style={{ width: 'calc(50% - 2px)', padding: 0 }}
                  onClick={() => {
                    setSelectedFilters({
                      ...selectedFilters,
                      technologies: [],
                    })
                    dispatch(
                      asyncGetCandidate({
                        page: 1,
                        pageSize: 10,
                        technology: '',
                        experience: selectedFilters?.experience.toString(),
                        hiringStatus: selectedFilters?.hiring_status.toString(),
                      })
                    )
                    clearFilters?.()
                    confirm?.()
                  }}
                >
                  Reset
                </Button>
                <Button
                  type="primary"
                  style={{ width: 'calc(50% - 2px)', padding: 0 }}
                  onClick={() => {
                    dispatch(
                      asyncGetCandidate({
                        page: 1,
                        pageSize: 10,
                        technology: selectedFilters?.technologies.toString(),
                        experience: selectedFilters?.experience.toString(),
                        hiringStatus: selectedFilters?.hiring_status.toString(),
                      })
                    )
                    confirm?.()
                  }}
                >
                  OK
                </Button>
              </div>
            </div>
          </>
        )}
        {dataIndex === 'experience' && (
          <>
            <Checkbox.Group
              options={experienceData?.data?.map(
                (experienceItem: { name: string; id: number }) => ({
                  label: experienceItem.name,
                  value: experienceItem.id,
                })
              )}
              value={selectedFilters?.experience}
              onChange={(values) =>
                setSelectedFilters({ ...selectedFilters, experience: values })
              }
              style={{ padding: 12, display: 'flex', flexDirection: 'column' }}
            />
            <div
              style={{
                position: 'sticky',
                bottom: 0,
                padding: '4px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  marginTop: 4,
                  gap: 4,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <Button
                  type="primary"
                  style={{ width: 'calc(50% - 2px)', padding: 0 }}
                  onClick={() => {
                    setSelectedFilters({
                      ...selectedFilters,
                      experience: [],
                    })
                    dispatch(
                      asyncGetCandidate({
                        page: 1,
                        pageSize: 10,
                        technology: selectedFilters?.technologies.toString(),
                        experience: '',
                        hiringStatus: selectedFilters?.hiring_status.toString(),
                      })
                    )
                    clearFilters?.()
                    confirm?.()
                  }}
                >
                  Reset
                </Button>
                <Button
                  type="primary"
                  style={{ width: 'calc(50% - 2px)', padding: 0 }}
                  onClick={() => {
                    dispatch(
                      asyncGetCandidate({
                        page: 1,
                        pageSize: 10,
                        technology: selectedFilters?.technologies.toString(),
                        experience: selectedFilters?.experience.toString(),
                        hiringStatus: selectedFilters?.hiring_status.toString(),
                      })
                    )
                    confirm?.()
                  }}
                >
                  OK
                </Button>
              </div>
            </div>
          </>
        )}
        {dataIndex === 'hiring_status' && (
          <>
            <Checkbox.Group
              options={hiringStatusData?.data?.map(
                (hiringStatusItem: {
                  name: string
                  id: { toString: () => number }
                }) => ({
                  label: hiringStatusItem.name,
                  value: hiringStatusItem.id.toString(),
                })
              )}
              value={selectedFilters?.hiring_status}
              onChange={(values) =>
                setSelectedFilters({
                  ...selectedFilters,
                  hiring_status: values,
                })
              }
              style={{ padding: 12, display: 'flex', flexDirection: 'column' }}
            />
            <div
              style={{
                position: 'sticky',
                bottom: 0,
                padding: '4px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  marginTop: 4,
                  gap: 4,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <Button
                  type="primary"
                  style={{ width: 'calc(50% - 2px)', padding: 0 }}
                  onClick={() => {
                    setSelectedFilters({
                      ...selectedFilters,
                      hiring_status: [],
                    })
                    dispatch(
                      asyncGetCandidate({
                        page: 1,
                        pageSize: 10,
                        technology: selectedFilters?.technologies.toString(),
                        experience: selectedFilters?.experience.toString(),
                        hiringStatus: '',
                      })
                    )
                    clearFilters?.()
                    confirm?.()
                  }}
                >
                  Reset
                </Button>
                <Button
                  type="primary"
                  style={{ width: 'calc(50% - 2px)', padding: 0 }}
                  onClick={() => {
                    dispatch(
                      asyncGetCandidate({
                        page: 1,
                        pageSize: 10,
                        technology: selectedFilters?.technologies.toString(),
                        experience: selectedFilters?.experience.toString(),
                        hiringStatus: selectedFilters?.hiring_status.toString(),
                      })
                    )
                    confirm?.()
                  }}
                >
                  OK
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    ),
    filterIcon: (filtered: any) => (
      <Tooltip title="Filter">
        <Button
          type="link"
          size="small"
          style={{ color: filtered ? '#1890ff' : undefined }}
        >
          <MdFilterAlt size={20} color="black" />
        </Button>
      </Tooltip>
    ),
  })

  const handleRowSelectionChange = (
    selectedRowKeys: any,
    selectedRows: any
  ) => {
    const firstRow = selectedRows[0]
    if (
      selectedRows.every(
        (row: any) =>
          matchValues(
            row?.technologies?.map(
              (tech: { id: number; name: string }) => tech.id
            ),
            firstRow?.technologies?.map(
              (tech: { id: number; name: string }) => tech.id
            )
          ) && row?.experiences?.id === firstRow?.experiences?.id
      )
    ) {
      setSelectedRowKeys(selectedRowKeys)
    } else {
      messageApi.open({
        type: 'error',
        content: 'Selected rows have different technology or experience.',
        duration: 5,
      })
    }
  }

  const matchValues = (
    array1: (string | number)[],
    array2: (string | number)[]
  ) => {
    if (array1?.length !== array2?.length) {
      return false
    }
    const sortedArray1 = array1?.slice()?.sort()
    const sortedArray2 = array2?.slice()?.sort()
    return JSON.stringify(sortedArray1) === JSON.stringify(sortedArray2)
  }

  const rowSelection = {
    onChange: handleRowSelectionChange,
    selectedRowKeys,
  }

  const header = () => {
    return (
      <div className="cand-header">
        <h1>Candidates</h1>
        <div>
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
            Add Candidate
          </Button>
        </div>
      </div>
    )
  }

  const SearchBar = () => {
    return (
      <div className="search-main">
        <div className="search-title-button">
          <p>Total Records: {pagination?.totalItems}</p>
          {selectedRowKeys?.length >= 1 && (
            <Button
              loading={linkLoading}
              onClick={() => {
                if (selectedRowKeys?.length < 1) {
                  messageApi.open({
                    type: 'error',
                    content: 'Please select at least one candidate.',
                  })
                } else {
                  dispatch(
                    asyncGenerateLink({ candidates_id: selectedRowKeys })
                  ).then((res: any) => {
                    if (res.payload?.data?.status === 200) {
                      setLinkModal(true)
                    } else {
                      messageApi.open({
                        type: 'error',
                        content: res.payload?.message || 'Something went wrong',
                      })
                    }
                  })
                }
              }}
            >
              Generate Link
            </Button>
          )}
        </div>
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
        asyncGetCandidate({
          page: 1,
          pageSize: 10,
          search: searchText,
        })
      )
    }, delay)
    return () => clearTimeout(timeoutId)
  }, [searchText])

  const handleDelete = () => {
    dispatch(asyncDeleteCandidate(deleteId)).then((res: any) => {
      if (res.payload?.data?.status === 200) {
        setConfirmation(false)
        messageApi.open({
          type: 'success',
          content:
            res.payload?.data?.message || 'Candidate deleted successfully',
        })
        dispatch(
          asyncGetCandidate({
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

  useEffect(() => {
    if (resumeLink) {
      const link = `${process.env.NEXT_PUBLIC_SIT_BACKEND}${resumeLink}`
      window.open(link, '_blank')
    }
  }, [resumeLink])

  const getCandidateResume = (id: string) => {
    dispatch(asyncGetResume(id)).then((res: any) => {
      if (res.payload?.data?.status === 200) {
        messageApi.open({
          type: 'success',
          content: res.payload?.data?.message,
        })
      } else {
        messageApi.open({
          type: 'error',
          content: res.payload?.message || 'Something went wrong',
        })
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
      asyncGetCandidate({
        page: page,
        pageSize: pageSize,
        order: sortOrder,
        orderBy: column,
        search: searchText,
        technology: selectedFilters?.technologies.toString(),
        experience: selectedFilters?.experience.toString(),
        hiringStatus: selectedFilters?.hiring_status.toString(),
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
    fetchData(1, 10, newSortOrder, column)
  }

  const onPageChange = (page: number, pageSize: number) => {
    fetchData(page, pageSize, sortOrder, currentColumn)
  }

  // const handleSort = (column: string) => {
  //   let newSortOrder
  //   if (column === 'first_name') {
  //     newSortOrder = !sortName ? 'ASC' : 'DESC'
  //     setSortName(!sortName)
  //   } else if (column === 'email') {
  //     newSortOrder = !sortEmail ? 'ASC' : 'DESC'
  //     setSortEmail(!sortEmail)
  //   } else if (column === 'invited_on') {
  //     newSortOrder = !sortInviteOn ? 'ASC' : 'DESC'
  //     setSortInviteOn(!sortInviteOn)
  //   } else if (column === 'applied_on') {
  //     newSortOrder = !sortAppliedOn ? 'ASC' : 'DESC'
  //     setSortAppliedOn(!sortAppliedOn)
  //   } else if (column === 'test_startTime') {
  //     newSortOrder = !sortStartTime ? 'ASC' : 'DESC'
  //     setSortStartTime(!sortStartTime)
  //   } else if (column === 'test_endTime') {
  //     newSortOrder = !sortEndTime ? 'ASC' : 'DESC'
  //     setSortEndTime(!sortEndTime)
  //   }

  //   dispatch(
  //     asyncGetCandidate({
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
  //     asyncGetCandidate({
  //       page: page,
  //       pageSize: pageSize,
  //       search: searchText,
  //       technology: selectedFilters?.technologies.toString(),
  //       experience: selectedFilters?.experience.toString(),
  //       hiringStatus: selectedFilters?.hiring_status.toString(),
  //     })
  //   )
  // }

  useEffect(() => {
    dispatch(
      asyncGetCandidate({
        page: pagination.page || 1,
        pageSize: pagination.pageSize || 10,
      })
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
      <div className="table-container">
        <h4 className="header-global">{header()}</h4>
        <Table
          title={SearchBar}
          dataSource={data}
          loading={loading}
          bordered
          className="cand-table table-padding"
          scroll={{ x: 1800 }}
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
          rowKey={(record) => record?.candidateGuid}
          rowSelection={{ ...rowSelection, preserveSelectedRowKeys: true }}
        >
          <Column
            title="Name"
            key="name"
            fixed={'left'}
            sorter={true}
            onHeaderCell={() => ({
              onClick: () => handleSort('first_name'),
            })}
            // showSorterTooltip={{ title: 'Click to sort' }}
            render={(record) => `${record?.first_name} ${record?.last_name}`}
          />
          <Column
            title="Email"
            dataIndex="email"
            key="email"
            sorter={true}
            onHeaderCell={() => ({
              onClick: () => handleSort('email'),
            })}
            // showSorterTooltip={{ title: 'Click to sort' }}
          />
          <Column
            title="Phone no"
            dataIndex="mobile_number"
            key="mobile_number"
          />
          <Column
            title="Technology"
            key="technologies"
            {...getColumnFilterProps('technologies')}
            render={(record) =>
              record?.technologies?.map(
                (tech: { id: number; name: string }) => `${tech?.name} , `
              )
            }
          />
          <Column
            title="Experience"
            key="experience"
            {...getColumnFilterProps('experience')}
            render={(record) => record?.experiences?.name}
          />
          <Column
            title="Status"
            key="hiring_status"
            {...getColumnFilterProps('hiring_status')}
            render={(record) => record?.hiringstatus?.name}
          />
          <Column
            title="Invited on"
            dataIndex="invited_on"
            key="invited_on"
            render={(date) => new Date(date).toLocaleDateString('en-GB')}
            sorter={true}
            onHeaderCell={() => ({
              onClick: () => handleSort('invited_on'),
            })}
            // showSorterTooltip={{ title: 'Click to sort' }}
          />
          <Column
            title="Applied on"
            dataIndex="applied_on"
            key="applied_on"
            render={(date) => new Date(date).toLocaleDateString('en-GB')}
            sorter={true}
            onHeaderCell={() => ({
              onClick: () => handleSort('applied_on'),
            })}
            // showSorterTooltip={{ title: 'Click to sort' }}
          />
          <Column
            title="Start Time"
            key="test_startTime"
            sorter={true}
            onHeaderCell={() => ({
              onClick: () => handleSort('test_startTime'),
            })}
            // showSorterTooltip={{ title: 'Click to sort' }}
            render={(record) =>
              record?.test_startTime
                ? moment(record?.test_startTime).format('DD/MM/YYYY - HH:mm:ss')
                : ''
            }
          />
          <Column
            title="End Time"
            key="test_endTime"
            sorter={true}
            onHeaderCell={() => ({
              onClick: () => handleSort('test_endTime'),
            })}
            // showSorterTooltip={{ title: 'Click to sort' }}
            render={(record) =>
              record?.test_endTime
                ? moment(record?.test_endTime).format('DD/MM/YYYY - HH:mm:ss')
                : ''
            }
          />
          <Column
            title="Action"
            key="action"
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
                {rowData?.test_startTime && rowData?.test_endTime ? (
                  <Tooltip title="View Result">
                    <i
                      onClick={() => {
                        router.push({
                          pathname: '/admin/candidateResult',
                          query: {
                            candidateGuid: rowData?.candidateGuid,
                          },
                        })
                      }}
                      className="action"
                    >
                      <BsFillEyeFill size={20} color="#0073cf" />
                    </i>
                  </Tooltip>
                ) : (
                  <Tooltip
                    title="View"
                    overlay={<span>No result available</span>}
                  >
                    <span className="action-disabled action">
                      <BsFillEyeFill size={20} color="#c0c0c0" />
                    </span>
                  </Tooltip>
                )}
                <Tooltip title="Resume">
                  {resumeLoading && rowData?.candidateGuid === clickId ? (
                    // <Spin />
                    <Spin
                      className="action"
                      indicator={
                        <LoadingOutlined style={{ fontSize: 18 }} spin />
                      }
                    />
                  ) : (
                    <i
                      className="action"
                      onClick={() => {
                        setClickId(rowData?.candidateGuid)
                        getCandidateResume(rowData?.candidateGuid)
                      }}
                    >
                      <BsFiletypePdf size={18} />
                    </i>
                  )}
                </Tooltip>
                <Tooltip title="Delete">
                  <i
                    className="action"
                    onClick={() => {
                      setConfirmation(true)
                      setDeleteId(rowData?.candidateGuid)
                    }}
                  >
                    <AiFillDelete size={20} color="red" />
                  </i>
                </Tooltip>
              </div>
            )}
          />
        </Table>
      </div>
      {openModal && (
        <CandidateModal
          openModal={openModal}
          setOpenModal={setOpenModal}
          modalData={modalData}
          messageApi={messageApi}
        />
      )}
      {linkModal && (
        <GenerateLinkModal
          linkModal={linkModal}
          setLinkModal={setLinkModal}
          messageApi={messageApi}
          link={link}
        />
      )}
      {confirmation && (
        <ConfirmationModal
          title={'Delete Candidate'}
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
  if (!session || !session?.access_token) {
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

export default CandidateListing
