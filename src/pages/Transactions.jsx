import { useState } from 'react'

const exportToCSV = (transactions) => {
  const headers = ['Date', 'Type', 'Category', 'Description', 'Amount']
  const rows = transactions.map(t => [
    new Date(t.date).toLocaleDateString(),
    t.type,
    t.category,
    t.description || '',
    t.amount
  ])
  const csvContent = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}
import { useFinance } from '../context/FinanceContext'

function Transactions() {
  const { transactions, categories, addTransaction, deleteTransaction, updateTransaction, loading } = useFinance()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState('all')
const [search, setSearch] = useState('')
const [startDate, setStartDate] = useState('')
const [endDate, setEndDate] = useState('')
  const [form, setForm] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (editingId) {
      await updateTransaction(editingId, { ...form, amount: parseFloat(form.amount) })
      setEditingId(null)
    } else {
      await addTransaction({
  ...form,
  amount: parseFloat(form.amount),
  isRecurring: form.isRecurring || false,
  recurringFrequency: form.isRecurring ? form.recurringFrequency || 'monthly' : null,
  nextDueDate: form.isRecurring ? form.date : null
})
    }
    setForm({
  type: 'expense',
  amount: '',
  category: '',
  description: '',
  date: new Date().toISOString().split('T')[0],
  isRecurring: false,
  recurringFrequency: 'monthly'
})
  }

  const handleEdit = (t) => {
    setForm({
      type: t.type,
      amount: t.amount,
      category: t.category,
      description: t.description,
      date: new Date(t.date).toISOString().split('T')[0]
    })
    setEditingId(t._id)
    setShowForm(true)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setForm({
      type: 'expense',
      amount: '',
      category: '',
      description: '',
      date: new Date().toISOString().split('T')[0]
    })
  }

  const filtered = transactions.filter(t => {
    if (filter !== 'all' && t.type !== filter) return false
    if (search && !t.category.toLowerCase().includes(search.toLowerCase()) &&
      !t.description?.toLowerCase().includes(search.toLowerCase())) return false
    if (startDate && new Date(t.date) < new Date(startDate)) return false
    if (endDate && new Date(t.date) > new Date(endDate)) return false
    return true
  })

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
    <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Transactions</h2>
        <div className="flex gap-3">
          <button
            onClick={() => exportToCSV(filtered)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            📥 Export CSV
          </button>
          <button
            onClick={() => showForm ? handleCancel() : setShowForm(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            {showForm ? 'Cancel' : '+ Add Transaction'}
          </button>
        </div>
      </div>

      {/* Add/Edit Transaction Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4">
            {editingId ? 'Edit Transaction' : 'New Transaction'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Type</label>
                <select
                  value={form.type}
                  onChange={e => setForm({ ...form, type: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Amount</label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={e => setForm({ ...form, amount: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Category</label>
                <input
                  type="text"
                  value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="e.g. Food, Salary"
                  required
                  list="categories-list"
                />
                <datalist id="categories-list">
                  {categories.map(c => <option key={c._id} value={c.name} />)}
                </datalist>
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Description</label>
              <input
                type="text"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Optional description"
              />
            </div>

            <div className="flex items-center gap-3">
  <input
    type="checkbox"
    id="isRecurring"
    checked={form.isRecurring || false}
    onChange={e => setForm({ ...form, isRecurring: e.target.checked })}
    className="w-4 h-4 accent-indigo-600"
  />
  <label htmlFor="isRecurring" className="text-gray-600">Recurring transaction?</label>
</div>

{form.isRecurring && (
  <div>
    <label className="block text-gray-600 mb-1">Frequency</label>
    <select
      value={form.recurringFrequency || 'monthly'}
      onChange={e => setForm({ ...form, recurringFrequency: e.target.value })}
      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
    >
      <option value="daily">Daily</option>
      <option value="weekly">Weekly</option>
      <option value="monthly">Monthly</option>
      <option value="yearly">Yearly</option>
    </select>
  </div>
)}

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              {editingId ? 'Update Transaction' : 'Add Transaction'}
            </button>
          </form>
        </div>
      )}

      {/* Search and Date Filter */}
      <div className="bg-white rounded-2xl shadow p-4 mb-4 grid grid-cols-1 md:grid-cols-3 gap-3 pt-6">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search by category or description"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <div className="relative pt-4">
          <label className="text-xs text-gray-400 absolute top-0">From</label>
          <input
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="relative pt-4">
          <label className="text-xs text-gray-400 absolute top-0">To</label>
          <input
            type="date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3 mb-4">
        {['all', 'income', 'expense'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-semibold capitalize transition ${
              filter === f
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-2xl shadow p-6">
        {loading ? (
          <p className="text-center text-gray-400 py-4">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-8">No transactions found</p>
        ) : (
          <div className="space-y-3">
            {filtered.map(t => (
              <div key={t._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-700">{t.description || t.category}</p>
                  <p className="text-sm text-gray-400">
  {t.category} • {new Date(t.date).toLocaleDateString()}
  {t.isRecurring && (
    <span className="ml-2 bg-indigo-100 text-indigo-600 text-xs px-2 py-1 rounded-full font-semibold">
      🔄 {t.recurringFrequency || 'recurring'}
    </span>
  )}
</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className={`font-bold text-lg ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleEdit(t)}
                    className="text-indigo-400 hover:text-indigo-600 transition"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteTransaction(t._id)}
                    className="text-red-400 hover:text-red-600 transition"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Transactions