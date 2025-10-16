import React, { useState } from 'react';
import './App.css'; // for styling

const ProductPopup = () => {
  // Sample product list
  const products = [
    {
      id: 1,
      name: "Dell Laptop",
      price: "₹65,000",
      shortDesc: "Powerful performance for students.",
      fullDesc: "The Dell Inspiron series offers smooth multitasking, long battery life, and a sleek design — perfect for academic and entertainment use."
    },
    {
      id: 2,
      name: "HP Pavilion",
      price: "₹58,000",
      shortDesc: "Stylish and reliable.",
      fullDesc: "The HP Pavilion delivers dependable performance and a premium display, ideal for students who need both style and power."
    }
  ];

  // useState hook for pop-up visibility and selected product
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="product-container">
      <h2>KL University Store</h2>

      <div className="product-list">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="product-card" 
            onClick={() => setSelectedProduct(product)}
          >
            <h3>{product.name}</h3>
            <p><strong>Price:</strong> {product.price}</p>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {/* Pop-up Section */}
      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>{selectedProduct.name}</h3>
            <p><strong>Price:</strong> {selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
            <button onClick={() => setSelectedProduct(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPopup;
