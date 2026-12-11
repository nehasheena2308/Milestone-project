import React from "react";

function ExpenseList({ transactions, onDelete }) {
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (confirmDelete) {
      onDelete(id);
    }
  };

  return (
    <div className="history-section">
      <h2 className="section-title">History</h2>

      <div className="purple-line"></div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <h3>No Transactions Yet!</h3>
          <p>
            Your transaction history is empty.
            Add your first income or expense.
          </p>
        </div>
      ) : (
        transactions.map((transaction) => (
          <div
            className={`transaction ${
              transaction.amount > 0
                ? "income-border"
                : "expense-border"
            }`}
            key={transaction.id}
          >
            <div className="transaction-info">
              <span className="transaction-title">
                {transaction.title}
              </span>

              <small className="transaction-date">
                {transaction.date
                  ? new Date(
                      transaction.date + "T00:00:00"
                    ).toLocaleDateString("en-IN")
                  : "No date"}
              </small>
            </div>

            <span className="transaction-amount">
              {transaction.amount > 0 ? "+" : "-"}
              $
              {Math.abs(transaction.amount).toLocaleString(
                "en-US",
                { minimumFractionDigits: 2 }
              )}
            </span>

            <button
              className="delete-btn"
              type="button"
              onClick={() => handleDelete(transaction.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;