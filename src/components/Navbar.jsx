import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { path: '/', label: 'Dashboard' },
    { path: '/transactions', label: 'Transactions' },
    { path: '/categories', label: 'Categories' },
    { path: '/reports', label: 'Reports' },
    {path: '/goals', label: 'Goals'},
    { path: '/profile', label: 'Profile' },
  ]

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">💰 ExpenseTracker</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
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
          <button
            onClick={logout}
            className="bg-white text-indigo-600 px-3 py-1 rounded font-semibold hover:bg-indigo-100 transition"
          >
            Logout
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-indigo-700 px-4 py-3 flex flex-col gap-3">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`hover:text-indigo-200 transition ${
                location.pathname === link.path ? 'font-bold underline' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={logout}
            className="bg-white text-indigo-600 px-3 py-1 rounded font-semibold hover:bg-indigo-100 transition w-full"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar