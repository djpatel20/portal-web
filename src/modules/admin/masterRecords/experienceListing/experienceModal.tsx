import React, { useRef } from 'react'
import { Formik, FormikProps } from 'formik'
import { merge } from 'lodash'
import { Button, Divider, Input, Form } from 'antd'
import { useDispatch, useSelector } from 'react-redux'

import Modals from 'src/Components/modal'
import { ExpFormType, TechnologyFormModalType } from 'src/types/module'
import { experienceFormSchema } from 'src/validators/admin'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncAddExperience,
  asyncEditExperience,
  asyncGetExperience,
} from 'src/redux/slices/masterRecordSlice'
import { ltrim } from 'src/util/helper'

const ExperienceModal = ({
  openModal,
  setOpenModal,
  modalData,
  messageApi,
}: {
  openModal: boolean
  setOpenModal: Function
  modalData: TechnologyFormModalType
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messageApi: any
}) => {
  const dispatch = useDispatch<AppThunkDispatch>()
  const { loading, editLoading, pagination } = useSelector(
    (state: RootState) => ({
      loading: state.masterRecord.addExperience.loading,
      editLoading: state.masterRecord.editExperience.editLoading,
      pagination: state.masterRecord.getExperience.pagination,
    })
  )

  const formRef = useRef<FormikProps<ExpFormType>>(null)

  const footerElem = [
    <Button key="back" onClick={() => setOpenModal(false)}>
      Cancel
    </Button>,
    <Button
      type="primary"
      key="submit"
      loading={modalData.mode === 'add' ? loading : editLoading}
      onClick={() => {
        if (formRef.current) {
          formRef.current.handleSubmit()
        }
      }}
    >
      {modalData.mode === 'add' ? 'Submit' : 'Update'}
    </Button>,
  ]

  const initialValue: ExpFormType = {
    name: '',
    // color_code: '',
  }

  return (
    <Modals
      title={modalData.mode === 'edit' ? 'Edit Experience' : 'Add Experience'}
      open={openModal}
      setOpen={setOpenModal}
      footer={footerElem}
      width={500}
    >
      <Formik
        innerRef={formRef}
        validationSchema={experienceFormSchema}
        initialValues={
          modalData?.mode
            ? merge(initialValue, { ...modalData.data })
            : initialValue
        }
        onSubmit={(values: ExpFormType) => {
          let response = null
          if (modalData.mode === 'add') {
            response = dispatch(asyncAddExperience(values))
          } else {
            response = dispatch(asyncEditExperience(values))
          }
          //  eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-explicit-any
          response?.then((res: any) => {
            if (res.payload?.data?.status === 200) {
              messageApi.open({
                type: 'success',
                content: res.payload?.data?.message,
              })
              dispatch(
                asyncGetExperience({
                  page: pagination.page,
                  pageSize: pagination.pageSize,
                })
              )
              setOpenModal(false)
            } else {
              messageApi.open({
                type: 'error',
                content: res.payload?.message || 'Something went wrong',
              })
            }
          })
        }}
      >
        {({
          handleChange,
          handleSubmit,
          // setFieldValue,
          values,
          errors,
          touched,
        }) => (
          <div
            className="custom-scrollbar"
            style={{ maxHeight: '50vh', overflowY: 'auto' }}
          >
            <Divider style={{ margin: '10px 0' }} />
            <Form className="candidate-form" onFinish={handleSubmit}>
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="experience" className="form-label required">
                  Experience
                </label>
                <Input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Enter Experience"
                  onChange={handleChange}
                  value={values?.name ? ltrim(values?.name) : ''}
                  status={`${(errors.name && touched.name && 'error') || ''}`}
                />
              </Form.Item>
              {errors.name && touched.name && (
                <small id="name-help" className="error-message">
                  {errors.name}
                </small>
              )}
              {/* <Form.Item>
                <label htmlFor="" className="form-label">
                  Color Picker
                </label>
                <ColorPicker
                  value={values.color_code}
                  onChange={(color) => {
                    setFieldValue('color_code', color.toHexString())
                  }}
                  showText
                  disabledAlpha
                  allowClear
                  style={{ padding: '20px' }}
                />
              </Form.Item> */}
            </Form>
          </div>
        )}
      </Formik>
    </Modals>
  )
}

export default ExperienceModal
