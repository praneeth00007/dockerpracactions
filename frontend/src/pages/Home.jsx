// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

function Home() {
  const [cements, setCements] = useState([]);
  const [formData, setFormData] = useState({ brand: "", price: "", quantity: "" });
  const [editId, setEditId] = useState(null);

  // Fetch all cements
  const fetchCements = async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      setCements(response.data);
    } catch (error) {
      console.error("Error fetching cements:", error);
    }
  };

  useEffect(() => {
    fetchCements();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or Update Cement
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API_BASE_URL}/${editId}`, formData);
      } else {
        await axios.post(API_BASE_URL, formData);
      }
      setFormData({ brand: "", price: "", quantity: "" });
      setEditId(null);
      fetchCements();
    } catch (error) {
      console.error("Error saving cement:", error);
    }
  };

  // Edit
  const handleEdit = (cement) => {
    setEditId(cement.id);
    setFormData({
      brand: cement.brand,
      price: cement.price,
      quantity: cement.quantity,
    });
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this cement?")) {
      try {
        await axios.delete(`${API_BASE_URL}/${id}`);
        fetchCements();
      } catch (error) {
        console.error("Error deleting cement:", error);
      }
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🧱 Cement Inventory</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          required
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* LIST */}
      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr style={{ background: "#eee" }}>
            <th>ID</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cements.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No cement data available
              </td>
            </tr>
          ) : (
            cements.map((cement) => (
              <tr key={cement.id}>
                <td>{cement.id}</td>
                <td>{cement.brand}</td>
                <td>{cement.price}</td>
                <td>{cement.quantity}</td>
                <td>
                  <button onClick={() => handleEdit(cement)} style={{ marginRight: "10px" }}>
                    ✏️ Edit
                  </button>
                  <button onClick={() => handleDelete(cement.id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Home;