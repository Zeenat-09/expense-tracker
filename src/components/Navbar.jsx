import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()

  const links = [
    { path: '/', label: 'Dashboard' },
    { path: '/transactions', label: 'Transactions' },
    { path: '/categories', label: 'Categories' },
    { path: '/reports', label: 'Reports' },
  ]

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">💰 ExpenseTracker</h1>
        <div className="flex gap-6 items-center">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`hover:text-indigo-200 transition ${
                location.pathname === link.path ? 'font-bold underline' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
          <span className="text-indigo-200">Hi, {user?.name}!</span>
          <button
            onClick={logout}
            className="bg-white text-indigo-600 px-3 py-1 rounded font-semibold hover:bg-indigo-100 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar