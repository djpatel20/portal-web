/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import {
  ExpFormType,
  PaginationType,
  QueTimeFormType,
  TechnologyFormType,
  TechnologyType,
} from 'src/types/module'
import api from 'src/util/api'

export interface masterRecordState {
  //Technology type
  addTechnology: {
    loading: boolean
  }
  getTechnology: {
    loading: boolean
    data: TechnologyType[]
    pagination: PaginationType
  }
  deleteTechnology: {
    deleteLoading: boolean
  }
  editTechnology: {
    editLoading: boolean
  }
  //Experience type
  addExperience: {
    loading: boolean
  }
  getExperience: {
    loading: boolean
    data: TechnologyType[]
    pagination: PaginationType
  }
  deleteExperience: {
    deleteLoading: boolean
  }
  editExperience: {
    editLoading: boolean
  }
  //Hiring status type
  addHiringStatus: {
    loading: boolean
  }
  getHiringStatus: {
    loading: boolean
    data: ExpFormType[]
    pagination: PaginationType
  }
  deleteHiringStatus: {
    deleteLoading: boolean
  }
  editHiringStatus: {
    editLoading: boolean
  }
  // question time type
  getQuestionTime: {
    loading: boolean
    data: QueTimeFormType[]
    pagination: PaginationType
  }
  editQuestionTime: {
    editLoading: boolean
  }
}

const initialState: masterRecordState = {
  //Technology state
  addTechnology: {
    loading: false,
  },
  getTechnology: {
    loading: false,
    data: [],
    pagination: {
      page: 1,
      pageSize: 5,
      totalItems: 0,
      order: 'ASC',
    },
  },
  deleteTechnology: {
    deleteLoading: false,
  },
  editTechnology: {
    editLoading: false,
  },
  //Experience state
  addExperience: {
    loading: false,
  },
  getExperience: {
    loading: false,
    data: [],
    pagination: {
      page: 1,
      pageSize: 5,
      totalItems: 0,
      order: 'ASC',
    },
  },
  deleteExperience: {
    deleteLoading: false,
  },
  editExperience: {
    editLoading: false,
  },
  //Hiring status state
  addHiringStatus: {
    loading: false,
  },
  getHiringStatus: {
    loading: false,
    data: [],
    pagination: {
      page: 1,
      pageSize: 5,
      totalItems: 0,
      order: 'ASC',
    },
  },
  deleteHiringStatus: {
    deleteLoading: false,
  },
  editHiringStatus: {
    editLoading: false,
  },
  // question time type
  getQuestionTime: {
    loading: false,
    data: [],
    pagination: {
      page: 1,
      pageSize: 5,
      totalItems: 0,
      order: 'ASC',
    },
  },
  editQuestionTime: {
    editLoading: false,
  },
}

//Technology API call
const asyncAddTechnology = createAsyncThunk(
  'masterRecord/addTechnology',
  async (payload: TechnologyFormType, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/technologies', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetTechnology = createAsyncThunk(
  'masterRecord/getTechnology',
  async (
    payload: {
      page?: number
      pageSize?: number
      order?: string
      search?: string
      orderBy?: string
    },
    { rejectWithValue }
  ) => {
    const {
      page = '',
      pageSize = '',
      orderBy = 'name',
      order = 'ASC',
      search = '',
    } = payload
    try {
      const response = await api.get(
        `/api/technologies?page=${page}&pageSize=${pageSize}&order=${order}&orderBy=${orderBy}&search=${search}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        data: error.response?.data,
      })
    }
  }
)

const asyncDeleteTechnology = createAsyncThunk(
  'masterRecord/deleteTechnology',
  async (payload: { id: number }, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/technologies/${payload.id}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncEditTechnology = createAsyncThunk(
  'masterRecord/editTechnology',
  async (payload: TechnologyType, { rejectWithValue }) => {
    try {
      const response = await api.put('/api/technologies', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

//Experience API call
const asyncAddExperience = createAsyncThunk(
  'masterRecord/addExperience',
  async (payload: ExpFormType, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/experiences', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetExperience = createAsyncThunk(
  'masterRecord/getExperience',
  async (
    payload: {
      page?: number
      pageSize?: number
      order?: string
      search?: string
    },
    { rejectWithValue }
  ) => {
    const { page = '', pageSize = '', order = '', search = '' } = payload
    try {
      const response = await api.get(
        `/api/experiences?page=${page}&pageSize=${pageSize}&order=${order}&search=${search}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        data: error.response?.data,
      })
    }
  }
)

