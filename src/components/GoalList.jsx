import React from 'react'
import GoalCard from './GoalCard'

const GoalList = ({ goals, onEdit, onDelete, onAddDeposit }) => {
  if (goals.length === 0) {
    return (
      <div className="loading">
        <p>No goals yet. Add your first goal to get started!</p>
      </div>
    )
  }

  return (
    <div className="goals-grid">
      {goals.map(goal => (
        <GoalCard
          key={goal.id}
          goal={goal}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddDeposit={onAddDeposit}
        />
      ))}
    </div>
  )
}

export default GoalList
