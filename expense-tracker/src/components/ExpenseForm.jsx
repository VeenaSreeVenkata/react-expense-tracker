import { useEffect, useRef, useState } from "react";

function ExpenseForm({
  onAddExpense,
  editingExpense,
  onUpdateExpense
}) {

  const titleRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: ""
  });

  useEffect(() => {
    titleRef.current.focus();
  }, []);

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        date: editingExpense.date
      });

      titleRef.current.focus();
    }
  }, [editingExpense]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.title ||
      !formData.amount ||
      !formData.date
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editingExpense) {

      onUpdateExpense({
        ...editingExpense,
        ...formData,
        amount: Number(formData.amount)
      });

    } else {

      onAddExpense({
        id: Date.now(),
        ...formData,
        amount: Number(formData.amount)
      });

    }

    setFormData({
      title: "",
      amount: "",
      category: "Food",
      date: ""
    });

    titleRef.current.focus();
  };

  return (
    <div className="form-container">

      <h2>
        {editingExpense
          ? "Edit Expense"
          : "Add Expense"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          ref={titleRef}
          type="text"
          name="title"
          placeholder="Expense title"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">
            Entertainment
          </option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <button type="submit">
          {editingExpense
            ? "Update Expense"
            : "Add Expense"}
        </button>

      </form>

    </div>
  );
}

export default ExpenseForm;