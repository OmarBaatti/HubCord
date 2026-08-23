import { useEffect } from 'react'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import AppRouter from './routes/AppRouter.jsx'
import { useAppDispatch } from './app/hooks.js'
import { fetchAllUsersThunk } from './features/users/usersThunks.js'

function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchAllUsersThunk())
  }, [dispatch])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AppRouter />
      </main>
      <Footer />
    </div>
  )
}

export default App