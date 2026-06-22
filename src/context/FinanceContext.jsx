import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from './AuthContext'

const FinanceContext = createContext()

export const useFinance = () => useContext(FinanceContext)

const API = 'http://localhost:5000/api'

export const FinanceProvider = ({ children }) => {
  const { token } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (token) {
      fetchTransactions()
      fetchCategories()
    }
  }, [token])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${API}/transactions`)
      setTransactions(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const addTransaction = async (data) => {
    const res = await axios.post(`${API}/transactions`, data)
    setTransactions([res.data, ...transactions])
  }

  const deleteTransaction = async (id) => {
    await axios.delete(`${API}/transactions/${id}`)
    setTransactions(transactions.filter(t => t._id !== id))
  }

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API}/categories`)
      setCategories(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const addCategory = async (data) => {
    const res = await axios.post(`${API}/categories`, data)
    setCategories([...categories, res.data])
  }

  const deleteCategory = async (id) => {
    await axios.delete(`${API}/categories/${id}`)
    setCategories(categories.filter(c => c._id !== id))
  }

  // Summary calculations
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpenses

  return (
    <FinanceContext.Provider value={{
      transactions, categories, loading,
      addTransaction, deleteTransaction,
      fetchTransactions, addCategory,
      deleteCategory, fetchCategories,
      totalIncome, totalExpenses, balance
    }}>
      {children}
    </FinanceContext.Provider>
  )
}