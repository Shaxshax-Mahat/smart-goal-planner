import React from 'react'

const Overview = ({ goals }) => {
  const totalGoals = goals.length
  const totalSaved = goals.reduce((sum, goal) => sum + goal.savedAmount, 0)
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0)
  const completedGoals = goals.filter(goal => goal.savedAmount >= goal.targetAmount).length
  const overdueGoals = goals.filter(goal => {
    const deadlineDate = new Date(goal.deadline)
    const today = new Date()
    return goal.savedAmount < goal.targetAmount && deadlineDate < today
  }).length
  const warningGoals = goals.filter(goal => {
    const deadlineDate = new Date(goal.deadline)
    const today = new Date()
    const daysRemaining = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24))
    return goal.savedAmount < goal.targetAmount && daysRemaining <= 30 && daysRemaining > 0
  }).length

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      currencyDisplay: 'narrowSymbol'
    }).format(amount)
  }

  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0

  return (
    <div className="dashboard">
      <div className="overview-card">
        <h3>Financial Overview</h3>
        <div className="stats">
          <div className="stat-item">
            <h4>{totalGoals}</h4>
            <p>Total Goals</p>
          </div>
          <div className="stat-item">
            <h4>{formatCurrency(totalSaved)}</h4>
            <p>Total Saved</p>
          </div>
          <div className="stat-item">
            <h4>{formatCurrency(totalTarget)}</h4>
            <p>Total Target</p>
          </div>
          <div className="stat-item">
            <h4>{overallProgress.toFixed(1)}%</h4>
            <p>Overall Progress</p>
          </div>
        </div>
      </div>

      <div className="overview-card">
        <h3>Goal Status</h3>
        <div className="stats">
          <div className="stat-item status-completed" title="Goals that have met or exceeded their target amount">
            <h4>{completedGoals}</h4>
            <p>Completed</p>
          </div>
          <div className="stat-item status-warning" title="Goals with deadlines within 30 days that need attention">
            <h4>{warningGoals}</h4>
            <p>Needs Attention</p>
          </div>
          <div className="stat-item status-overdue" title="Goals with deadlines passed without completion">
            <h4>{overdueGoals}</h4>
            <p>Overdue</p>
          </div>
          <div className="stat-item status-ontrack" title="Goals that are on track to meet their deadlines">
            <h4>{totalGoals - completedGoals - warningGoals - overdueGoals}</h4>
            <p>On Track</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Overview
