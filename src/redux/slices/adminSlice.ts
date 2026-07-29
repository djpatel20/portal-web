/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import {
  AssessmentDataType,
  CandidateFormType,
  CandidateType,
  PaginationType,
  QuestionDataType,
  RecruiterDataType,
  ViewAssessmentType,
} from 'src/types/module'
import api from 'src/util/api'

interface questionType {
  id: number
  name: string
}

export interface adminState {
  addCandidate: {
    loading: boolean
  }
  getCandidate: {
    loading: boolean
    data: CandidateType[]
    pagination: PaginationType
  }
  deleteCandidate: {
    deleteLoading: boolean
  }
  getResume: {
    loading: boolean
    data: string
  }
  generateLink: {
    loading: boolean
    data: string
  }
  addAssessment: {
    loading: boolean
  }
  editAssessment: {
    loading: boolean
  }
  deleteAssessmentQuestion: {
    loading: boolean
  }
  importAssessment: {
    loading: boolean
  }
  getAssessment: {
    loading: boolean
    data: QuestionDataType[]
    pagination: PaginationType
  }
  viewAssessment: {
    loading: boolean
    data: ViewAssessmentType[]
    pagination: PaginationType
  }
  deleteAssessment: {
    loading: boolean
  }
  updateCandidate: {
    loading: boolean
  }
  getAssessmentError: {
    loading: boolean
    data: any
  }
  getQuestionsType: {
    loading: boolean
    data: questionType[]
  }
  getAssessmentErrorGlobal: {
    loading: boolean
    data: any
  }
  getRecruiter: {
    loading: boolean
    data: RecruiterDataType[]
    pagination: PaginationType
  }
  deleteRecruiter: {
    loading: boolean
  }
  editRecruiter: {
    loading: boolean
  }
  addRecruiter: {
    loading: boolean
  }
}

const initialState: adminState = {
  addCandidate: {
    loading: false,
  },
  getCandidate: {
    loading: false,
    data: [],
    pagination: {
      page: 1,
      pageSize: 10,
      totalItems: 0,
    },
  },
  deleteCandidate: {
    deleteLoading: false,
  },
  getResume: {
    loading: false,
    data: '',
  },
  generateLink: {
    loading: false,
    data: '',
  },
  addAssessment: {
    loading: false,
  },
  editAssessment: {
    loading: false,
  },
  deleteAssessmentQuestion: {
    loading: false,
  },
  importAssessment: {
    loading: false,
  },
  getAssessment: {
    loading: false,
    data: [],
    pagination: {
      page: 1,
      pageSize: 10,
      totalItems: 0,
    },
  },
  viewAssessment: {
    loading: false,
    data: [],
    pagination: {
      page: 1,
      pageSize: 10,
      totalItems: 0,
    },
  },
  deleteAssessment: {
    loading: false,
  },
  updateCandidate: {
    loading: false,
  },
  getAssessmentError: {
    loading: false,
    data: [],
  },
  getQuestionsType: {
    loading: false,
    data: [],
  },
  getAssessmentErrorGlobal: {
    loading: false,
    data: [],
  },
  getRecruiter: {
    loading: false,
    data: [],
    pagination: {
      page: 1,
      pageSize: 10,
      totalItems: 0,
    },
  },
  deleteRecruiter: {
    loading: false,
  },
  editRecruiter: {
    loading: false,
  },
  addRecruiter: {
    loading: false,
  },
}