const asyncDeleteExperience = createAsyncThunk(
  'masterRecord/deleteExperience',
  async (payload: { id: number }, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/experiences/${payload.id}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncEditExperience = createAsyncThunk(
  'masterRecord/editExperience',
  async (payload: ExpFormType, { rejectWithValue }) => {
    try {
      const response = await api.put('/api/experiences', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

//Hiring status API call
const asyncAddHiringStatus = createAsyncThunk(
  'masterRecord/addHiringStatus',
  async (payload: ExpFormType, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/hiringstatus', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncGetHiringStatus = createAsyncThunk(
  'masterRecord/getHiringStatus',
  async (
    payload: {
      page?: number
      pageSize?: number
      order?: string
      search?: string
    },
    { rejectWithValue }
  ) => {
    const { page = '', pageSize = '', order = '', search = '' } = payload
    try {
      const response = await api.get(
        `/api/hiringstatus?page=${page}&pageSize=${pageSize}&order=${order}&search=${search}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        data: error.response?.data,
      })
    }
  }
)

const asyncDeleteHiringStatus = createAsyncThunk(
  'masterRecord/deleteHiringStatus',
  async (payload: { id: number }, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/hiringstatus/${payload.id}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

const asyncEditHiringStatus = createAsyncThunk(
  'masterRecord/editHiringStatus',
  async (payload: ExpFormType, { rejectWithValue }) => {
    try {
      const response = await api.put('/api/hiringstatus', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

// question and time management api call
const asyncGetQuestionTime = createAsyncThunk(
  'masterRecord/getQuestionTime',
  async (
    payload: {
      page?: number
      pageSize?: number
      // order?: string
      // search?: string
    },
    { rejectWithValue }
  ) => {
    const { page = '', pageSize = '' } = payload
    try {
      const response = await api.get(
        `/api/settings?page=${page}&pageSize=${pageSize}`
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        data: error.response?.data,
      })
    }
  }
)

const asyncEditQuestionTime = createAsyncThunk(
  'masterRecord/editQuestionTime',
  async (payload: QueTimeFormType, { rejectWithValue }) => {
    try {
      const response = await api.put('/api/settings', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        data: error.response?.data,
      })
    }
  }
)

export const masterRecordSlice = createSlice({
  name: 'masterRecord',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // add technology
    builder.addCase(asyncAddTechnology.pending, (state: masterRecordState) => {
      state.addTechnology = {
        loading: true,
      }
    })
    builder.addCase(
      asyncAddTechnology.fulfilled,
      (state: masterRecordState) => {
        state.addTechnology = {
          loading: false,
        }
      }
    )
    builder.addCase(asyncAddTechnology.rejected, (state: masterRecordState) => {
      state.addTechnology = {
        loading: false,
      }
    })
    //get technology
    builder.addCase(asyncGetTechnology.pending, (state: masterRecordState) => {
      state.getTechnology = {
        loading: true,
        data: state.getTechnology?.data || [],
        pagination: state.getTechnology?.pagination,
      }
    })
    builder.addCase(
      asyncGetTechnology.fulfilled,
      (state: masterRecordState, actions) => {
        state.getTechnology = {
          loading: false,
          data: actions.payload?.data?.data || [],
          pagination:
            actions.payload.data?.pagination || state.getTechnology?.pagination,
        }
      }
    )
    builder.addCase(asyncGetTechnology.rejected, (state: masterRecordState) => {
      state.getTechnology = {
        loading: false,
        data: [],
        pagination: {
          page: 1,
          pageSize: 5,
          totalItems: 0,
        },
      }
    })
    // delete technology
    builder.addCase(
      asyncDeleteTechnology.pending,
      (state: masterRecordState) => {
        state.deleteTechnology = {
          deleteLoading: true,
        }
      }
    )
    builder.addCase(
      asyncDeleteTechnology.fulfilled,
      (state: masterRecordState) => {
        state.deleteTechnology = {
          deleteLoading: false,
        }
      }
    )
    builder.addCase(
      asyncDeleteTechnology.rejected,
      (state: masterRecordState) => {
        state.deleteTechnology = {
          deleteLoading: false,
        }
      }
    )
    // edit technology
    builder.addCase(asyncEditTechnology.pending, (state: masterRecordState) => {
      state.editTechnology = {
        editLoading: true,
      }
    })
    builder.addCase(
      asyncEditTechnology.fulfilled,
      (state: masterRecordState) => {
        state.editTechnology = {
          editLoading: false,
        }
      }
    )
    builder.addCase(
      asyncEditTechnology.rejected,
      (state: masterRecordState) => {
        state.editTechnology = {
          editLoading: false,
        }
      }
    )
    // add experience
    builder.addCase(asyncAddExperience.pending, (state: masterRecordState) => {
      state.addExperience = {
        loading: true,
      }
    })
    builder.addCase(
      asyncAddExperience.fulfilled,
      (state: masterRecordState) => {
        state.addExperience = {
          loading: false,
        }
      }
    )
    builder.addCase(asyncAddExperience.rejected, (state: masterRecordState) => {
      state.addExperience = {
        loading: false,
      }
    })
    // get experience
    builder.addCase(asyncGetExperience.pending, (state: masterRecordState) => {
      state.getExperience = {
        loading: true,
        data: state.getExperience?.data || [],
        pagination: state.getExperience.pagination,
      }
    })
    builder.addCase(
      asyncGetExperience.fulfilled,
      (state: masterRecordState, actions) => {
        state.getExperience = {
          loading: false,
          data: actions.payload?.data?.data || [],
          pagination:
            actions.payload?.data?.pagination ||
            state.getExperience?.pagination,
        }
      }
    )
    builder.addCase(asyncGetExperience.rejected, (state: masterRecordState) => {
      state.getExperience = {
        loading: false,
        data: [],
        pagination: {
          page: 1,
          pageSize: 5,
          totalItems: 0,
        },
      }
    })
    // delete experience
    builder.addCase(
      asyncDeleteExperience.pending,
      (state: masterRecordState) => {
        state.deleteExperience = {
          deleteLoading: true,
        }
      }
    )
    builder.addCase(
      asyncDeleteExperience.fulfilled,
      (state: masterRecordState) => {
        state.deleteExperience = {
          deleteLoading: false,
        }
      }
    )
    builder.addCase(
      asyncDeleteExperience.rejected,
      (state: masterRecordState) => {
        state.deleteExperience = {
          deleteLoading: false,
        }
      }
    )
    // edit experience
    builder.addCase(asyncEditExperience.pending, (state: masterRecordState) => {
      state.editExperience = {
        editLoading: true,
      }
    })
    builder.addCase(
      asyncEditExperience.fulfilled,
      (state: masterRecordState) => {
        state.editExperience = {
          editLoading: false,
        }
      }
    )
    builder.addCase(
      asyncEditExperience.rejected,
      (state: masterRecordState) => {
        state.editExperience = {
          editLoading: false,
        }
      }
    )
    // add hiring status
    builder.addCase(
      asyncAddHiringStatus.pending,
      (state: masterRecordState) => {
        state.addHiringStatus = {
          loading: true,
        }
      }
    )
    builder.addCase(
      asyncAddHiringStatus.fulfilled,
      (state: masterRecordState) => {
        state.addHiringStatus = {
          loading: false,
        }
      }
    )
    builder.addCase(
      asyncAddHiringStatus.rejected,
      (state: masterRecordState) => {
        state.addHiringStatus = {
          loading: false,
        }
      }
    )
    // get hiring status
    builder.addCase(
      asyncGetHiringStatus.pending,
      (state: masterRecordState) => {
        state.getHiringStatus = {
          loading: true,
          data: state.getHiringStatus?.data || [],
          pagination: state.getHiringStatus?.pagination,
        }
      }
    )
    builder.addCase(
      asyncGetHiringStatus.fulfilled,
      (state: masterRecordState, actions) => {
        state.getHiringStatus = {
          loading: false,
          data: actions.payload?.data?.data || [],
          pagination:
            actions.payload?.data?.pagination ||
            state.getHiringStatus?.pagination,
        }
      }
    )
    builder.addCase(
      asyncGetHiringStatus.rejected,
      (state: masterRecordState) => {
        state.getHiringStatus = {
          loading: false,
          data: [],
          pagination: {
            page: 1,
            pageSize: 5,
            totalItems: 0,
          },
        }
      }
    )
    // delete hiring status
    builder.addCase(
      asyncDeleteHiringStatus.pending,
      (state: masterRecordState) => {
        state.deleteHiringStatus = {
          deleteLoading: true,
        }
      }
    )
    builder.addCase(
      asyncDeleteHiringStatus.fulfilled,
      (state: masterRecordState) => {
        state.deleteHiringStatus = {
          deleteLoading: false,
        }
      }
    )
    builder.addCase(
      asyncDeleteHiringStatus.rejected,
      (state: masterRecordState) => {
        state.deleteHiringStatus = {
          deleteLoading: false,
        }
      }
    )
    // edit hiring status
    builder.addCase(
      asyncEditHiringStatus.pending,
      (state: masterRecordState) => {
        state.editHiringStatus = {
          editLoading: true,
        }
      }
    )
    builder.addCase(
      asyncEditHiringStatus.fulfilled,
      (state: masterRecordState) => {
        state.editHiringStatus = {
          editLoading: false,
        }
      }
    )
    builder.addCase(
      asyncEditHiringStatus.rejected,
      (state: masterRecordState) => {
        state.editHiringStatus = {
          editLoading: false,
        }
      }
    )
    //get question time
    builder.addCase(
      asyncGetQuestionTime.pending,
      (state: masterRecordState) => {
        state.getQuestionTime = {
          loading: true,
          data: state.getQuestionTime?.data || [],
          pagination: state.getQuestionTime?.pagination,
        }
      }
    )
    builder.addCase(
      asyncGetQuestionTime.fulfilled,
      (state: masterRecordState, actions) => {
        state.getQuestionTime = {
          loading: false,
          data: actions.payload?.data?.data || [],
          pagination:
            actions.payload?.data?.pagination ||
            state.getQuestionTime?.pagination,
        }
      }
    )
    builder.addCase(
      asyncGetQuestionTime.rejected,
      (state: masterRecordState) => {
        state.getQuestionTime = {
          loading: false,
          data: [],
          pagination: {
            page: 1,
            pageSize: 5,
            totalItems: 0,
          },
        }
      }
    )
    //edit question time
    builder.addCase(
      asyncEditQuestionTime.pending,
      (state: masterRecordState) => {
        state.editQuestionTime = {
          editLoading: true,
        }
      }
    )
    builder.addCase(
      asyncEditQuestionTime.fulfilled,
      (state: masterRecordState) => {
        state.editQuestionTime = {
          editLoading: false,
        }
      }
    )
    builder.addCase(
      asyncEditQuestionTime.rejected,
      (state: masterRecordState) => {
        state.editQuestionTime = {
          editLoading: false,
        }
      }
    )
  },
})

export {
  asyncAddTechnology,
  asyncGetTechnology,
  asyncDeleteTechnology,
  asyncEditTechnology,
  asyncAddExperience,
  asyncGetExperience,
  asyncDeleteExperience,
  asyncEditExperience,
  asyncAddHiringStatus,
  asyncGetHiringStatus,
  asyncDeleteHiringStatus,
  asyncEditHiringStatus,
  asyncGetQuestionTime,
  asyncEditQuestionTime,
}
export default masterRecordSlice.reducer
