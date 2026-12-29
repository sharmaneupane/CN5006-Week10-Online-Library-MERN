import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../api.js";
import DisplayData from "./DisplayData.jsx";

function DsplyBkFncCompt() {
  const location = useLocation();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await api.get("/allbooks", { signal: controller.signal });
        setBooks(Array.isArray(response.data) ? response.data : []);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.response?.data?.message || "Unable to retrieve books. Check the backend and MongoDB connection.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchBooks();
    return () => controller.abort();
  }, [refreshKey]);

  return (
    <section className="panel catalogue-panel">
      <div className="section-heading catalogue-heading">
        <div>
          <p className="eyebrow">LIBRARY RECORDS</p>
          <h2>All books</h2>
          <p className="section-description">Books retrieved from the MongoDB collection through the REST API.</p>
        </div>
        <div className="catalogue-tools">
          <div className="record-count">
            <strong>{books.length}</strong>
            <span>{books.length === 1 ? "BOOK" : "BOOKS"}</span>
          </div>
          <button className="btn btn-outline-library" type="button" onClick={() => setRefreshKey((key) => key + 1)} disabled={loading}>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>
      </div>

      {location.state?.notice && <div className="alert alert-success" role="status">{location.state.notice}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      {loading ? (
        <div className="empty-state"><div className="loading-dot" /><p>Retrieving book records...</p></div>
      ) : error ? (
        <div className="empty-state"><p>Check that MongoDB and the backend server are running, then refresh this page.</p></div>
      ) : books.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">▤</div>
          <h3>No books have been added yet</h3>
          <p>Add your first book to see it displayed in the catalogue.</p>
        </div>
      ) : (
        <DisplayData books={books} />
      )}
    </section>
  );
}

export default DsplyBkFncCompt;
