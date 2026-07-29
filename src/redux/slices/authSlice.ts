/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import api from 'src/util/api'

export interface authState {
  forgotPassword: {
    loading: boolean
  }
  resetPassword: {
    loading: boolean
  }
  candidateLoginDetails: {
    loading: boolean
    data: any | null
  }
  logOut: {
    loading: boolean
  }
  changePassword: {
    loading: boolean
  }
}

const initialState: authState = {
  forgotPassword: {
    loading: false,
  },
  resetPassword: {
    loading: false,
  },
  candidateLoginDetails: {
    loading: false,
    data: [],
  },
  logOut: {
    loading: false,
  },
  changePassword: {
    loading: false,
  },
}

//forgot password API call
const asyncForgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (payload: { email: string }, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/sendResetPassword', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

//reset password API call
const asyncResetPassword = createAsyncThunk(
  'auth/resetPassword',
  async (payload: { password: string; token: string }, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/resetPassword', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

// Candidate login details API call
export const asyncFetchCandidateLoginDetails = createAsyncThunk(
  'auth/candidateLoginDetails',
  async (token: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/getGenerateLink/${token}`)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message:
          error.response?.data?.message || 'Failed to fetch candidate details',
      })
    }
  }
)

//logout API call
const asyncLogOut = createAsyncThunk(
  'auth/logOut',
  async (payload: { email: string }, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/logout', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

//Change password API call
const asyncChangePassword = createAsyncThunk(
  'auth/changePassword',
  async (
    payload: { currentPassword: string; newPassword: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post('/api/changeOldPassword', payload)
      return response
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message,
      })
    }
  }
)

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    //forgot password
    builder.addCase(asyncForgotPassword.pending, (state) => {
      state.forgotPassword = {
        loading: true,
      }
    })
    builder.addCase(asyncForgotPassword.fulfilled, (state) => {
      state.forgotPassword = {
        loading: false,
      }
    })
    builder.addCase(asyncForgotPassword.rejected, (state) => {
      state.forgotPassword = {
        loading: false,
      }
    })
    //reset password
    builder.addCase(asyncResetPassword.pending, (state) => {
      state.resetPassword = {
        loading: true,
      }
    })
    builder.addCase(asyncResetPassword.fulfilled, (state) => {
      state.resetPassword = {
        loading: false,
      }
    })
    builder.addCase(asyncResetPassword.rejected, (state) => {
      state.resetPassword = {
        loading: false,
      }
    })
    // candidate login details
    builder.addCase(asyncFetchCandidateLoginDetails.pending, (state) => {
      state.candidateLoginDetails = {
        loading: true,
        data: state.candidateLoginDetails?.data || null,
      }
    })

    builder.addCase(
      asyncFetchCandidateLoginDetails.fulfilled,
      (state, action) => {
        state.candidateLoginDetails = {
          loading: false,
          data: action.payload?.data?.candidateDetails || null,
        }
      }
    )

    builder.addCase(asyncFetchCandidateLoginDetails.rejected, (state) => {
      state.candidateLoginDetails = {
        loading: false,
        data: null,
      }
    })
    //log out
    builder.addCase(asyncLogOut.pending, (state) => {
      state.logOut = {
        loading: true,
      }
    })
    builder.addCase(asyncLogOut.fulfilled, (state) => {
      state.logOut = {
        loading: false,
      }
    })
    builder.addCase(asyncLogOut.rejected, (state) => {
      state.logOut = {
        loading: false,
      }
    })
    //change password
    builder.addCase(asyncChangePassword.pending, (state) => {
      state.changePassword = {
        loading: true,
      }
    })
    builder.addCase(asyncChangePassword.fulfilled, (state) => {
      state.changePassword = {
        loading: false,
      }
    })
    builder.addCase(asyncChangePassword.rejected, (state) => {
      state.changePassword = {
        loading: false,
      }
    })
  },
})

export {
  asyncForgotPassword,
  asyncResetPassword,
  asyncLogOut,
  asyncChangePassword,
}
export default authSlice.reducer
