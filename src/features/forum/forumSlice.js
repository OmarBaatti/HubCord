import { createSlice } from '@reduxjs/toolkit'
import {
  fetchThreadsThunk,
  fetchThreadByIdThunk,
  createThreadThunk,
  updateThreadThunk,
  deleteThreadThunk,
  fetchCommentsThunk,
  createCommentThunk,
  deleteCommentThunk,
} from './forumThunks.js'

const initialState = {
  threads: [],
  totalCount: 0,
  currentThread: null,
  comments: [],
  listStatus: 'idle',
  detailStatus: 'idle',
  commentsStatus: 'idle',
  error: null,
}

const forumSlice = createSlice({
  name: 'forum',
  initialState,
  reducers: {
    clearCurrentThread: (state) => {
      state.currentThread = null
      state.comments = []
      state.detailStatus = 'idle'
      state.commentsStatus = 'idle'
    },
  },
  extraReducers: (builder) => {
    builder
      // threads list
      .addCase(fetchThreadsThunk.pending, (state) => {
        state.listStatus = 'loading'
        state.error = null
      })
      .addCase(fetchThreadsThunk.fulfilled, (state, action) => {
        state.listStatus = 'succeeded'
        state.threads = action.payload.items
        state.totalCount = action.payload.totalCount
      })
      .addCase(fetchThreadsThunk.rejected, (state, action) => {
        state.listStatus = 'failed'
        state.error = action.payload
      })
      // thread detail
      .addCase(fetchThreadByIdThunk.pending, (state) => {
        state.detailStatus = 'loading'
      })
      .addCase(fetchThreadByIdThunk.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded'
        state.currentThread = action.payload
      })
      .addCase(fetchThreadByIdThunk.rejected, (state, action) => {
        state.detailStatus = 'failed'
        state.error = action.payload
      })
      // create/update/delete thread
      .addCase(createThreadThunk.fulfilled, (state, action) => {
        state.threads.unshift(action.payload)
      })
      .addCase(updateThreadThunk.fulfilled, (state, action) => {
        const index = state.threads.findIndex((t) => t.id === action.payload.id)
        if (index !== -1) state.threads[index] = action.payload
        state.currentThread = action.payload
      })
      .addCase(deleteThreadThunk.fulfilled, (state, action) => {
        state.threads = state.threads.filter((t) => t.id !== action.payload)
      })
      // comments
      .addCase(fetchCommentsThunk.pending, (state) => {
        state.commentsStatus = 'loading'
      })
      .addCase(fetchCommentsThunk.fulfilled, (state, action) => {
        state.commentsStatus = 'succeeded'
        state.comments = action.payload
      })
      .addCase(createCommentThunk.fulfilled, (state, action) => {
        state.comments.push(action.payload)
      })
      .addCase(deleteCommentThunk.fulfilled, (state, action) => {
        state.comments = state.comments.filter((c) => c.id !== action.payload)
      })
  },
})

export const { clearCurrentThread } = forumSlice.actions
export default forumSlice.reducer