import React, { useRef } from 'react'
import { Formik, FormikProps } from 'formik'
import { Button, Input, Divider, Form } from 'antd'
import { merge } from 'lodash'
import { useDispatch, useSelector } from 'react-redux'

import { TechnologyFormType } from 'src/types/module'
import Modals from 'src/Components/modal'
import { AppThunkDispatch, RootState } from 'src/redux/store'
import {
  asyncAddTechnology,
  asyncEditTechnology,
  asyncGetTechnology,
} from 'src/redux/slices/masterRecordSlice'
import { technologyFormSchema } from 'src/validators/admin'
import { ltrim } from 'src/util/helper'

const TechnologyModal = ({
  openModal,
  setOpenModal,
  modalData,
  messageApi,
}: {
  openModal: boolean
  setOpenModal: Function
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  modalData: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messageApi: any
}) => {
  const dispatch = useDispatch<AppThunkDispatch>()
  const { loading, editLoading, pagination } = useSelector(
    (state: RootState) => ({
      loading: state.masterRecord.addTechnology.loading,
      editLoading: state.masterRecord.editTechnology.editLoading,
      pagination: state.masterRecord.getTechnology.pagination,
    })
  )
  const formRef = useRef<FormikProps<TechnologyFormType>>(null)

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

  const initialValue: TechnologyFormType = {
    name: '',
    passingPercentage: '',
  }

  return (
    <Modals
      title={modalData.mode === 'edit' ? 'Edit Technology' : 'Add Technology'}
      open={openModal}
      setOpen={setOpenModal}
      footer={footerElem}
      width={500}
    >
      <Formik
        innerRef={formRef}
        validationSchema={technologyFormSchema}
        initialValues={
          modalData?.mode
            ? merge(initialValue, { ...modalData.data })
            : initialValue
        }
        onSubmit={(values: TechnologyFormType) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const value: any = values
          let response = null
          if (modalData.mode === 'add') {
            response = dispatch(asyncAddTechnology(value))
          } else {
            response = dispatch(asyncEditTechnology(value))
          }
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          response?.then((res: any) => {
            if (res.payload?.data?.status === 200) {
              messageApi.open({
                type: 'success',
                content: res.payload?.data?.message,
              })
              dispatch(
                asyncGetTechnology({
                  page: pagination.page || 1,
                  pageSize: pagination.pageSize || 5,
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
        {({ handleChange, handleSubmit, values, errors, touched }) => (
          <div
            className="custom-scrollbar"
            style={{ maxHeight: '50vh', overflowY: 'auto' }}
          >
            <Divider style={{ margin: '10px 0' }} />
            <Form className="candidate-form" onFinish={handleSubmit}>
              <Form.Item style={{ margin: '0' }}>
                <label htmlFor="technology" className="form-label required">
                  Technology
                </label>
                <Input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Enter Technology"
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
              <Form.Item style={{ margin: '0' }}>
                <label
                  htmlFor="passingPercentage1"
                  className="form-label required"
                >
                  Passing Percentage
                </label>
                <Input
                  type="number"
                  name="passingPercentage"
                  className="form-input"
                  placeholder="Enter passing percentage"
                  onChange={handleChange}
                  value={values.passingPercentage}
                  suffix="%"
                  status={`${
                    (errors.passingPercentage &&
                      touched.passingPercentage &&
                      'error') ||
                    ''
                  }`}
                />
              </Form.Item>
              {errors.passingPercentage && touched.passingPercentage && (
                <small id="name-help" className="error-message">
                  {errors.passingPercentage}
                </small>
              )}
            </Form>
          </div>
        )}
      </Formik>
    </Modals>
  )
}

export default TechnologyModal
