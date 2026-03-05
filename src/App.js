import React, { useState, useEffect } from "react";
import Balance from "./components/Balance";
import IncomeExpense from "./components/IncomeExpense";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="container">
      <h2>Personal Finance Tracker</h2>
      <Balance transactions={transactions} />
      <IncomeExpense transactions={transactions} />
      <TransactionForm addTransaction={addTransaction} />
      <TransactionList 
        transactions={transactions} 
        deleteTransaction={deleteTransaction} 
      />
    </div>
  );
}

export default App;