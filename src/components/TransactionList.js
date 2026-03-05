import React from "react";

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <ul>
      {transactions.map(t => (
        <li
          key={t.id}
          style={{
            color: t.amount < 0 ? "red" : "green",
            display: "flex",
            justifyContent: "space-between",
            margin: "8px 0"
          }}
        >
          <span>
            {t.text} ₹{t.amount > 0 ? `+${t.amount}` : t.amount}
          </span>

          <button onClick={() => deleteTransaction(t.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TransactionList;