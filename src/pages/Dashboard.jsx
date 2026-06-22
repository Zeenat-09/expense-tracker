import { useFinance } from '../context/FinanceContext'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

function Dashboard() {
  const { balance, totalIncome, totalExpenses, transactions, loading } = useFinance()
  const { user } = useAuth()

  const recentTransactions = transactions.slice(0, 5)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Welcome back, {user?.name}! 👋
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-indigo-500">
          <p className="text-gray-500 text-sm">Total Balance</p>
          <p className={`text-3xl font-bold mt-1 ${balance >= 0 ? 'text-indigo-600' : 'text-red-500'}`}>
            ${balance.toFixed(2)}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-green-500">
          <p className="text-gray-500 text-sm">Total Income</p>
          <p className="text-3xl font-bold mt-1 text-green-600">${totalIncome.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border-l-4 border-red-500">
          <p className="text-gray-500 text-sm">Total Expenses</p>
          <p className="text-3xl font-bold mt-1 text-red-500">${totalExpenses.toFixed(2)}</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Recent Transactions</h3>
          <Link to="/transactions" className="text-indigo-600 hover:underline text-sm">
            View All
          </Link>
        </div>
        {loading ? (
          <p className="text-gray-400 text-center py-4">Loading...</p>
        ) : recentTransactions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400 mb-3">No transactions yet</p>
            <Link
              to="/transactions"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Add your first transaction
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentTransactions.map(t => (
              <div key={t._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-700">{t.description || t.category}</p>
                  <p className="text-sm text-gray-400">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                </div>
                <p className={`font-bold text-lg ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                  {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard