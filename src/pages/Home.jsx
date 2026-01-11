import ExpenseForm from "../components/ExpenseForm";
import { Link } from "react-router-dom";

const Home = ({ onAddExpense }) => {
  return (
    <div className="container home-container">
      <h2 style={{ textAlign: "center", marginBottom: "20px" }} >
        Add Expense for track your expenses
      </h2>
      <ExpenseForm onAddExpense={onAddExpense}  />

      <Link to="/list">
        <button style={{ marginTop: "15px" }}>View Expense List</button>
      </Link>
    </div>
  );
};

export default Home;
