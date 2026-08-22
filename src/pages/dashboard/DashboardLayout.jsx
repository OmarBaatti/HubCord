import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useAppDispatch } from '../../app/hooks.js'
import { fetchCategoriesThunk } from '../../features/library/libraryThunks.js'
import DashboardSidebar from '../../components/layout/DashboardSidebar.jsx'

function DashboardLayout() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchCategoriesThunk())
  }, [dispatch])

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
      <DashboardSidebar />
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  )
}

export default DashboardLayout