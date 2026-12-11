import React, { useState } from "react";
import Summary from "./components/Summary";
import ExpenseList from "./components/expenselist";
import AddExpense from "./components/addexpense";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: "Groceries",
      amount: -50,
      date: "",
    },
    {
      id: 2,
      title: "Salary",
      amount: 2300,
      date: "",
    },
    {
      id: 3,
      title: "Phone",
      amount: -1000,
      date: "",
    },
  ]);

  // Add Transaction
  const addTransaction = (title, amount, type, date) => {
    const newTransaction = {
      id: Date.now(),
      title: title,
      amount:
        type === "income"
          ? Number(amount)
          : -Number(amount),
      date: date,
    };

    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction,
    ]);
  };

  // Delete Transaction
  const handleDelete = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter(
        (transaction) => transaction.id !== id
      )
    );
  };

  return (
    <div className="app">
      <div className="container">

        <h1>Expense Tracker</h1>

        {/* Balance, Income and Expense */}
        <Summary transactions={transactions} />

        {/* Transaction History */}
        <ExpenseList
          transactions={transactions}
          onDelete={handleDelete}
        />

        {/* Add Transaction Form */}
        <AddExpense onAdd={addTransaction} />

      </div>
    </div>
  );
}

export default App;