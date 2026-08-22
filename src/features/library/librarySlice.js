import { createSlice } from '@reduxjs/toolkit'
import {
  fetchLibraryItemsThunk,
  fetchLibraryItemByIdThunk,
  createLibraryItemThunk,
  updateLibraryItemThunk,
  deleteLibraryItemThunk,
  fetchCategoriesThunk,
} from './libraryThunks.js'

const initialState = {
  items: [],
  totalCount: 0,
  currentItem: null,
  categories: [],
  listStatus: 'idle',
  detailStatus: 'idle',
  mutationStatus: 'idle',
  error: null,
}

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    clearCurrentItem: (state) => {
      state.currentItem = null
      state.detailStatus = 'idle'
    },
  },
  extraReducers: (builder) => {
    builder
      // list
      .addCase(fetchLibraryItemsThunk.pending, (state) => {
        state.listStatus = 'loading'
        state.error = null
      })
      .addCase(fetchLibraryItemsThunk.fulfilled, (state, action) => {
        state.listStatus = 'succeeded'
        state.items = action.payload.items
        state.totalCount = action.payload.totalCount
      })
      .addCase(fetchLibraryItemsThunk.rejected, (state, action) => {
        state.listStatus = 'failed'
        state.error = action.payload
      })
      // detail
      .addCase(fetchLibraryItemByIdThunk.pending, (state) => {
        state.detailStatus = 'loading'
      })
      .addCase(fetchLibraryItemByIdThunk.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded'
        state.currentItem = action.payload
      })
      .addCase(fetchLibraryItemByIdThunk.rejected, (state, action) => {
        state.detailStatus = 'failed'
        state.error = action.payload
      })
      // create
      .addCase(createLibraryItemThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
        state.mutationStatus = 'succeeded'
      })
      // update
      .addCase(updateLibraryItemThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex((i) => i.id === action.payload.id)
        if (index !== -1) state.items[index] = action.payload
        state.currentItem = action.payload
        state.mutationStatus = 'succeeded'
      })
      // delete
      .addCase(deleteLibraryItemThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload)
        state.mutationStatus = 'succeeded'
      })
      // categories
      .addCase(fetchCategoriesThunk.fulfilled, (state, action) => {
        state.categories = action.payload
      })
  },
})

export const { clearCurrentItem } = librarySlice.actions
export default librarySlice.reducer