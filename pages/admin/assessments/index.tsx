/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react'
import { Table, Button, Tooltip, Checkbox, message, Upload } from 'antd'
import { AiFillDelete } from 'react-icons/ai'
import { BsFillEyeFill, BsFillInfoCircleFill } from 'react-icons/bs'
import { useDispatch, useSelector } from 'react-redux'
import { MdOutlineDriveFolderUpload, MdFilterAlt } from 'react-icons/md'
import { FilterDropdownProps } from 'antd/es/table/interface'

import { useRouter } from 'next/router'
import { getSession, signOut } from 'next-auth/react'
import { Session } from 'next-auth'
import { GetServerSidePropsContext } from 'next'

import DownloadGoogleSheetButton from 'src/Components/DownloadGoogleSheetButton'
import { routes, userType } from 'src/util/helper'
import {
  asyncGetAssessmentError,
  asyncDeleteAssessment,
  asyncImportAssessment,
  asyncViewAssessment,
  asyncGetAssessmentErrorGlobal,
} from 'src/redux/slices/adminSlice'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncGetExperience,
  asyncGetTechnology,
} from 'src/redux/slices/masterRecordSlice'
import ConfirmationModal from 'src/Components/confirmationModal'
import AssessmentErrorModal from 'src/modules/admin/assessmentErrorModal'
import AssessmentErrorModalGlobal from 'src/modules/admin/assessmentErrorModalGlobal'

const { Column } = Table

