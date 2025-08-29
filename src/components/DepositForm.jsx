import React, { useState } from 'react'

const DepositForm = ({ goal, onSubmit, onCancel }) => {
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!amount || amount <= 0) {
      setError('Please enter a valid amount')
      return
    }

    const remainingAmount = goal.targetAmount - goal.savedAmount
    if (parseFloat(amount) > remainingAmount) {
      setError(`Amount cannot exceed remaining target of Ksh ${remainingAmount.toFixed(2)}`)
      return
    }

    setError('')
    onSubmit(goal.id, amount)
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      currencyDisplay: 'narrowSymbol'
    }).format(amount)
  }

  return (
    <div className="form-container">
      <h3>Add Deposit to "{goal.name}"</h3>
      <div className="goal-details" style={{ marginBottom: '20px' }}>
        <div className="goal-detail">
          <strong>Current Saved:</strong>
          <span>{formatCurrency(goal.savedAmount)}</span>
        </div>
        <div className="goal-detail">
          <strong>Target:</strong>
          <span>{formatCurrency(goal.targetAmount)}</span>
        </div>
        <div className="goal-detail">
          <strong>Remaining:</strong>
          <span>{formatCurrency(goal.targetAmount - goal.savedAmount)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="depositAmount">Deposit Amount (Ksh)</label>
          <input
            type="number"
            id="depositAmount"
            value={amount}
            onChange={e => {
              setAmount(e.target.value)
              setError('')
            }}
            min="0.01"
            step="0.01"
            placeholder="Enter amount to deposit"
          />
          {error && <p className="warning-text" style={{ marginTop: '5px' }}>{error}</p>}
        </div>

        <div>
          <button type="submit" className="btn btn-success">
            Add Deposit
          </button>
          <button type="button" className="btn btn-danger" onClick={onCancel} style={{ marginLeft: '10px' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default DepositForm