//Candidate API call
const asyncAddCandidate = createAsyncThunk(
  'admin/addCandidate',
  async (payload: CandidateFormType, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/candidates', payload, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetCandidate = createAsyncThunk(
  'admin/getCandidate',
  async (
    payload: {
      page?: number
      pageSize?: number
      // sort?: string
      order?: string
      orderBy?: string
      search?: string
      technology?: string
      experience?: string
      hiringStatus?: string
    },
    { rejectWithValue }
  ) => {
    const {
      page = '',
      pageSize = '',
      // sort = 'first_name',
      order = 'ASC',
      orderBy = '',
      search = '',
      technology = '',
      experience = '',
      hiringStatus = '',
    } = payload
    try {
      const response = await api.get(
        `/api/getcandidates?page=${page}&pageSize=${pageSize}&order=${order}&orderBy=${orderBy}&search=${search}&technology=${technology}&experience=${experience}&hiringStatus=${hiringStatus}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        data: error.response?.data,
      })
    }
  }
)

const asyncDeleteCandidate = createAsyncThunk(
  'admin/deleteCandidate',
  async (payload: number, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/candidatesdelete/${payload}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncUpdateCandidate = createAsyncThunk(
  'admin/updateCandidate',
  async (payload: any, { rejectWithValue }) => {
    try {
      const candidateGuid = payload.get('candidateGuid')
      payload.delete('candidateGuid')
      const response = await api.put(
        `/api/candidatesUpdates/${candidateGuid}`,
        payload,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetResume = createAsyncThunk(
  'admin/getResume',
  async (payload: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/getResume/${payload}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGenerateLink = createAsyncThunk(
  'admin/generateLink',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/candidateGenerateLink', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

//Assessment API call
const asyncAddAssessment = createAsyncThunk(
  'admin/addAssessment',
  async (payload: AssessmentDataType, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/questions/create', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncEditAssessment = createAsyncThunk(
  'admin/editAssessment',
  async (payload: any, { rejectWithValue }) => {
    const { question_id, ...rest } = payload
    try {
      const response = await api.put(
        `/api/questions/update/${question_id}`,
        rest
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncDeleteAssessmentQuestion = createAsyncThunk(
  'admin/deleteAssessmentQuestion',
  async (payload: number, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/questions/${payload}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncImportAssessment = createAsyncThunk(
  'admin/importAssessment',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/assignmentupload', payload, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetAssessment = createAsyncThunk(
  'admin/getAssessment',
  async (
    payload: {
      page: number
      pageSize: number
      technology_id: string
      experience_id: string
    },
    { rejectWithValue }
  ) => {
    const { page, pageSize, technology_id, experience_id } = payload
    try {
      const response = await api.get(
        `/api/questions?page=${page}&pageSize=${pageSize}&technology_id=${technology_id}&experience_id=${experience_id}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncViewAssessment = createAsyncThunk(
  'admin/assessmentView',
  async (
    payload: {
      page?: number
      pageSize?: number
      // sort?: string
      order?: string
      technology?: string
      experience?: string
      search?: string
    },
    { rejectWithValue }
  ) => {
    const {
      page = '',
      pageSize = '',
      // sort = 'first_name',
      order = '',
      search = '',
      technology = '',
      experience = '',
    } = payload
    try {
      const response = await api.get(
        `/api/assessmentView?page=${page}&pageSize=${pageSize}&search=${search}&technology=${technology}&experience=${experience}&order=${order}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        data: error.response?.data,
      })
    }
  }
)

const asyncGetAssessmentError = createAsyncThunk(
  'candidate/getAssessmentError',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/assessment/technology/${id}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncDeleteAssessment = createAsyncThunk(
  'admin/deleteAssessment',
  async (
    payload: { technologyId: string; experienceId: string },
    { rejectWithValue }
  ) => {
    const { technologyId, experienceId } = payload
    try {
      const response = await api.delete(
        `api/deleteAssessment?technologyId=${technologyId}&experienceId=${experienceId}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetQuestionsType = createAsyncThunk(
  'admin/getQuestionsType',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('api/getQuestionsType')
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetAssessmentErrorGlobal = createAsyncThunk(
  'candidate/getAssessmentErrorGlobal',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/assessment/error')
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetRecruiter = createAsyncThunk(
  'admin/getRecruiter',
  async (
    payload: {
      page: number
      pageSize: number
      search?: string
    },
    { rejectWithValue }
  ) => {
    const { page = '', pageSize = '', search = '' } = payload
    try {
      const response = await api.get(
        `/api/recruiter?page=${page}&pageSize=${pageSize}&search=${search}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        data: error.response?.data,
      })
    }
  }
)

const asyncDeleteRecruiter = createAsyncThunk(
  'admin/deleteRecruiter',
  async (payload: number, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/recruiter/${payload}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncEditRecruiter = createAsyncThunk(
  'admin/editRecruiter',
  async (payload: any, { rejectWithValue }) => {
    const { userGuid, ...restPayload } = payload
    try {
      const response = await api.put(`/api/recruiter/${userGuid}`, restPayload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncAddRecruiter = createAsyncThunk(
  'admin/addRecruiter',
  async (payload: RecruiterDataType, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/recruiter', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

export const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // add candidate
    builder.addCase(asyncAddCandidate.pending, (state: adminState) => {
      state.addCandidate = {
        loading: true,
      }
    })
    builder.addCase(asyncAddCandidate.fulfilled, (state: adminState) => {
      state.addCandidate = {
        loading: false,
      }
    })
    builder.addCase(asyncAddCandidate.rejected, (state: adminState) => {
      state.addCandidate = {
        loading: false,
      }
    })
    //get candidate
    builder.addCase(asyncGetCandidate.pending, (state) => {
      state.getCandidate = {
        loading: true,
        data: state.getCandidate?.data || [],
        pagination: state.getCandidate?.pagination,
      }
    })
    builder.addCase(asyncGetCandidate.fulfilled, (state, actions) => {
      state.getCandidate = {
        loading: false,
        data: actions.payload?.data?.data || [],
        pagination:
          actions.payload.data?.pagination || state.getCandidate?.pagination,
      }
    })
    builder.addCase(asyncGetCandidate.rejected, (state) => {
      state.getCandidate = {
        loading: false,
        data: [],
        pagination: {
          page: 1,
          pageSize: 10,
          totalItems: 0,
        },
      }
    })
    // delete candidate
    builder.addCase(asyncDeleteCandidate.pending, (state) => {
      state.deleteCandidate = {
        deleteLoading: true,
      }
    })
    builder.addCase(asyncDeleteCandidate.fulfilled, (state) => {
      state.deleteCandidate = {
        deleteLoading: false,
      }
    })
    builder.addCase(asyncDeleteCandidate.rejected, (state) => {
      state.deleteCandidate = {
        deleteLoading: false,
      }
    })
    //update candidate
    builder.addCase(asyncUpdateCandidate.pending, (state) => {
      state.updateCandidate = {
        loading: true,
      }
    })
    builder.addCase(asyncUpdateCandidate.fulfilled, (state) => {
      state.updateCandidate = {
        loading: false,
      }
    })
    builder.addCase(asyncUpdateCandidate.rejected, (state) => {
      state.updateCandidate = {
        loading: false,
      }
    })
    // generate link
    builder.addCase(asyncGenerateLink.pending, (state) => {
      state.generateLink = {
        loading: true,
        data: '',
      }
    })
    builder.addCase(asyncGenerateLink.fulfilled, (state, actions) => {
      state.generateLink = {
        loading: false,
        data: actions.payload?.data?.data || '',
      }
    })
    builder.addCase(asyncGenerateLink.rejected, (state) => {
      state.generateLink = {
        loading: false,
        data: '',
      }
    })
    // add assessment
    builder.addCase(asyncAddAssessment.pending, (state) => {
      state.addAssessment = {
        loading: true,
      }
    })
    builder.addCase(asyncAddAssessment.fulfilled, (state) => {
      state.addAssessment = {
        loading: false,
      }
    })
    builder.addCase(asyncAddAssessment.rejected, (state) => {
      state.addAssessment = {
        loading: false,
      }
    })
    // edit assessment
    builder.addCase(asyncEditAssessment.pending, (state) => {
      state.editAssessment = {
        loading: true,
      }
    })
    builder.addCase(asyncEditAssessment.fulfilled, (state) => {
      state.editAssessment = {
        loading: false,
      }
    })
    builder.addCase(asyncEditAssessment.rejected, (state) => {
      state.editAssessment = {
        loading: false,
      }
    })
    // delete assessment question
    builder.addCase(asyncDeleteAssessmentQuestion.pending, (state) => {
      state.deleteAssessmentQuestion = {
        loading: true,
      }
    })
    builder.addCase(asyncDeleteAssessmentQuestion.fulfilled, (state) => {
      state.deleteAssessmentQuestion = {
        loading: false,
      }
    })
    builder.addCase(asyncDeleteAssessmentQuestion.rejected, (state) => {
      state.deleteAssessmentQuestion = {
        loading: false,
      }
    })
    // import assessment
    builder.addCase(asyncImportAssessment.pending, (state) => {
      state.importAssessment = {
        loading: true,
      }
    })
    builder.addCase(asyncImportAssessment.fulfilled, (state) => {
      state.importAssessment = {
        loading: false,
      }
    })
    builder.addCase(asyncImportAssessment.rejected, (state) => {
      state.importAssessment = {
        loading: false,
      }
    })
    // get assessment
    builder.addCase(asyncGetAssessment.pending, (state) => {
      state.getAssessment = {
        loading: true,
        data: state.getAssessment?.data || [],
        pagination: state.getAssessment?.pagination,
      }
    })
    builder.addCase(asyncGetAssessment.fulfilled, (state, actions) => {
      state.getAssessment = {
        loading: false,
        data: actions.payload?.data?.data || [],
        pagination:
          actions.payload?.data?.pagination || state.getAssessment?.pagination,
      }
    })
    builder.addCase(asyncGetAssessment.rejected, (state) => {
      state.getAssessment = {
        loading: false,
        data: [],
        pagination: {
          page: 1,
          pageSize: 10,
          totalItems: 0,
        },
      }
    })
    //view assessment
    builder.addCase(asyncViewAssessment.pending, (state) => {
      state.viewAssessment = {
        loading: true,
        data: state.viewAssessment?.data || [],
        pagination: state.viewAssessment?.pagination,
      }
    })
    builder.addCase(asyncViewAssessment.fulfilled, (state, actions) => {
      state.viewAssessment = {
        loading: false,
        data: actions.payload?.data?.data || [],
        pagination:
          actions.payload.data?.pagination || state.viewAssessment?.pagination,
      }
    })
    builder.addCase(asyncViewAssessment.rejected, (state) => {
      state.viewAssessment = {
        loading: false,
        data: [],
        pagination: {
          page: 1,
          pageSize: 10,
          totalItems: 0,
        },
      }
    })
    // get assessment error
    builder.addCase(asyncGetAssessmentError.pending, (state) => {
      state.getAssessmentError = {
        loading: true,
        data: state.getAssessmentError,
      }
    })
    builder.addCase(asyncGetAssessmentError.fulfilled, (state, actions) => {
      state.getAssessmentError = {
        loading: false,
        data: actions.payload,
      }
    })
    builder.addCase(asyncGetAssessmentError.rejected, (state) => {
      state.getAssessmentError = {
        loading: false,
        data: [],
      }
    })
    // delete assessment
    builder.addCase(asyncDeleteAssessment.pending, (state) => {
      state.deleteAssessment = {
        loading: true,
      }
    })
    builder.addCase(asyncDeleteAssessment.fulfilled, (state) => {
      state.deleteAssessment = {
        loading: false,
      }
    })
    builder.addCase(asyncDeleteAssessment.rejected, (state) => {
      state.deleteAssessment = {
        loading: false,
      }
    })
    //get questions type
    builder.addCase(asyncGetQuestionsType.pending, (state: adminState) => {
      state.getQuestionsType = {
        loading: true,
        data: [],
      }
    })
    builder.addCase(
      asyncGetQuestionsType.fulfilled,
      (state: adminState, actions) => {
        state.getQuestionsType = {
          loading: false,
          data: actions.payload?.data?.data || [],
        }
      }
    )
    builder.addCase(asyncGetQuestionsType.rejected, (state: adminState) => {
      state.getQuestionsType = {
        loading: false,
        data: [],
      }
    })
    //asyncGetAssessmentErrorGlobal
    builder.addCase(asyncGetAssessmentErrorGlobal.pending, (state) => {
      state.getAssessmentErrorGlobal = {
        loading: true,
        data: state.getAssessmentErrorGlobal,
      }
    })
    builder.addCase(
      asyncGetAssessmentErrorGlobal.fulfilled,
      (state, actions) => {
        state.getAssessmentErrorGlobal = {
          loading: false,
          data: actions.payload,
        }
      }
    )
    builder.addCase(asyncGetAssessmentErrorGlobal.rejected, (state) => {
      state.getAssessmentErrorGlobal = {
        loading: false,
        data: [],
      }
    })
    //get resume
    builder.addCase(asyncGetResume.pending, (state) => {
      state.getResume = {
        loading: true,
        data: '',
      }
    })
    builder.addCase(asyncGetResume.fulfilled, (state, actions) => {
      state.getResume = {
        loading: false,
        data: actions?.payload?.data?.data,
      }
    })
    builder.addCase(asyncGetResume.rejected, (state) => {
      state.getResume = {
        loading: false,
        data: '',
      }
    })
    //get recruiter
    builder.addCase(asyncGetRecruiter.pending, (state) => {
      state.getRecruiter = {
        loading: true,
        data: state.getRecruiter?.data || [],
        pagination: state.getRecruiter?.pagination,
      }
    })
    builder.addCase(asyncGetRecruiter.fulfilled, (state, actions) => {
      state.getRecruiter = {
        loading: false,
        data: actions.payload?.data?.data || [],
        pagination:
          actions.payload.data?.pagination || state.getRecruiter?.pagination,
      }
    })
    builder.addCase(asyncGetRecruiter.rejected, (state) => {
      state.getRecruiter = {
        loading: false,
        data: [],
        pagination: {
          page: 1,
          pageSize: 10,
          totalItems: 0,
        },
      }
    })
    // delete recruiter
    builder.addCase(asyncDeleteRecruiter.pending, (state) => {
      state.deleteRecruiter = {
        loading: true,
      }
    })
    builder.addCase(asyncDeleteRecruiter.fulfilled, (state) => {
      state.deleteRecruiter = {
        loading: false,
      }
    })
    builder.addCase(asyncDeleteRecruiter.rejected, (state) => {
      state.deleteRecruiter = {
        loading: false,
      }
    })
    // edit recruiter
    builder.addCase(asyncEditRecruiter.pending, (state) => {
      state.editRecruiter = {
        loading: true,
      }
    })
    builder.addCase(asyncEditRecruiter.fulfilled, (state) => {
      state.editRecruiter = {
        loading: false,
      }
    })
    builder.addCase(asyncEditRecruiter.rejected, (state) => {
      state.editRecruiter = {
        loading: false,
      }
    })
    // add recruiter
    builder.addCase(asyncAddRecruiter.pending, (state) => {
      state.addRecruiter = {
        loading: true,
      }
    })
    builder.addCase(asyncAddRecruiter.fulfilled, (state) => {
      state.addRecruiter = {
        loading: false,
      }
    })
    builder.addCase(asyncAddRecruiter.rejected, (state) => {
      state.addRecruiter = {
        loading: false,
      }
    })
  },
})

export {
  asyncAddCandidate,
  asyncGetCandidate,
  asyncDeleteCandidate,
  asyncUpdateCandidate,
  asyncGetResume,
  asyncGenerateLink,
  asyncAddAssessment,
  asyncEditAssessment,
  asyncDeleteAssessmentQuestion,
  asyncImportAssessment,
  asyncGetAssessment,
  asyncViewAssessment,
  asyncGetAssessmentError,
  asyncDeleteAssessment,
  asyncGetQuestionsType,
  asyncGetAssessmentErrorGlobal,
  asyncGetRecruiter,
  asyncDeleteRecruiter,
  asyncEditRecruiter,
  asyncAddRecruiter,
}

export default adminSlice.reducer
