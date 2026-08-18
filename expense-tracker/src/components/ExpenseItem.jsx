function ExpenseItem({
  expense,
  onDelete,
  onEdit
}) {

  return (
    <div className="expense-item">

      <div>
        <h3>{expense.title}</h3>

        <p>
          {expense.category} • {expense.date}
        </p>
      </div>

      <div className="expense-right">

        <strong>
          ₹{expense.amount}
        </strong>

        <div>

          <button
            className="edit-btn"
            onClick={() => onEdit(expense)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(expense.id)}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default ExpenseItem;