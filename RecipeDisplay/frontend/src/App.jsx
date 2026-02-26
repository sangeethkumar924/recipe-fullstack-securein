import React, { useEffect, useState } from "react";
import RecipeTable from "./components/RecipeTable";
import Drawer from "./components/Drawer";
import "./App.css";

const API_BASE = "http://localhost:5000/api";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);

  const [title, setTitle] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [minRating, setMinRating] = useState("");

  const [isSearching, setIsSearching] = useState(false);

  
  useEffect(() => {
    if (!isSearching) {
      fetchRecipes();
    }
  }, [page, limit]);

  const fetchRecipes = async () => {
    try {
      const res = await fetch(
        `${API_BASE}/recipes?page=${page}&limit=${limit}`
      );
      const data = await res.json();

      setRecipes(data.data);
      setTotal(data.total);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = async () => {
    try {
      setPage(1);
      setIsSearching(true);

      let url = `${API_BASE}/recipes/search?page=1&limit=${limit}`;

      if (title) url += `&title=${title}`;
      if (cuisine) url += `&cuisine=${cuisine}`;
      if (minRating) url += `&minRating=${minRating}`;

      const res = await fetch(url);
      const data = await res.json();

      setRecipes(data.data);
      setTotal(data.total);
    } catch (error) {
      console.error(error);
    }
  };

  const handleClear = () => {
    setTitle("");
    setCuisine("");
    setMinRating("");
    setIsSearching(false);
    setPage(1);
    fetchRecipes();
  };

  return (
    <div className="container">
      <h2>Search Recipes</h2>

     
      <div className="filters">
        <input
          type="text"
          placeholder="Search by Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search by Cuisine"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
        />

        <input
          type="number"
          placeholder="Minimum Rating"
          value={minRating}
          onChange={(e) => setMinRating(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
        <button onClick={handleClear}>Clear</button>
      </div>

      {/* Table */}
      {recipes.length === 0 ? (
        <div className="fallback">No Recipes Found</div>
      ) : (
        <RecipeTable recipes={recipes} onSelect={setSelected} />
      )}

      
      <div className="pagination">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>

        <span>Page {page}</span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page * limit >= total}
        >
          Next
        </button>

        <select
          value={limit}
          onChange={(e) => {
            setPage(1);
            setLimit(Number(e.target.value));
          }}
        >
          <option value="15">15</option>
          <option value="30">30</option>
          <option value="50">50</option>
        </select>
      </div>

      {selected && (
        <Drawer recipe={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export default App;