const Assessments = () => {
  const router = useRouter()
  const dispatch = useDispatch<AppThunkDispatch>()
  const {
    loading,
    data,
    pagination,
    experienceData,
    technologyData,
    assessmentError,
    assessmentErrorGlobal,
    importLoading,
    deleteLoading,
  } = useSelector((state: RootState) => ({
    loading: state.admin.viewAssessment.loading,
    data: state.admin.viewAssessment.data,
    pagination: state.admin.viewAssessment.pagination,
    experienceData: state.masterRecord.getExperience,
    technologyData: state.masterRecord.getTechnology,
    assessmentError: state.admin.getAssessmentError.data,
    assessmentErrorGlobal: state.admin.getAssessmentErrorGlobal.data,
    importLoading: state.admin.importAssessment.loading,
    deleteLoading: state.admin.deleteAssessment.loading,
  }))

  const [sortOrder, setSortOrder] = useState('')
  const [assessmentErrorRow, setAssessmentErrorRow] = useState(false)
  const [assessmentErrorGlobalHeader, setAssessmentErrorGlobalHeader] =
    useState(false)
  const [confirmation, setConfirmation] = useState(false)
  const [deleteId, setDeleteId] = useState<{
    technologyId: string
    experienceId: string
  }>({ technologyId: '', experienceId: '' })
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedFilters, setSelectedFilters] = useState<any>({
    technologies: [],
    experience: [],
  })

  const [messageApi, contextHolder] = message.useMessage()

  useEffect(() => {
    dispatch(asyncGetExperience({}))
    dispatch(asyncGetTechnology({}))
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
                  label: technologyItem?.name,
                  value: technologyItem?.id.toString(),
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
                      asyncViewAssessment({
                        page: 1,
                        pageSize: 10,
                        technology: '',
                        experience: selectedFilters?.experience.toString(),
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
                      asyncViewAssessment({
                        page: 1,
                        pageSize: 10,
                        technology: selectedFilters?.technologies.toString(),
                        experience: selectedFilters?.experience.toString(),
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
                  label: experienceItem?.name,
                  value: experienceItem?.id,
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
                      asyncViewAssessment({
                        page: 1,
                        pageSize: 10,
                        technology: selectedFilters?.technologies.toString(),
                        experience: '',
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
                      asyncViewAssessment({
                        page: 1,
                        pageSize: 10,
                        technology: selectedFilters?.technologies.toString(),
                        experience: selectedFilters?.experience.toString(),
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
    filterIcon: (filtered: boolean) => (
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

  const handleFileUpload = (document: any) => {
    const formData = new FormData()

    formData.append('document', document)
    dispatch(asyncImportAssessment(formData))
      .then((res: any) => {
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
      .catch((error) => {
        messageApi.open({
          type: 'error',
          content: `${error} Failed to upload file`,
        })
      })
  }

  const uploadProps = {
    beforeUpload: (document: any) => {
      const fileType = document.type
      const isXLSX =
        fileType ===
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      if (!isXLSX) {
        messageApi.open({
          type: 'error',
          content: 'You can only upload XLSX file types!',
          duration: 5,
        })
        return false
      }
      handleFileUpload(document)
      return false
    },
  }

  const [logsCount, setLogsCount] = useState(0)

  useEffect(() => {
    dispatch(
      asyncViewAssessment({
        page: pagination.page || 1,
        pageSize: pagination.pageSize || 10,
      })
    )
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .then(async (res: any) => {
        if (res.payload?.data?.status === 200) {
          setLogsCount(res.payload?.data?.logsCount || 0)
        }
      })
  }, [])

  const header = () => {
    return (
      <div className="cand-header">
        <div className="cand-title">
          <h1>My assessments</h1>
        </div>
        <div className="cand-buttons" style={{ display: 'flex' }}>
          {logsCount > 0 && (
            <div>
              <Tooltip title="error">
                <i
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginTop: '6px',
                  }}
                  className="action"
                  onClick={() => {
                    dispatch(asyncGetAssessmentErrorGlobal())
                    setAssessmentErrorGlobalHeader(true)
                  }}
                >
                  <BsFillInfoCircleFill size={20} color="red" />
                </i>
              </Tooltip>
            </div>
          )}
          <div>
            <Upload {...uploadProps} maxCount={1}>
              <Button
                type="primary"
                className="gap-2"
                style={{ display: 'flex', alignItems: 'center' }}
                icon={<MdOutlineDriveFolderUpload size={18} />}
                loading={importLoading}
              >
                Import sheet
              </Button>
            </Upload>
          </div>
          <DownloadGoogleSheetButton />
          <Button
            type="primary"
            onClick={() => {
              router.push(routes.createAssessment)
            }}
            className="gap-2"
          >
            Create new assessment
          </Button>
        </div>
      </div>
    )
  }

  const handleDelete = () => {
    dispatch(asyncDeleteAssessment(deleteId)).then((res: any) => {
      if (res.payload?.data?.status === 200) {
        messageApi.open({
          type: 'success',
          content: res.payload?.data?.message,
        })
        dispatch(
          asyncViewAssessment({
            page: pagination.page || 1,
            pageSize: pagination.pageSize || 10,
          })
        )
        setConfirmation(false)
      } else {
        messageApi.open({
          type: 'error',
          content: res.payload?.message || 'Something went wrong',
        })
        setConfirmation(false)
      }
    })
  }

  const fetchData = (page: number, pageSize: number, sortOrder?: string) => {
    dispatch(
      asyncViewAssessment({
        page,
        pageSize,
        order: sortOrder,
        technology: selectedFilters?.technologies.toString(),
        experience: selectedFilters?.experience.toString(),
      })
    )
  }

  const handleSort = () => {
    let newSortOrder

    if (sortOrder === 'ASC') {
      newSortOrder = 'DESC'
    } else if (sortOrder === 'DESC') {
      newSortOrder = ''
    } else {
      newSortOrder = 'ASC'
    }

    setSortOrder(newSortOrder)
    fetchData(1, 10, newSortOrder)
  }

  const onPageChange = (page: number, pageSize: number) => {
    fetchData(page, pageSize, sortOrder)
  }

  useEffect(() => {
    dispatch(
      asyncViewAssessment({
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
    <div className="table-container">
      <h4 className="header-global">{header()}</h4>
      {contextHolder}
      <Table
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
          title="Technology"
          key="technologies"
          render={(record) => `${record?.Technology?.name}`}
          {...getColumnFilterProps('technologies')}
        />
        <Column
          title="Experience"
          key="experience"
          {...getColumnFilterProps('experience')}
          render={(record) => record?.experience?.name}
        />
        <Column
          title="Questions Count"
          key="questionCount"
          render={(record) => record?.questionCount}
          sorter={true}
          onHeaderCell={() => ({
            onClick: handleSort,
          })}
        />
        <Column
          title="Action"
          key="action"
          width="20%"
          align="center"
          render={(rowData) => (
            <div
              className="action-icons"
              style={{ justifyContent: 'flex-start' }}
            >
              <Tooltip title="View">
                <i
                  onClick={() => {
                    router.push({
                      pathname: '/admin/viewAssessment',
                      query: {
                        technologyId: rowData?.Technology.id,
                        experienceId: rowData?.experience.id,
                      },
                    })
                  }}
                  className="action"
                >
                  <BsFillEyeFill size={20} color="#0073cf" />
                </i>
              </Tooltip>
              <Tooltip title="Delete">
                <i
                  className="action"
                  onClick={() => {
                    const id = {
                      technologyId: rowData?.Technology.id,
                      experienceId: rowData?.experience.id,
                    }
                    if (id) {
                      setConfirmation(true)
                      setDeleteId(id)
                    }
                  }}
                >
                  <AiFillDelete size={20} color="red" />
                </i>
              </Tooltip>
              <Tooltip title="missing entries">
                {rowData.isError === 1 && (
                  <i
                    onClick={() => {
                      const id = rowData?.Technology.id
                      dispatch(asyncGetAssessmentError(id))
                      setAssessmentErrorRow(true)
                    }}
                    className="action"
                  >
                    <BsFillInfoCircleFill size={20} color="red" />
                  </i>
                )}
              </Tooltip>
            </div>
          )}
        />
      </Table>
      {confirmation && (
        <ConfirmationModal
          title={'Delete Assessment'}
          open={confirmation}
          setOpen={setConfirmation}
          onYes={handleDelete}
          loading={deleteLoading}
        />
      )}
      {assessmentErrorRow && (
        <AssessmentErrorModal
          title={'Assessment Error'}
          open={assessmentError}
          setOpen={setAssessmentErrorRow}
          apiData={assessmentError?.data?.data || []}
        />
      )}
      {assessmentErrorGlobalHeader && (
        <AssessmentErrorModalGlobal
          title={'Assessment Error Global'}
          open={assessmentErrorGlobal}
          setOpen={setAssessmentErrorGlobalHeader}
          apiData={assessmentErrorGlobal?.data?.data || []}
        />
      )}
    </div>
  )
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session: Session | null = await getSession(context)
  if (
    !session ||
    !session?.access_token ||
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

export default Assessments
