import React, { useState } from 'react';
import './App.css';
import { products } from './products';
import { getRecommendations } from './aiService';

function App() {
  const [query, setQuery] = useState("");
  const [displayProducts, setDisplayProducts] = useState(products);
  const [loading, setLoading] = useState(false);
  const [isFiltered, setIsFiltered] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    
    const recommendedIds = await getRecommendations(query, products);
    
    setLoading(false);

    if (recommendedIds.length === 0) {
        console.log("No recommendations returned or error occurred.");
        return; 
    }

    const filtered = products.filter(p => recommendedIds.includes(p.id));
    
    setDisplayProducts(filtered);
    setIsFiltered(true);
  };

  const handleReset = () => {
    setQuery("");
    setDisplayProducts(products);
    setIsFiltered(false);
  };

  return (
    <div className="app-container">
      <header>
        <h1>AI Shopper 🛍️</h1>
        <p>Describe what you are looking for, and our AI will find it.</p>
      </header>

      <div className="search-section">
        <input
          type="text"
          placeholder="e.g., 'I need a phone under $500'"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Thinking..." : "Ask AI"}
        </button>
        
        {isFiltered && (
          <button onClick={handleReset} className="reset-btn">
            Show All
          </button>
        )}
      </div>

      <div className="product-grid">
        {displayProducts.length === 0 ? (
          <p className="no-results">No products found.</p>
        ) : (
          displayProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="card-header">
                  <h3>{product.name}</h3>
                  <span className="price">${product.price}</span>
              </div>
              <span className="category">{product.category}</span>
              <p className="desc">{product.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;