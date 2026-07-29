// src/redux/testSlice.ts
import { createSlice } from '@reduxjs/toolkit'

const testSlice = createSlice({
  name: 'test',
  initialState: {
    questions: [
      {
        id: 1,
        text: 'What is 2+12?',
        options: ['11', '12', '13', '14'],
        selectedOption: null,
      },
      {
        id: 2,
        text: 'What is color of apple?',
        options: ['red', 'blue', 'green', 'pink'],
        selectedOption: null,
      },
      {
        id: 3,
        text: 'What is the capital of Gujarat?',
        options: ['Ahmedabad', 'Baroda', 'Gandhinagar', 'Surat'],
        selectedOption: null,
      },
      {
        id: 4,
        text: 'What is the capital of India?',
        options: ['Gujarat', 'Delhi', 'Gandhinagar', 'Mumbai'],
        selectedOption: null,
      },
      // Add more questions here
    ],
  },
  reducers: {
    setAnswer: (state, action) => {
      const { questionId, selectedOption } = action.payload
      const question = state.questions.find((q) => q.id === questionId)
      if (question) {
        question.selectedOption = selectedOption
      }
    },
  },
})

export const { setAnswer } = testSlice.actions
export default testSlice.reducer
