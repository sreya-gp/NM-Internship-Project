import "./App.css";
import { useState,useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

function App() {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Income");
  const [category, setCategory] = useState("Salary");
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState("");
  
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem("transactions");
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);


  const addTransaction = () => {
    if (amount === "") {
      alert("Please enter an amount");
      return;
    }
  
  if (date === "") {
    alert("Please select a date");
    return;
  }

    const newTransaction = {
      type,
      category,
      amount: Number(amount),
      date,
    };

    if (editIndex !== null) {
      const updatedTransactions = [...transactions];
      updatedTransactions[editIndex] = newTransaction;

      setTransactions(updatedTransactions);
      setEditIndex(null);
    } else {
      setTransactions([...transactions, newTransaction]);
    }
    setAmount("");
    setDate("");
  };

  const deleteTransaction = (indexToDelete) => {
    const updatedTransactions = transactions.filter(
      (_, index) => index !== indexToDelete
    );

    setTransactions(updatedTransactions);
  };

  const editTransaction = (index) => {
    const transaction = transactions[index];

    setAmount(transaction.amount);
    setType(transaction.type);
    setCategory(transaction.category);
    setDate(transaction.date);

    setEditIndex(index);
  };

  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpense = transactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = totalIncome - totalExpense;

  const monthTransactions = transactions.filter((item) => {
    if (selectedMonth === "") return true;

    return item.date.split("-")[1] === selectedMonth;
  });

  const monthIncome = monthTransactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthExpense = monthTransactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const pieData = [
    { name: "Income", value: monthIncome },
    { name: "Expense", value: monthExpense },
  ];

  return (
    <div className="container">
      <h1>💰 Expense Analytics Dashboard</h1>

      {/* Summary Cards */}
      <div className="summary">
        <div className="card">
          <h3>Income</h3>
          <p>₹{totalIncome}</p>
        </div>

        <div className="card">
          <h3>Expense</h3>
          <p>₹{totalExpense}</p>
        </div>
        
        <div className="card">
          <h3>Balance</h3>
          <p>₹{balance}</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="form-row">
        <select
          value={type}
          onChange={(e) => {
            const newType = e.target.value;

            setType(newType);

            if (newType === "Income") {
              setCategory("Salary");
            } else {
              setCategory("Food");
            }
          }}
        >
          <option>Income</option>
          <option>Expense</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {type === "Income" ? (
            <>
              <option>Salary</option>
              <option>Bonus</option>
              <option>Freelance</option>
            </>
          ) : (
            <>
              <option>Food</option>
              <option>Transport</option>
              <option>Shopping</option>
              <option>Bills</option>
            </>
          )}
        </select>

        <input
          type="date"
          value={date}
          required
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addTransaction}>
          {editIndex !== null
            ? "Update Transaction"
            : "Add Transaction"}
        </button>

      <div className="transaction-header">
        <input
          type="text"
          placeholder="Search Category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>


      </div>

      {/* Transactions Table */}
      
      <div className="transactions-header">
        <h2>Transactions</h2>

        <div className="transaction-count">
          Total Transactions: {transactions.length}
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <h3>No Transactions Yet</h3>
          <p>Add your first income or expense above.</p>
        </div>
      ) : (

      <table className="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {transactions
            .filter((item) =>
              item.category.toLowerCase().includes(search.toLowerCase())
            )
            .map((item, index) => (
            <tr key={index}>
              <td>{item.date}</td>
              <td>{item.type}</td>
              <td>₹{item.amount}</td>
              <td>{item.category}</td>
              <td>
                <button
                  onClick={() => editTransaction(index)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteTransaction(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      )}

      {/* Category Summary */}
      <div className="category-summary">
        <h2>Category Summary</h2>
        <div className="category-cards">

          <div className="category-card">
            <h4>Food</h4>
            <p>
              ₹{
                transactions
                  .filter((item) => item.category === "Food")
                  .reduce((sum, item) => sum + Number(item.amount), 0)
                  .toLocaleString()
              }
            </p>
          </div>
          
          <div className="category-card">
            <h4>Transport</h4>
            <p>
              ₹{
                transactions
                  .filter((item) => item.category === "Transport")
                  .reduce((sum, item) => sum + Number(item.amount), 0)
                  .toLocaleString()
              }
            </p>
          </div>

          <div className="category-card">
            <h4>Shopping</h4>
            <p>
              ₹{
                transactions
                  .filter((item) => item.category === "Shopping")
                  .reduce((sum, item) => sum + Number(item.amount), 0)
                  .toLocaleString()
              }
            </p>
          </div>

          <div className="category-card">
            <h4>Bills</h4>
            <p>
              ₹{
                transactions
                  .filter((item) => item.category === "Bills")
                  .reduce((sum, item) => sum + Number(item.amount), 0)
                  .toLocaleString()
              }
            </p>
          </div>

          <div className="category-card">
            <h4>Salary</h4>
            <p>
              ₹{
                transactions
                  .filter((item) => item.category === "Salary")
                  .reduce((sum, item) => sum + Number(item.amount), 0)
                  .toLocaleString()
              }
            </p>
          </div>

          <div className="category-card">
            <h4>Bonus</h4>
            <p>
              ₹{
                transactions
                  .filter((item) => item.category === "Bonus")
                  .reduce((sum, item) => sum + Number(item.amount), 0)
                  .toLocaleString()
              }
            </p>
          </div>

          <div className="category-card">
            <h4>Freelance</h4>
            <p>
              ₹{
                transactions
                  .filter((item) => item.category === "Freelance")
                  .reduce((sum, item) => sum + Number(item.amount), 0)
                  .toLocaleString()
              }
            </p>
            
          </div>
      
      </div>
      <div className="analytics-header">
        <h2>Monthly Analytics</h2>

        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          <option value="">All Months</option>
          <option value="01">January</option>
          <option value="02">February</option>
          <option value="03">March</option>
          <option value="04">April</option>
          <option value="05">May</option>
          <option value="06">June</option>
          <option value="07">July</option>
          <option value="08">August</option>
          <option value="09">September</option>
          <option value="10">October</option>
          <option value="11">November</option>
          <option value="12">December</option>
        </select>
      </div>
        

      <PieChart width={400} height={300}>
        <Pie
          data={pieData}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
          label
        >
          <Cell fill="#4CAF50" />
          <Cell fill="#F44336" />
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>

        </div>
      
    </div>
  );
}

export default App;