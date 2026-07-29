import React, { useRef } from 'react'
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
import { merge } from 'lodash'
import { BiUpload } from 'react-icons/bi'

import Modals from 'src/Components/modal'
import { AssessmentFormModalType, AssessmentFormType } from 'src/types/module'
import { assessmentFormSchema } from 'src/validators/admin'
import { ltrim } from 'src/util/helper'

const AssessmentModal = ({
  openModal,
  setOpenModal,
  modalData,
}: {
  openModal: boolean
  setOpenModal: Function
  modalData: AssessmentFormModalType
}) => {
  const formRef = useRef<FormikProps<AssessmentFormType>>(null)

  const footerElem = [
    <Button key="back" onClick={() => setOpenModal(false)}>
      Cancel
    </Button>,
    <Button
      type="primary"
      key="submit"
      onClick={() => {
        if (formRef.current) {
          formRef.current.handleSubmit()
        }
      }}
    >
      {modalData.mode === 'add' ? 'Submit' : 'Update'}
    </Button>,
  ]

  const option: {
    value: string
    label: string
  }[] = [
    {
      value: 'jack',
      label: 'Jack',
    },
    {
      value: 'lucy',
      label: 'Lucy',
    },
    {
      value: 'tom',
      label: 'Tom',
    },
  ]

  const initialValue: AssessmentFormType = {
    first_name: '',
    last_name: '',
    email: '',
    mobile_number: '',
    technologies: undefined,
    experience: undefined,
    hiring_status: undefined,
    document: '',
    invited_on: null,
    applied_on: null,
  }

  return (
    <Modals
      title="Add Assessment"
      open={openModal}
      setOpen={setOpenModal}
      footer={modalData.mode !== 'view' && footerElem}
      width={600}
    >
      <Formik
        innerRef={formRef}
        initialValues={
          modalData?.mode
            ? merge(initialValue, { ...modalData.data })
            : initialValue
        }
        validationSchema={assessmentFormSchema}
        onSubmit={(values) => {
          // eslint-disable-next-line no-console
          // console.log(values)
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
                <label htmlFor="firstName" className="form-label">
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
                  disabled={modalData.mode === 'view' && true}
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
                <label htmlFor="lastName" className="form-label">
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
                  disabled={modalData.mode === 'view' && true}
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
                <label htmlFor="email1" className="form-label">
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
                  disabled={modalData.mode === 'view' && true}
                  status={`${(errors.email && touched.email && 'error') || ''}`}
                />
                {errors.email && touched.email && (
                  <small id="email1-help" className="error-message">
                    {errors.email}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="mobileNumber" className="form-label">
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
                  disabled={modalData.mode === 'view' && true}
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
                <label htmlFor="technology1" className="form-label">
                  Technology
                </label>
                <Select
                  showSearch
                  placeholder="Select technology"
                  optionFilterProp="children"
                  allowClear
                  className="form-dropdown"
                  id="technology1"
                  // name={'technologies'}
                  value={values?.technologies}
                  onChange={(value) => setFieldValue('technologies', value)}
                  // onChange={handleChange}
                  disabled={modalData.mode === 'view' && true}
                  status={`${
                    (errors.technologies && touched.technologies && 'error') ||
                    ''
                  }`}
                  options={option}
                />
                {errors.technologies && touched.technologies && (
                  <small id="technology1-help" className="error-message">
                    {errors.technologies}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="experience1" className="form-label">
                  Experience
                </label>
                <Select
                  showSearch
                  placeholder="Select an experience"
                  optionFilterProp="children"
                  allowClear
                  className="form-dropdown"
                  id="experience1"
                  // name="experience"
                  value={values?.experience}
                  // onChange={handleChange}
                  disabled={modalData.mode === 'view' && true}
                  onChange={(value) => setFieldValue('experience', value)}
                  status={`${
                    (errors.experience && touched.experience && 'error') || ''
                  }`}
                  options={option}
                />
                {errors.experience && touched.experience && (
                  <small id="experience1-help" className="error-message">
                    {errors.experience}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="hiringStatus" className="form-label">
                  Status
                </label>
                <Select
                  showSearch
                  placeholder="Select a hiring status"
                  optionFilterProp="children"
                  allowClear
                  className="form-dropdown"
                  id="hiringStatus"
                  // name="hiring_status"
                  value={values?.hiring_status}
                  // onChange={handleChange}
                  onChange={(value) => setFieldValue('hiring_status', value)}
                  disabled={modalData.mode === 'view' && true}
                  status={`${
                    (errors.hiring_status &&
                      touched.hiring_status &&
                      'error') ||
                    ''
                  }`}
                  options={option}
                />
                {errors.hiring_status && touched.hiring_status && (
                  <small id="hiringStatus-help" className="error-message">
                    {errors.hiring_status}
                  </small>
                )}
              </div>
              <div>
                <label htmlFor="invitedOn" className="form-label">
                  Invited on
                </label>
                <DatePicker
                  id="invitedOn"
                  name="invited_on"
                  // value={values?.invited_on}
                  onChange={(value) => setFieldValue('invited_on', value)}
                  className="form-date"
                  format={'DD/MM/YYYY'}
                  disabled={modalData.mode === 'view' && true}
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
                <label htmlFor="appliedOn" className="form-label">
                  Applied on
                </label>
                <DatePicker
                  id="appliedOn"
                  name="applied_on"
                  // value={values?.applied_on}
                  onChange={(value) => setFieldValue('applied_on', value)}
                  className="form-date"
                  format={'DD/MM/YYYY'}
                  disabled={modalData.mode === 'view' && true}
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
                <Upload>
                  <Button icon={<BiUpload size={16} />} className="form-upload">
                    Click to Upload
                  </Button>
                </Upload>
              </div>
            </form>
          </div>
        )}
      </Formik>
    </Modals>
  )
}

export default AssessmentModal
