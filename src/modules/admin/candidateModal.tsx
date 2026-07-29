/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from 'react'
import { Formik, FormikProps } from 'formik'
import {
  Button,
  Input,
  Divider,
  InputNumber,
  Select,
  Upload,
  DatePicker,
} from 'antd'
import { RcFile } from 'antd/es/upload'
import { BiUpload } from 'react-icons/bi'
import { useDispatch, useSelector } from 'react-redux'
import dayjs from 'dayjs'

import { CandidateFormType } from 'src/types/module'
import { candidateFormSchema } from 'src/validators/admin'
import { ltrim } from 'src/util/helper'
import Modals from 'src/Components/modal'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncGetExperience,
  asyncGetHiringStatus,
  asyncGetTechnology,
} from 'src/redux/slices/masterRecordSlice'
import {
  asyncAddCandidate,
  asyncGetCandidate,
  asyncUpdateCandidate,
} from 'src/redux/slices/adminSlice'

const CandidateModal = ({
  openModal,
  setOpenModal,
  modalData,
  messageApi,
}: {
  openModal: boolean
  setOpenModal: Function
  modalData: any
  messageApi: any
}) => {
  const [selectedFile, setSelectedFile] = useState<RcFile | null>(null)
  const dispatch = useDispatch<AppThunkDispatch>()
  const {
    loading,
    pagination,
    experienceData,
    technologyData,
    hiringStatusData,
    updateLoading,
  } = useSelector((state: RootState) => ({
    loading: state.admin.addCandidate.loading,
    pagination: state.admin.getCandidate.pagination,
    experienceData: state.masterRecord.getExperience,
    technologyData: state.masterRecord.getTechnology,
    hiringStatusData: state.masterRecord.getHiringStatus,
    updateLoading: state.admin.updateCandidate.loading,
  }))

  useEffect(() => {
    dispatch(asyncGetExperience({}))
    dispatch(asyncGetTechnology({}))
    dispatch(asyncGetHiringStatus({}))
  }, [dispatch])

  const experienceOptions =
    experienceData && experienceData.data
      ? experienceData.data.map(
          (experienceItem: { name: string; id: number }) => ({
            label: experienceItem.name,
            value: experienceItem.id,
          })
        )
      : []

  const technologyOptions =
    technologyData && technologyData.data
      ? technologyData.data.map(
          (technologyItem: {
            name: string
            id: { toString: () => number }
          }) => ({
            label: technologyItem.name,
            value: technologyItem.id.toString(),
          })
        )
      : []

  const hiringStatusOptions =
    hiringStatusData && hiringStatusData.data
      ? hiringStatusData.data.map(
          (hitingStatusItem: {
            name: string
            id: { toString: () => number }
          }) => ({
            label: hitingStatusItem.name,
            value: hitingStatusItem.id.toString(),
          })
        )
      : []

  const onChange = ({ file }: any) => {
    if (file.status === 'done') {
      setSelectedFile(file.originFileObj)
      messageApi?.open({
        type: 'success',
        content: 'File uploaded successfully',
      })
    } else if (file.status === 'removed') {
      setSelectedFile(null)
      messageApi?.open({
        type: 'error',
        content: 'Something went wrong',
      })
    }
  }

  const renderTechnologyError = (error: any, touched: any) => {
    if (Array.isArray(error) && error.length > 0) {
      return error.map((err, index) => (
        <small key={index} className="error-message">
          {err}
        </small>
      ))
    } else if (typeof error === 'string') {
      return touched && <small className="error-message">{error}</small>
    } else if (
      error &&
      'message' in error &&
      typeof error.message === 'string'
    ) {
      return touched && <small className="error-message">{error.message}</small>
    }

    return null
  }

  const formRef = useRef<FormikProps<CandidateFormType>>(null)

  const footerElem = [
    <Button key="back" onClick={() => setOpenModal(false)}>
      Cancel
    </Button>,
    <Button
      type="primary"
      key="submit"
      loading={modalData.mode === 'add' ? loading : updateLoading}
      onClick={() => {
        if (formRef.current) {
          formRef.current.handleSubmit()
        }
      }}
    >
      {modalData.mode === 'add' ? 'Submit' : 'Update'}
    </Button>,
  ]

  const initialValuesEdit: any = {
    first_name: modalData.data?.first_name || '',
    last_name: modalData.data?.last_name || '',
    email: modalData.data?.email || '',
    mobile_number: modalData.data?.mobile_number || '',
    technologies: modalData.data?.technologies
      ? modalData.data.technologies.map((tech: any) => tech.id.toString())
      : [],
    experience: modalData.data?.experiences?.id || '',
    hiring_status: modalData.data?.hiringstatus?.id?.toString() || '',
    // document: modalData.data?.document || null,
    invited_on: modalData.data?.invited_on
      ? dayjs(modalData.data.invited_on)
      : null,
    applied_on: modalData.data?.applied_on
      ? dayjs(modalData.data.applied_on)
      : null,
  }

  const initialValuesAdd: any = {
    first_name: '',
    last_name: '',
    email: '',
    mobile_number: '',
    technologies: [],
    experience: '',
    hiring_status: '',
    document: '',
    invited_on: null,
    applied_on: null,
  }

  return (
    <Modals
      title={`${modalData.mode === 'edit' ? 'Edit' : 'Add'} Candidate`}
      open={openModal}
      setOpen={setOpenModal}
      footer={footerElem}
      width={600}
    >
      <Formik
        innerRef={formRef}
        initialValues={
          modalData?.mode === 'edit' ? initialValuesEdit : initialValuesAdd
        }
        validationSchema={candidateFormSchema}
        onSubmit={(values: CandidateFormType) => {
          const candidateGuid = modalData.data?.candidateGuid
          const formData: any = new FormData()
          for (const key in values) {
            const value: any = values
            if (
              key === 'first_name' ||
              key === 'last_name' ||
              key === 'email' ||
              key === 'mobile_number' ||
              key === 'experience' ||
              key === 'hiring_status'
            )
              formData.append(key, value[key])
          }

          // console.log(formData, 'formData')
          formData.append('document', selectedFile || '')
          formData.append(
            'technologies',
            values?.technologies ? values?.technologies.join(',') : ''
          )
          formData.append(
            'invited_on',
            values?.invited_on
              ? dayjs(values.invited_on).format('YYYY-MM-DD')
              : null
          )
          formData.append(
            'applied_on',
            values?.applied_on
              ? dayjs(values.applied_on).format('YYYY-MM-DD')
              : null
          )
          formData.append('candidateGuid', candidateGuid)

          // const newValue: any = {
          //   ...values,
          //   technologies: values?.technologies
          //     ? values?.technologies.join(',')
          //     : '',
          //   document: formData || '',
          //   invited_on: values?.invited_on
          //     ? dayjs(values.invited_on).format('YYYY-MM-DD')
          //     : null,
          //   applied_on: values?.applied_on
          //     ? dayjs(values.applied_on).format('YYYY-MM-DD')
          //     : null,
          // }

          if (formData) {
            let response = null
            if (modalData.mode === 'add') {
              response = dispatch(asyncAddCandidate(formData))
            } else {
              const candidateGuid = modalData.data?.candidateGuid
              if (!candidateGuid) {
                // eslint-disable-next-line no-console
                console.error('Candidate Guid is missing.')
                return
              }
              response = dispatch(asyncUpdateCandidate(formData))
            }
            response?.then((res: any) => {
              if (res.payload?.data?.status === 200) {
                messageApi?.open({
                  type: 'success',
                  content: res.payload?.data?.message,
                })
                dispatch(
                  asyncGetCandidate({
                    page: pagination.page,
                    pageSize: pagination.pageSize,
                  })
                )
                setOpenModal(false)
              } else {
                messageApi?.open({
                  type: 'error',
                  content: res.payload?.message || 'Something went wrong',
                })
              }
            })
          }
        }}
      >
        {({
          values,
          touched,
          errors,
          handleChange,
          handleSubmit,
          setFieldValue,
        }) => (
          <div
            className="custom-scrollbar"
            style={{ maxHeight: '50vh', overflowY: 'auto' }}
          >
            <Divider />
            <form onSubmit={handleSubmit} className="candidate-form">
              <div>
                <label htmlFor="firstName" className="form-label required">
                  First name
                </label>
                <Input
                  type="text"
                  id="firstName"
                  name="first_name"
                  value={values?.first_name ? ltrim(values.first_name) : ''}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter first name"
                  status={`${
                    (errors.first_name && touched.first_name && 'error') || ''
                  }`}
                />
                {errors.first_name && touched.first_name && (
                  <small id="firstName-help" className="error-message">
                    {errors.first_name}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="lastName" className="form-label required">
                  Last name
                </label>
                <Input
                  type="text"
                  id="lastName"
                  name="last_name"
                  value={values?.last_name ? ltrim(values.last_name) : ''}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter last name"
                  status={`${
                    (errors.last_name && touched.last_name && 'error') || ''
                  }`}
                />
                {errors.last_name && touched.last_name && (
                  <small id="lastName-help" className="error-message">
                    {errors.last_name}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="email1" className="form-label required">
                  Email
                </label>
                <Input
                  type="text"
                  id="email1"
                  name="email"
                  value={values?.email ? ltrim(values.email) : ''}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter email"
                  status={`${(errors.email && touched.email && 'error') || ''}`}
                />
                {errors.email && touched.email && (
                  <small id="email1-help" className="error-message">
                    {errors.email}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="mobileNumber" className="form-label required">
                  Phone number
                </label>
                <InputNumber
                  id="mobileNumber"
                  name="mobile_number"
                  value={
                    values?.mobile_number
                      ? ltrim(values.mobile_number.toString())
                      : ''
                  }
                  onChange={(value) => setFieldValue('mobile_number', value)}
                  className="form-inputNumber"
                  placeholder="Enter phone number"
                  status={`${
                    (errors.mobile_number &&
                      touched.mobile_number &&
                      'error') ||
                    ''
                  }`}
                />
                {errors.mobile_number && touched.mobile_number && (
                  <small id="mobileNumber-help" className="error-message">
                    {errors.mobile_number}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="technology1" className="form-label required">
                  Technology
                </label>
                <Select
                  showSearch
                  placeholder="Select technology"
                  optionFilterProp="children"
                  allowClear
                  className="form-dropdown"
                  id="technology1"
                  mode="multiple"
                  value={values?.technologies}
                  onChange={(value) => setFieldValue('technologies', value)}
                  filterOption={(input, option: any) =>
                    option?.label?.toLowerCase()?.includes(input?.toLowerCase())
                  }
                  status={`${
                    (errors.technologies && touched.technologies && 'error') ||
                    ''
                  }`}
                  options={technologyOptions}
                  optionLabelProp="label"
                />
                {renderTechnologyError(
                  errors.technologies,
                  touched.technologies
                )}

                {/* {errors.technologies && touched.technologies && (
                  <small id="technology1-help" className="error-message">
                    {errors.technologies}
                  </small>
                )} */}
              </div>
              <div>
                <label htmlFor="experience1" className="form-label required">
                  Experience
                </label>
                <Select
                  showSearch
                  placeholder="Select an experience"
                  optionFilterProp="children"
                  allowClear
                  className="form-dropdown"
                  id="experience1"
                  value={values?.experience}
                  onChange={(value) => setFieldValue('experience', value)}
                  filterOption={(input, option: any) =>
                    option?.label?.toLowerCase()?.includes(input?.toLowerCase())
                  }
                  status={`${
                    (errors.experience && touched.experience && 'error') || ''
                  }`}
                  options={experienceOptions}
                />
                {errors.experience && touched.experience && (
                  <small id="experience1-help" className="error-message">
                    {errors.experience}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="hiringStatus" className="form-label required">
                  Status
                </label>
                <Select
                  showSearch
                  placeholder="Select a hiring status"
                  optionFilterProp="children"
                  allowClear
                  className="form-dropdown"
                  id="hiringStatus"
                  value={values?.hiring_status}
                  onChange={(value) => setFieldValue('hiring_status', value)}
                  filterOption={(input, option: any) =>
                    option?.label?.toLowerCase()?.includes(input?.toLowerCase())
                  }
                  status={`${
                    (errors.hiring_status &&
                      touched.hiring_status &&
                      'error') ||
                    ''
                  }`}
                  options={hiringStatusOptions}
                />
                {errors.hiring_status && touched.hiring_status && (
                  <small id="hiringStatus-help" className="error-message">
                    {errors.hiring_status}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="invitedOn" className="form-label required">
                  Invited on
                </label>
                <DatePicker
                  value={values.invited_on ? dayjs(values.invited_on) : null}
                  className="form-date"
                  onChange={(value) => setFieldValue('invited_on', value)}
                  status={`${
                    (errors.invited_on && touched.invited_on && 'error') || ''
                  }`}
                />
                {errors.invited_on && touched.invited_on && (
                  <small id="invitedOn-help" className="error-message">
                    {errors.invited_on}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="appliedOn" className="form-label required">
                  Applied on
                </label>
                <DatePicker
                  value={values.applied_on ? dayjs(values.applied_on) : null}
                  className="form-date"
                  onChange={(value) => setFieldValue('applied_on', value)}
                  status={`${
                    (errors.applied_on && touched.applied_on && 'error') || ''
                  }`}
                />
                {errors.applied_on && touched.applied_on && (
                  <small id="appliedOn-help" className="error-message">
                    {errors.applied_on}
                  </small>
                )}
              </div>
              <div>
                <label className="form-label">Document</label>
                <Upload maxCount={1} onChange={onChange} accept=".pdf">
                  <Button icon={<BiUpload size={16} />} className="form-upload">
                    Click to Upload
                  </Button>
                </Upload>
                {selectedFile && (
                  <div style={{ marginTop: '16px' }}>
                    <strong>Selected File:</strong> {selectedFile?.name}
                  </div>
                )}
              </div>
            </form>
          </div>
        )}
      </Formik>
    </Modals>
  )
}

export default CandidateModal
