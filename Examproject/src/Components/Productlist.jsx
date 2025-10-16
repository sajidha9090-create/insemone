import React, { useState } from "react";
import { products, categories } from "../data/products";

export default function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div style={{ padding: 20 }}>
      <h1>Product Listing</h1>

      <div style={{ marginBottom: 20 }}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              marginRight: 10,
              padding: "8px 12px",
              cursor: "pointer",
              backgroundColor:
                selectedCategory === category ? "#007bff" : "#eee",
              color: selectedCategory === category ? "#fff" : "#000",
              border: "none",
              borderRadius: 4,
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <ul style={{ listStyle: "none", padding: 0, maxWidth: 400 }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <li
              key={product.name}
              style={{
                padding: 10,
                borderBottom: "1px solid #ccc",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>{product.name}</span>
              <span>${product.price.toFixed(2)}</span>
            </li>
          ))
        ) : (
          <li>No products found.</li>
        )}
      </ul>
    </div>
  );
}