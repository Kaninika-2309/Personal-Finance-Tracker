import React from "react";

function IncomeExpense({ transactions }) {
  const amounts = transactions.map(t => t.amount);

  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter(item => item < 0)
    .reduce((acc, item) => acc + item, 0);

  return (
    <div className="summary">
      <div className="income-box">
        <h4>Income</h4>
        <p>₹{income}</p>
      </div>

      <div className="expense-box">
        <h4>Expense</h4>
        <p>₹{Math.abs(expense)}</p>
      </div>
    </div>
  );
}

export default IncomeExpense;