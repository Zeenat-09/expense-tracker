import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'

function Goals() {
  const { goals, addGoal, addMoneyToGoal, deleteGoal } = useFinance()
  const [showForm, setShowForm] = useState(false)
  const [addingMoneyId, setAddingMoneyId] = useState(null)
  const [moneyAmount, setMoneyAmount] = useState('')
  const [form, setForm] = useState({
    name: '',
    targetAmount: '',
    deadline: '',
    icon: '🎯',
    color: '#6366f1'
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await addGoal({
      ...form,
      targetAmount: parseFloat(form.targetAmount)
    })
    setForm({ name: '', targetAmount: '', deadline: '', icon: '🎯', color: '#6366f1' })
    setShowForm(false)
  }

  const handleAddMoney = async (id) => {
    if (!moneyAmount) return
    await addMoneyToGoal(id, parseFloat(moneyAmount))
    setMoneyAmount('')
    setAddingMoneyId(null)
  }

  const quickIcons = ['🎯', '🚗', '🏠', '✈️', '💻', '📱', '🎓', '💍', '🏖️', '💰']

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Savings Goals</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {showForm ? 'Cancel' : '+ Add Goal'}
        </button>
      </div>

      {/* Add Goal Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4">New Savings Goal</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Goal Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="e.g. Buy a Car"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Target Amount</label>
                <input
                  type="number"
                  value={form.targetAmount}
                  onChange={e => setForm({ ...form, targetAmount: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Deadline (optional)</label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={e => setForm({ ...form, deadline: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Color</label>
                <input
                  type="color"
                  value={form.color}
                  onChange={e => setForm({ ...form, color: e.target.value })}
                  className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-600 mb-2">Icon</label>
              <div className="flex gap-2 flex-wrap">
                {quickIcons.map(icon => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setForm({ ...form, icon })}
                    className={`text-2xl p-2 rounded-lg transition ${
                      form.icon === icon ? 'bg-indigo-100 border-2 border-indigo-400' : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Create Goal
            </button>
          </form>
        </div>
      )}

      {/* Goals List */}
      {goals.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-12 text-center">
          <p className="text-5xl mb-4">🎯</p>
          <p className="text-gray-500 text-lg">No savings goals yet</p>
          <p className="text-gray-400 mt-1">Create your first goal to start saving!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goals.map(goal => {
            const percentage = Math.min((goal.savedAmount / goal.targetAmount) * 100, 100)
            const remaining = goal.targetAmount - goal.savedAmount
            const daysLeft = goal.deadline
              ? Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24))
              : null

            return (
              <div key={goal._id} className={`bg-white rounded-2xl shadow p-6 ${goal.completed ? 'border-2 border-green-400' : ''}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{goal.icon}</span>
                    <div>
                      <h3 className="font-bold text-gray-800">{goal.name}</h3>
                      {daysLeft !== null && (
                        <p className={`text-xs ${daysLeft < 30 ? 'text-red-500' : 'text-gray-400'}`}>
                          {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed!'}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteGoal(goal._id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    🗑️
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">${goal.savedAmount.toFixed(2)} saved</span>
                    <span className="text-gray-600">${goal.targetAmount.toFixed(2)} goal</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="h-4 rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: goal.completed ? '#22c55e' : goal.color
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-xs mt-1">
                    <span style={{ color: goal.color }} className="font-semibold">{percentage.toFixed(0)}% complete</span>
                    {!goal.completed && <span className="text-gray-400">${remaining.toFixed(2)} remaining</span>}
                  </div>
                </div>

                {/* Completed Badge */}
                {goal.completed ? (
                  <div className="bg-green-100 text-green-600 text-center py-2 rounded-lg font-semibold">
                    🎉 Goal Achieved!
                  </div>
                ) : (
                  <div>
                    {addingMoneyId === goal._id ? (
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={moneyAmount}
                          onChange={e => setMoneyAmount(e.target.value)}
                          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                          placeholder="Amount to add"
                        />
                        <button
                          onClick={() => handleAddMoney(goal._id)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                          Add
                        </button>
                        <button
                          onClick={() => setAddingMoneyId(null)}
                          className="bg-gray-200 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setAddingMoneyId(goal._id)}
                        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
                      >
                        + Add Money
                      </button>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Goals