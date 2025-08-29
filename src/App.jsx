import React, { useState, useEffect } from 'react'
import axios from 'axios'
import GoalList from './components/GoalList'
import GoalForm from './components/GoalForm'
import DepositForm from './components/DepositForm'
import Overview from './components/Overview'
import './index.css'

function App() {
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showGoalForm, setShowGoalForm] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)
  const [showDepositForm, setShowDepositForm] = useState(false)
  const [selectedGoalForDeposit, setSelectedGoalForDeposit] = useState(null)
  const [filterStatus, setFilterStatus] = useState(null) // new filter state

  useEffect(() => {
    fetchGoals()
  }, [])

  const fetchGoals = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/goals')
      setGoals(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch goals. Make sure json-server is running on port 3000.')
      console.error('Error fetching goals:', err)
    } finally {
      setLoading(false)
    }
  }

  const addGoal = async (goalData) => {
    try {
      const response = await axios.post('/goals', {
        ...goalData,
        savedAmount: 0,
        createdAt: new Date().toISOString().split('T')[0]
      })
      setGoals([...goals, response.data])
      setShowGoalForm(false)
    } catch (err) {
      setError('Failed to add goal')
      console.error('Error adding goal:', err)
    }
  }

  const updateGoal = async (goalId, goalData) => {
    try {
      const response = await axios.put(`/goals/${goalId}`, goalData)
      setGoals(goals.map(goal => goal.id === goalId ? response.data : goal))
      setEditingGoal(null)
    } catch (err) {
      setError('Failed to update goal')
      console.error('Error updating goal:', err)
    }
  }

  const deleteGoal = async (goalId) => {
    try {
      await axios.delete(`/goals/${goalId}`)
      setGoals(goals.filter(goal => goal.id !== goalId))
    } catch (err) {
      setError('Failed to delete goal')
      console.error('Error deleting goal:', err)
    }
  }

  const addDeposit = async (goalId, amount) => {
    try {
      const goal = goals.find(g => g.id === goalId)
      const updatedAmount = goal.savedAmount + parseFloat(amount)
      const response = await axios.patch(`/goals/${goalId}`, {
        savedAmount: updatedAmount
      })
      setGoals(goals.map(g => g.id === goalId ? response.data : g))
      setShowDepositForm(false)
      setSelectedGoalForDeposit(null)
    } catch (err) {
      setError('Failed to add deposit')
      console.error('Error adding deposit:', err)
    }
  }

  const handleEditGoal = (goal) => {
    setEditingGoal(goal)
    setShowGoalForm(true)
  }

  const handleAddDeposit = (goal) => {
    setSelectedGoalForDeposit(goal)
    setShowDepositForm(true)
  }

  const cancelForm = () => {
    setShowGoalForm(false)
    setEditingGoal(null)
    setShowDepositForm(false)
    setSelectedGoalForDeposit(null)
  }

  // Filter goals based on filterStatus
const filteredGoals = React.useMemo(() => {
    if (!filterStatus) return goals

    const today = new Date()

    switch (filterStatus) {
      case 'completed':
        return goals.filter(goal => goal.savedAmount >= goal.targetAmount)
      case 'overdue':
        return goals.filter(goal => {
          const deadlineDate = new Date(goal.deadline)
          return goal.savedAmount < goal.targetAmount && deadlineDate < today
        })
      case 'warning':
        return goals.filter(goal => {
          const deadlineDate = new Date(goal.deadline)
          const daysRemaining = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24))
          return goal.savedAmount < goal.targetAmount && daysRemaining <= 30 && daysRemaining > 0
        })
      case 'ontrack':
        return goals.filter(goal => {
          const deadlineDate = new Date(goal.deadline)
          const daysRemaining = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24))
          return goal.savedAmount < goal.targetAmount && daysRemaining > 30
        })
      default:
        return goals
    }
  }, [filterStatus, goals])

  return (
    <div className="container">
      <header className="header">
        <h1>Smart Goal Planner</h1>
        <p>Manage your financial goals and track your progress</p>
      </header>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <Overview goals={goals} onFilterChange={setFilterStatus} selectedFilter={filterStatus} />

      <div className="goals-section">
        <div className="section-header">
          <h2>Your Goals</h2>
          <button 
            className="btn btn-primary"
            onClick={() => setShowGoalForm(true)}
          >
            Add New Goal
          </button>
          {filterStatus && (
            <button
              className="btn btn-secondary"
              onClick={() => setFilterStatus(null)}
              style={{ marginLeft: '10px' }}
            >
              Clear Filter
            </button>
          )}
        </div>

        {(showGoalForm || editingGoal) && (
          <GoalForm
            goal={editingGoal}
            onSubmit={editingGoal ? (goalData) => updateGoal(editingGoal.id, goalData) : addGoal}
            onCancel={cancelForm}
          />
        )}

        {showDepositForm && selectedGoalForDeposit && (
          <DepositForm
            goal={selectedGoalForDeposit}
            onSubmit={addDeposit}
            onCancel={cancelForm}
          />
        )}

        <GoalList
          goals={filteredGoals}
          onEdit={handleEditGoal}
          onDelete={deleteGoal}
          onAddDeposit={handleAddDeposit}
        />
      </div>
    </div>
  )
}

export default App

