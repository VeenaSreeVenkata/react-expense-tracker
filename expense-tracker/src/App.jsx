import {
  useCallback,
  useEffect,
  useState
} from "react";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";

function App() {

  const [expenses, setExpenses] = useState([]);

  const [editingExpense, setEditingExpense] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  // ==========================================
  // GET - Fetch expenses from Mock API
  // ==========================================

  useEffect(() => {

    const fetchExpenses = async () => {

      try {

        setLoading(true);

        const response =
          await fetch(
            "http://localhost:3000/expenses"
          );

        if (!response.ok) {
          throw new Error(
            "Failed to fetch expenses"
          );
        }

        const data =
          await response.json();

        setExpenses(data);

        setError("");

      } catch (error) {

        console.error(error);

        setError(
          "Unable to load expenses."
        );

      } finally {

        setLoading(false);

      }

    };

    fetchExpenses();

  }, []);


  // ==========================================
  // POST - Add expense
  // ==========================================

  const addExpense = useCallback(
    async (newExpense) => {

      try {

        const response =
          await fetch(
            "http://localhost:3000/expenses",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body: JSON.stringify(
                newExpense
              )
            }
          );

        if (!response.ok) {
          throw new Error(
            "Failed to add expense"
          );
        }

        const savedExpense =
          await response.json();

        setExpenses(
          (previousExpenses) => [
            savedExpense,
            ...previousExpenses
          ]
        );

      } catch (error) {

        console.error(error);

        alert(
          "Unable to add expense"
        );

      }

    },
    []
  );


  // ==========================================
  // DELETE - Delete expense
  // ==========================================

  const deleteExpense = useCallback(
    async (id) => {

      try {

        const response =
          await fetch(
            `http://localhost:3000/expenses/${id}`,
            {
              method: "DELETE"
            }
          );

        if (!response.ok) {
          throw new Error(
            "Failed to delete expense"
          );
        }

        setExpenses(
          (previousExpenses) =>
            previousExpenses.filter(
              (expense) =>
                expense.id !== id
            )
        );

      } catch (error) {

        console.error(error);

        alert(
          "Unable to delete expense"
        );

      }

    },
    []
  );


  // ==========================================
  // EDIT - Select expense
  // ==========================================

  const editExpense = useCallback(
    (expense) => {

      setEditingExpense(expense);

    },
    []
  );


  // ==========================================
  // PUT - Update expense
  // ==========================================

  const updateExpense = useCallback(
    async (updatedExpense) => {

      try {

        const response =
          await fetch(
            `http://localhost:3000/expenses/${updatedExpense.id}`,
            {
              method: "PUT",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body: JSON.stringify(
                updatedExpense
              )
            }
          );

        if (!response.ok) {
          throw new Error(
            "Failed to update expense"
          );
        }

        const savedExpense =
          await response.json();

        setExpenses(
          (previousExpenses) =>
            previousExpenses.map(
              (expense) =>
                expense.id ===
                savedExpense.id
                  ? savedExpense
                  : expense
            )
        );

        setEditingExpense(null);

      } catch (error) {

        console.error(error);

        alert(
          "Unable to update expense"
        );

      }

    },
    []
  );


  // ==========================================
  // Loading
  // ==========================================

  if (loading) {

    return (
      <div className="loading">
        Loading expenses...
      </div>
    );

  }


  // ==========================================
  // Error
  // ==========================================

  if (error) {

    return (
      <div className="error">
        {error}

        <p>
          Make sure JSON Server is running.
        </p>
      </div>
    );

  }


  // ==========================================
  // UI
  // ==========================================

  return (

    <div className="app">

      <header>

        <h1>
          Expense Tracker
        </h1>

        <p>
          Manage your daily expenses easily
        </p>

      </header>


      <main>

        <Summary
          expenses={expenses}
        />


        <div className="content">

          <ExpenseForm

            onAddExpense={
              addExpense
            }

            editingExpense={
              editingExpense
            }

            onUpdateExpense={
              updateExpense
            }

          />


          <ExpenseList

            expenses={
              expenses
            }

            onDelete={
              deleteExpense
            }

            onEdit={
              editExpense
            }

          />

        </div>

      </main>

    </div>
  );
}

export default App;