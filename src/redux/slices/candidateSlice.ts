/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import candidateApi from 'src/util/candidateApi'
import api from 'src/util/api'

export interface candidateAnswerType {
  question_id: number
  selectedAnswers: string
}

export interface candidateState {
  candidateTest: {
    loading: boolean
    data: any
  }
  candidateAnswer: candidateAnswerType[]
  candidateResult: {
    loading: boolean
  }
  getCandidateResultView: {
    loading: boolean
    data: any
  }
  getSetting: {
    loading: boolean
    data: any
  }
}

const initialState: candidateState = {
  candidateTest: {
    loading: false,
    data: [],
  },
  candidateAnswer: [],
  candidateResult: {
    loading: false,
  },
  getCandidateResultView: {
    loading: false,
    data: [],
  },
  getSetting: {
    loading: false,
    data: null,
  },
}

//candidate test question API call
const asyncCandidateTest = createAsyncThunk(
  'candidate/candidateTest',
  async (
    payload: { technology_id: string[] | string; experience_id: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await candidateApi.post('/api/candidatesTest', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

//candidate tests submit API
const asyncCandidateTestResult = createAsyncThunk(
  'candidate/candidateTestResult',
  async (
    payload: { testResult: { questionId: string; answer: string }[] },
    { rejectWithValue }
  ) => {
    try {
      const response = await candidateApi.post(
        '/api/candidatesTestResult',
        payload
      )
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

// candidate result view get api
const asyncGetResultView = createAsyncThunk(
  'candidate/getCandidateResultView',
  async (candidateGuid: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/resultView/${candidateGuid}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

//get time & questions details
const asyncGetSetting = createAsyncThunk(
  'candidate/getSetting',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/settings')
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

export const candidateSlice = createSlice({
  name: 'candidate',
  initialState: initialState,
  reducers: {
    setCandidateAnswer: (state, action) => {
      const { question_id, selectedAnswers } = action.payload

      const existingAnswerIndex = state.candidateAnswer.findIndex(
        (item) => item.question_id === question_id
      )

      if (existingAnswerIndex !== -1) {
        state.candidateAnswer[existingAnswerIndex] = {
          question_id: question_id,
          selectedAnswers: selectedAnswers,
        }
      } else {
        state.candidateAnswer.push({
          question_id: question_id,
          selectedAnswers: selectedAnswers,
        })
      }
    },
  },
  extraReducers: (builder) => {
    // candidate test
    builder.addCase(asyncCandidateTest.pending, (state) => {
      state.candidateTest = {
        loading: true,
        data: state.candidateTest.data || [],
      }
    })
    builder.addCase(asyncCandidateTest.fulfilled, (state, actions) => {
      state.candidateTest = {
        loading: false,
        data: actions.payload?.data?.data || state.candidateTest.data,
      }
    })
    builder.addCase(asyncCandidateTest.rejected, (state) => {
      state.candidateTest = {
        loading: false,
        data: [],
      }
    })
    // candidate result
    builder.addCase(asyncCandidateTestResult.pending, (state) => {
      state.candidateResult = {
        loading: true,
      }
    })
    builder.addCase(asyncCandidateTestResult.fulfilled, (state) => {
      state.candidateResult = {
        loading: false,
      }
    })
    builder.addCase(asyncCandidateTestResult.rejected, (state) => {
      state.candidateResult = {
        loading: false,
      }
    })
    // test result view
    builder.addCase(asyncGetResultView.pending, (state) => {
      state.getCandidateResultView = {
        loading: true,
        data: state.getCandidateResultView,
      }
    })
    builder.addCase(asyncGetResultView.fulfilled, (state, actions) => {
      state.getCandidateResultView = {
        loading: false,
        data: actions.payload?.data,
      }
    })
    builder.addCase(asyncGetResultView.rejected, (state) => {
      state.getCandidateResultView = {
        loading: false,
        data: [],
      }
    })
    // get setting
    builder.addCase(asyncGetSetting.pending, (state) => {
      state.getSetting = {
        loading: true,
        data: state.getSetting?.data,
      }
    })
    builder.addCase(asyncGetSetting.fulfilled, (state, action) => {
      state.getSetting = {
        loading: false,
        data: action.payload?.data?.data,
      }
    })
    builder.addCase(asyncGetSetting.rejected, (state) => {
      state.getSetting = {
        loading: false,
        data: state.getSetting?.data,
      }
    })
  },
})

export const { setCandidateAnswer } = candidateSlice.actions

export {
  asyncCandidateTest,
  asyncCandidateTestResult,
  asyncGetResultView,
  asyncGetSetting,
}

export default candidateSlice.reducer
