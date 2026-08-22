import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from '../features/auth/ProtectedRoute.jsx'

import HomePage from '../pages/HomePage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

import LibraryListPage from '../pages/library/LibraryListPage.jsx'
import LibraryDetailPage from '../pages/library/LibraryDetailPage.jsx'

import ForumListPage from '../pages/forum/ForumListPage.jsx'
import ForumThreadPage from '../pages/forum/ForumThreadPage.jsx'
import ForumNewThreadPage from '../pages/forum/ForumNewThreadPage.jsx'
import ForumEditThreadPage from '../pages/forum/ForumEditThreadPage.jsx'

import DashboardLayout from '../pages/dashboard/DashboardLayout.jsx'
import DashboardPage from '../pages/dashboard/DashboardPage.jsx'
import DashboardLibraryListPage from '../pages/dashboard/DashboardLibraryListPage.jsx'
import DashboardLibraryCreatePage from '../pages/dashboard/DashboardLibraryCreatePage.jsx'
import DashboardLibraryEditPage from '../pages/dashboard/DashboardLibraryEditPage.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route path="/library" element={<LibraryListPage />} />
      <Route path="/library/:id" element={<LibraryDetailPage />} />

      <Route path="/forum" element={<ForumListPage />} />
      <Route path="/forum/:id" element={<ForumThreadPage />} />

      <Route element={<ProtectedRoute allowedRoles={['member', 'staff']} />}>
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/forum/new" element={<ForumNewThreadPage />} />
        <Route path="/forum/:id/edit" element={<ForumEditThreadPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['staff']} />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="library" element={<DashboardLibraryListPage />} />
          <Route path="library/new" element={<DashboardLibraryCreatePage />} />
          <Route path="library/:id/edit" element={<DashboardLibraryEditPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRouter