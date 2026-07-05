import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const fetchItems = () => {
    axios.get("http://localhost:5000/api/items")
      .then((res) => setItems(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !description) return;

    axios.post("http://localhost:5000/api/items", { name, description })
      .then(() => {
        setName("");
        setDescription("");
        fetchItems();
      })
      .catch((err) => console.log(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/items/${id}`)
      .then(() => fetchItems())
      .catch((err) => console.log(err));
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">📦 My Items</h1>
        <p className="subtitle">MERN Stack Task 1 — React + Express + MongoDB</p>

        <form onSubmit={handleSubmit} className="item-form">
          <input
            type="text"
            placeholder="Item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit">+ Add Item</button>
        </form>

        {items.length === 0 ? (
          <p className="empty-state">No items yet — add one above!</p>
        ) : (
          <ul className="item-list">
            {items.map((item) => (
              <li key={item._id} className="item-card">
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.description}</p>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item._id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;