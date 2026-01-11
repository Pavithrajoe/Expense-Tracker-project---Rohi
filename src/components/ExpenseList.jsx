import { useState } from "react";

const ExpenseList = ({ expenses, onUpdateExpense }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editAmount, setEditAmount] = useState("");

  const handleEdit = (index, amount) => {
    setEditIndex(index);
    setEditAmount(amount);
  };

  const handleSave = (index) => {
    if (editAmount === "" || isNaN(editAmount)) {
      alert("Please enter a valid amount");
      return;
    }

    onUpdateExpense(index, editAmount);
    setEditIndex(null);
    setEditAmount("");
  };

  const totalAmount = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  return (
    <div>
      {expenses.length === 0 && <p>No expenses added yet</p>}

      {expenses.length > 0 && (
        <>
          <table style={{ width: "100%", marginTop: "10px", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>S.No</th>
                <th>Expense</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{expense.name}</td>

                  <td>
                    {editIndex === index ? (
                      <input
                        type="text"
                        value={editAmount}
                        onChange={(e) => setEditAmount(e.target.value)}
                        style={{ width: "70px" }}
                      />
                    ) : (
                      `₹${expense.amount}`
                    )}
                  </td>

                  <td>{expense.date}</td>

                  <td>
                    {editIndex === index ? (
                      <button onClick={() => handleSave(index)}>Save</button>
                    ) : (
                      <button onClick={() => handleEdit(index, expense.amount)}>
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ marginTop: "15px" }}>Total: ₹{totalAmount}</h3>
        </>
      )}
    </div>
  );
};

export default ExpenseList;
