import { useMemo } from "react";

function Summary({ expenses }) {

  const total = useMemo(() => {

    return expenses.reduce(
      (sum, expense) =>
        sum + Number(expense.amount),
      0
    );

  }, [expenses]);

  const foodExpenses = useMemo(() => {

    return expenses
      .filter(
        (expense) =>
          expense.category === "Food"
      )
      .reduce(
        (sum, expense) =>
          sum + Number(expense.amount),
        0
      );

  }, [expenses]);

  return (
    <div className="summary">

      <div className="summary-card">

        <h3>Total Expenses</h3>

        <p>₹{total}</p>

      </div>

      <div className="summary-card">

        <h3>Food</h3>

        <p>₹{foodExpenses}</p>

      </div>

      <div className="summary-card">

        <h3>Transactions</h3>

        <p>{expenses.length}</p>

      </div>

    </div>
  );
}

export default Summary;