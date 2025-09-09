import axios from "axios";
import React, { useEffect, useState } from "react";

const ApiWithPaginationAndFilter = ({ itemsPerPage = 20 }) => {
  const [allData, setAllData] = useState([]);
  const [filterQuery, setFilterQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchProducts() {
      const res = await axios.get("https://dummyjson.com/products?limit=200");
      setAllData(res.data.products);
    }
    fetchProducts();
  }, []);

  // Apply filter
  const filteredData = allData.filter(item =>
    item.title.toLowerCase().includes(filterQuery.toLowerCase())
  );

  // Pagination calculations
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      {/* Filter Input */}
      <div style={{ margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={filterQuery}
          onChange={e => {
            setFilterQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Product Grid */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {currentItems.map(item => (
          <div
            key={item.id}
            style={{ border: "1px solid #ccc", borderRadius: "15px", padding: "10px", width: "300px" }}
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div style={{ margin: "20px 0", textAlign: "center" }}>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>
    
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            disabled={currentPage === i + 1}
            style={{ margin: "0 5px", fontWeight: currentPage === i + 1 ? "bold" : "normal" }}
            className="bg-amber-300 py-2 px-2"
          >
            {i + 1}
          </button>
        ))}
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>
       
        </button>
      </div>
    </div>
  );
};

export default ApiWithPaginationAndFilter;
