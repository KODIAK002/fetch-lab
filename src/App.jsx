import { useState } from "react"
import { useEffect } from "react";
//Use Effect is used to fetch data from an API or subscribe to a service or event, change the document title, set up timers or intervals or directly manipulate the DOM, in this case we are using it to fetch data from the Star Wars API
import List from "./components/starships/list.jsx";
import "./App.css";

const API_URL = "https://swapi.dev/api/starships/";

const App = () => {
  const [starships, setStarships] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  //Searching
  const fetchStarships = async (searchTerm = "") => {
    setLoading(true);
    try {
      const response = await fetch(
        searchTerm ? `${API_URL}?search=${searchTerm}` : API_URL
      );
      const data = await response.json();
      setStarships(data.results || []);
    } catch (error) {
      console.log("Error fetching : ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStarships();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    fetchStarships(query);
  };

  return (
    <div className="app">
      <h1>Star Wars Starships</h1>
      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Search here..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <p className="results">
        Showing {starships.length} result{starships.length !== 1 ? "s" : ""}
      </p>
      {loading ? (
        <p>Loading starships...</p>
      ) : (
        <List starships={starships} />
      )}
    </div>
  );
};

export default App;
