/* eslint-disable @typescript-eslint/no-explicit-any */
import { AnyAction, ThunkDispatch, configureStore } from '@reduxjs/toolkit'
import { ToolkitStore } from '@reduxjs/toolkit/dist/configureStore'

import testReducer from './slices/testSlice'
import masterRecordSlice from './slices/masterRecordSlice'
import authSlice from './slices/authSlice'
import adminSlice from './slices/adminSlice'
import candidateSlice from './slices/candidateSlice'

export const store: ToolkitStore = configureStore({
  reducer: {
    test: testReducer,
    masterRecord: masterRecordSlice,
    auth: authSlice,
    admin: adminSlice,
    candidate: candidateSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppThunkDispatch = ThunkDispatch<RootState, any, AnyAction>

// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
