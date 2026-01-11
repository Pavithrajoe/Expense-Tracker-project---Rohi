import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ListPage from "./pages/ListPage";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      date: new Date().toLocaleDateString(),
    };
    setExpenses([...expenses, newExpense]);
  };

  const updateExpense = (index, newAmount) => {
    const updatedExpenses = [...expenses];
    updatedExpenses[index].amount = newAmount;
    setExpenses(updatedExpenses);
  };

  return (
    <Routes>
      <Route path="/" element={<Home onAddExpense={addExpense} />} />
      <Route
        path="/list"
        element={
          <ListPage expenses={expenses} onUpdateExpense={updateExpense} />
        }
      />
    </Routes>
  );
}

export default App;
