import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'

function Categories() {
  const { categories, addCategory, deleteCategory } = useFinance()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    name: '',
    color: '#6366f1',
    icon: '💰',
    budget: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await addCategory({
      ...form,
      budget: form.budget ? parseFloat(form.budget) : null
    })
    setForm({ name: '', color: '#6366f1', icon: '💰', budget: '' })
    setShowForm(false)
  }

  const defaultCategories = [
    { icon: '🍔', name: 'Food' },
    { icon: '🚗', name: 'Transport' },
    { icon: '🏠', name: 'Housing' },
    { icon: '💊', name: 'Health' },
    { icon: '🎮', name: 'Entertainment' },
    { icon: '👔', name: 'Clothing' },
    { icon: '📚', name: 'Education' },
    { icon: '💼', name: 'Salary' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Categories</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {showForm ? 'Cancel' : '+ Add Category'}
        </button>
      </div>

      {/* Add Category Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4">New Category</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="e.g. Food"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Icon</label>
                <input
                  type="text"
                  value={form.icon}
                  onChange={e => setForm({ ...form, icon: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="Emoji icon"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Color</label>
                <input
                  type="color"
                  value={form.color}
                  onChange={e => setForm({ ...form, color: e.target.value })}
                  className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Monthly Budget (optional)</label>
                <input
                  type="number"
                  value={form.budget}
                  onChange={e => setForm({ ...form, budget: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="0.00"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Add Category
            </button>
          </form>
        </div>
      )}

      {/* Default Suggestions */}
      {categories.length === 0 && (
        <div className="bg-indigo-50 rounded-2xl p-6 mb-6">
          <p className="text-indigo-700 font-semibold mb-3">Quick add common categories:</p>
          <div className="flex flex-wrap gap-2">
            {defaultCategories.map(c => (
              <button
                key={c.name}
                onClick={() => addCategory({ name: c.name, icon: c.icon, color: '#6366f1', budget: null })}
                className="bg-white border border-indigo-200 text-indigo-700 px-3 py-1 rounded-full hover:bg-indigo-100 transition"
              >
                {c.icon} {c.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Categories List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.length === 0 ? (
          <p className="text-gray-400 col-span-2 text-center py-8">No categories yet</p>
        ) : (
          categories.map(c => (
            <div key={c._id} className="bg-white rounded-2xl shadow p-5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                  style={{ backgroundColor: c.color + '22' }}
                >
                  {c.icon}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{c.name}</p>
                  {c.budget && (
                    <p className="text-sm text-gray-400">Budget: ${c.budget}/month</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => deleteCategory(c._id)}
                className="text-red-400 hover:text-red-600 transition"
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Categories