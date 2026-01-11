import ExpenseList from "../components/ExpenseList";
import { Link } from "react-router-dom";

const ListPage = ({ expenses, onUpdateExpense }) => {
  return (
    <div className="container list-container">
      <h2>All Expenses</h2>

      <ExpenseList expenses={expenses} onUpdateExpense={onUpdateExpense} />

      <Link to="/">
        <button style={{ marginTop: "15px" }}>Back to Add Expense</button>
      </Link>
    </div>
  );
};

export default ListPage;
