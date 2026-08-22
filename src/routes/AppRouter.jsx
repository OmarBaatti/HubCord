import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import LibraryListPage from '../pages/LibraryListPage.jsx'
import LibraryDetailPage from '../pages/LibraryDetailPage.jsx'
import ForumListPage from '../pages/ForumListPage.jsx'
import ForumThreadPage from '../pages/ForumThreadPage.jsx'
import DashboardPage from '../pages/DashboardPage.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/library" element={<LibraryListPage />} />
      <Route path="/library/:id" element={<LibraryDetailPage />} />
      <Route path="/forum" element={<ForumListPage />} />
      <Route path="/forum/:id" element={<ForumThreadPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRouter