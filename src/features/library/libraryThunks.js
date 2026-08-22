import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  fetchLibraryItems,
  fetchLibraryItemById,
  createLibraryItem,
  updateLibraryItem,
  deleteLibraryItem,
  fetchCategories,
} from '../../api/libraryApi.js'

export const fetchLibraryItemsThunk = createAsyncThunk(
  'library/fetchItems',
  async ({ categoryId, search, page } = {}, { rejectWithValue }) => {
    try {
      return await fetchLibraryItems({ categoryId, search, page })
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const fetchLibraryItemByIdThunk = createAsyncThunk(
  'library/fetchItemById',
  async (id, { rejectWithValue }) => {
    try {
      return await fetchLibraryItemById(id)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const createLibraryItemThunk = createAsyncThunk(
  'library/createItem',
  async (item, { rejectWithValue }) => {
    try {
      return await createLibraryItem(item)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const updateLibraryItemThunk = createAsyncThunk(
  'library/updateItem',
  async ({ id, item }, { rejectWithValue }) => {
    try {
      return await updateLibraryItem(id, item)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const deleteLibraryItemThunk = createAsyncThunk(
  'library/deleteItem',
  async (id, { rejectWithValue }) => {
    try {
      return await deleteLibraryItem(id)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const fetchCategoriesThunk = createAsyncThunk(
  'library/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchCategories()
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)