import { NavLink } from 'react-router-dom'

function DashboardSidebar() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg text-sm ${
      isActive ? 'bg-primary text-primary-content font-medium' : 'hover:bg-base-200'
    }`

  return (
    <aside className="w-full md:w-56 shrink-0">
      <nav className="flex md:flex-col gap-1 md:sticky md:top-6">
        <NavLink to="/dashboard" end className={linkClass}>
          Overview
        </NavLink>
        <NavLink to="/dashboard/library" className={linkClass}>
          Library
        </NavLink>
      </nav>
    </aside>
  )
}

export default DashboardSidebar