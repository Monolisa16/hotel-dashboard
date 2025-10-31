import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [customers, setCustomers] = useState(10);
  const [bookings, setBookings] = useState(5);
  const [reviews, setReviews] = useState(3);

  useEffect(() => {
    alert("Welcome to the Hotel Dashboard!");
  }, []);

  const handleUpdate = () => {
    setCustomers(customers + 1);
    setBookings(bookings + 2);
    setReviews(reviews + 1);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>🏨 Hotel Management Dashboard</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">Rooms</a>
          <a href="#">Bookings</a>
          <a href="#">Customers</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <main className="dashboard">
        <div className="card">👤 Customers: {customers}</div>
        <div className="card">🛏️ Bookings: {bookings}</div>
        <div className="card">⭐ Reviews: {reviews}</div>
      </main>

      <button className="update-btn" onClick={handleUpdate}>
        🔄 Update Data
      </button>
    </div>
  );
}

export default App;