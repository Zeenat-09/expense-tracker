import { useFinance } from '../context/FinanceContext'
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from 'recharts'

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899']

function Reports() {
  const { transactions, categories, totalIncome, totalExpenses, balance } = useFinance()

  // Spending by category
  const categoryData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category)
      if (existing) {
        existing.value += t.amount
      } else {
        acc.push({ name: t.category, value: t.amount })
      }
      return acc
    }, [])

  // Monthly data
  const monthlyData = transactions.reduce((acc, t) => {
    const month = new Date(t.date).toLocaleString('default', { month: 'short', year: '2-digit' })
    const existing = acc.find(item => item.month === month)
    if (existing) {
      if (t.type === 'income') existing.income += t.amount
      else existing.expense += t.amount
    } else {
      acc.push({
        month,
        income: t.type === 'income' ? t.amount : 0,
        expense: t.type === 'expense' ? t.amount : 0
      })
    }
    return acc
  }, []).slice(-6)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Reports & Insights</h2>

      {/* Budget Alerts */}
      {categories.filter(c => c.budget).map(c => {
        const spent = transactions
          .filter(t => t.type === 'expense' && t.category === c.name)
          .reduce((sum, t) => sum + t.amount, 0)
        const percentage = (spent / c.budget) * 100
        if (percentage < 50) return null
        return (
          <div key={c._id} className={`p-4 rounded-xl mb-3 flex justify-between items-center ${
            percentage >= 100 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
          }`}>
            <span>
              {percentage >= 100 ? '🚨' : '⚠️'} <strong>{c.name}</strong>
              {percentage >= 100
                ? ` — Over budget! Spent $${spent.toFixed(2)} of $${c.budget}`
                : ` — ${percentage.toFixed(0)}% of budget used ($${spent.toFixed(2)} of $${c.budget})`
              }
            </span>
          </div>
        )
      })}

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">Total Income</p>
          <p className="text-3xl font-bold text-green-500 mt-1">${totalIncome.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">Total Expenses</p>
          <p className="text-3xl font-bold text-red-500 mt-1">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <p className="text-gray-500 text-sm">Net Balance</p>
          <p className={`text-3xl font-bold mt-1 ${balance >= 0 ? 'text-indigo-600' : 'text-red-500'}`}>
            ${balance.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Spending by Category</h3>
          {categoryData.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No expense data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Monthly Overview</h3>
          {monthlyData.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                <Legend />
                <Bar dataKey="income" fill="#22c55e" name="Income" />
                <Bar dataKey="expense" fill="#ef4444" name="Expense" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  )
}

export default Reports