import React from 'react'

const GoalCard = ({ goal, onEdit, onDelete, onAddDeposit }) => {
  const progressPercentage = (goal.savedAmount / goal.targetAmount) * 100
  const remainingAmount = goal.targetAmount - goal.savedAmount
  const isCompleted = goal.savedAmount >= goal.targetAmount
  
  // Calculate days remaining
  const deadlineDate = new Date(goal.deadline)
  const today = new Date()
  const daysRemaining = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24))
  
  // Determine card status
  let cardStatus = ''
  let statusBadge = null
  
  if (isCompleted) {
    cardStatus = 'completed'
    statusBadge = <span className="completed-badge">Completed</span>
  } else if (daysRemaining < 0) {
    cardStatus = 'overdue'
    statusBadge = <span className="overdue-badge">Overdue</span>
  } else if (daysRemaining <= 30) {
    cardStatus = 'warning'
    statusBadge = <span className="warning-badge">{daysRemaining} days left</span>
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      currencyDisplay: 'narrowSymbol'
    }).format(amount)
  }

  return (
    <div className={`goal-card ${cardStatus}`}>
      <div className="goal-header">
        <div>
          <h3 className="goal-title">{goal.name}</h3>
          <span className="goal-category">{goal.category}</span>
        </div>
        {statusBadge}
      </div>

      <div className="goal-progress">
        <div className="progress-bar">
          <div 
            className={`progress-fill ${isCompleted ? 'completed' : ''}`}
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          />
        </div>
        <div className="progress-text">
          <span>{formatCurrency(goal.savedAmount)} saved</span>
          <span>{formatCurrency(goal.targetAmount)} target</span>
        </div>
      </div>

      <div className="goal-details">
        <div className="goal-detail">
          <strong>Progress:</strong>
          <span>{progressPercentage.toFixed(1)}%</span>
        </div>
        <div className="goal-detail">
          <strong>Remaining:</strong>
          <span>{formatCurrency(remainingAmount)}</span>
        </div>
        <div className="goal-detail">
          <strong>Deadline:</strong>
          <span>{new Date(goal.deadline).toLocaleDateString()}</span>
        </div>
        <div className="goal-detail">
          <strong>Days left:</strong>
          <span className={daysRemaining <= 30 && !isCompleted ? 'warning-text' : ''}>
            {daysRemaining > 0 ? daysRemaining : 'Overdue'}
          </span>
        </div>
        <div className="goal-detail">
          <strong>Created:</strong>
          <span>{new Date(goal.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="goal-actions">
        <button 
          className="btn btn-sm btn-primary"
          onClick={() => onAddDeposit(goal)}
        >
          Add Deposit
        </button>
        <button 
          className="btn btn-sm"
          onClick={() => onEdit(goal)}
        >
          Edit
        </button>
        <button 
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(goal.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default GoalCard
