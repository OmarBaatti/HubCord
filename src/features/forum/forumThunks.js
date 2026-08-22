import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  fetchThreads,
  fetchThreadById,
  createThread,
  updateThread,
  deleteThread,
  fetchCommentsByThreadId,
  createComment,
  deleteComment,
} from '../../api/forumApi.js'

export const fetchThreadsThunk = createAsyncThunk(
  'forum/fetchThreads',
  async ({ categoryId, search, page } = {}, { rejectWithValue }) => {
    try {
      return await fetchThreads({ categoryId, search, page })
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const fetchThreadByIdThunk = createAsyncThunk(
  'forum/fetchThreadById',
  async (id, { rejectWithValue }) => {
    try {
      return await fetchThreadById(id)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const createThreadThunk = createAsyncThunk(
  'forum/createThread',
  async (thread, { rejectWithValue }) => {
    try {
      return await createThread(thread)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const updateThreadThunk = createAsyncThunk(
  'forum/updateThread',
  async ({ id, thread }, { rejectWithValue }) => {
    try {
      return await updateThread(id, thread)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const deleteThreadThunk = createAsyncThunk(
  'forum/deleteThread',
  async (id, { rejectWithValue }) => {
    try {
      return await deleteThread(id)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const fetchCommentsThunk = createAsyncThunk(
  'forum/fetchComments',
  async (threadId, { rejectWithValue }) => {
    try {
      return await fetchCommentsByThreadId(threadId)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const createCommentThunk = createAsyncThunk(
  'forum/createComment',
  async (comment, { rejectWithValue }) => {
    try {
      return await createComment(comment)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const deleteCommentThunk = createAsyncThunk(
  'forum/deleteComment',
  async (id, { rejectWithValue }) => {
    try {
      return await deleteComment(id)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)