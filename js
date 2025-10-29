import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Error fetching data");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h3>{error}</h3>;

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🛍 Product List</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        {products.map((p, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "20px",
              width: "180px",
              backgroundColor: "#f8f8f8",
            }}
          >
            <h3>{p.name}</h3>
            <p>💰 ₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
