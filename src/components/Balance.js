import React from "react";

function Balance({ transactions }) {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0);

  return <h3>Balance: ₹{total}</h3>;
}

export default Balance;