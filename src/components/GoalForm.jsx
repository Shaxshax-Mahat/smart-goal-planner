import React, { useState, useEffect } from 'react'

const GoalForm = ({ goal, onSubmit, onCancel }) => {
  const [name, setName] = useState('')
  const [targetAmount, setTargetAmount] = useState('')
  const [category, setCategory] = useState('')
  const [deadline, setDeadline] = useState('')

  useEffect(() => {
    if (goal) {
      setName(goal.name)
      setTargetAmount(goal.targetAmount)
      setCategory(goal.category)
      setDeadline(goal.deadline)
    }
  }, [goal])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !targetAmount || !category || !deadline) {
      alert('Please fill in all fields')
      return
    }
    onSubmit({
      id: goal ? goal.id : undefined,
      name,
      targetAmount: Number(targetAmount),
      category,
      deadline,
      savedAmount: goal ? goal.savedAmount : 0,
      createdAt: goal ? goal.createdAt : new Date().toISOString().split('T')[0]
    })
  }

  return (
    <div className="form-container">
      <h3>{goal ? 'Edit Goal' : 'Add New Goal'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Goal Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Travel Fund"
          />
        </div>

        <div className="form-group">
          <label htmlFor="targetAmount">Target Amount (Ksh)</label>
          <input
            type="number"
            id="targetAmount"
            value={targetAmount}
            onChange={e => setTargetAmount(e.target.value)}
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            value={category}
            onChange={e => setCategory(e.target.value)}
            placeholder="e.g. Travel, Emergency"
          />
        </div>

        <div className="form-group">
          <label htmlFor="deadline">Deadline</label>
          <input
            type="date"
            id="deadline"
            value={deadline}
            onChange={e => setDeadline(e.target.value)}
          />
        </div>

        <div>
          <button type="submit" className="btn btn-success">
            {goal ? 'Update Goal' : 'Add Goal'}
          </button>
          <button type="button" className="btn btn-danger" onClick={onCancel} style={{ marginLeft: '10px' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default GoalForm
