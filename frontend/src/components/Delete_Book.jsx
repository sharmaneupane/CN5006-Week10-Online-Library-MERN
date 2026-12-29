import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api.js";

function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadBook = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/getbook/${id}`, { signal: controller.signal });
        setBook(response.data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.response?.data?.message || "Unable to find this book.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadBook();
    return () => controller.abort();
  }, [id]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      const response = await api.post(`/deleteBook/${id}`);
      navigate("/DisplayBooksF1", {
        state: { notice: response.data.message || "Book deleted successfully." }
      });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "The book could not be deleted.");
      setDeleting(false);
    }
  };

  if (loading) {
    return <section className="panel status-panel"><p className="eyebrow">PLEASE WAIT</p><h2>Loading book details...</h2></section>;
  }

  if (!book) {
    return (
      <section className="panel status-panel">
        <div className="alert alert-danger" role="alert">{error || "Book not found."}</div>
        <Link className="btn btn-library" to="/DisplayBooksF1">Back to catalogue</Link>
      </section>
    );
  }

  return (
    <section className="panel delete-panel">
      <div className="delete-symbol" aria-hidden="true">!</div>
      <p className="eyebrow">CONFIRM ACTION</p>
      <h2>Delete this book?</h2>
      <p className="section-description">This will permanently remove the selected record from the library database.</p>

      <div className="book-preview">
        <span className="preview-label">BOOK TITLE</span>
        <strong>{book.booktitle}</strong>
        <span>{book.author || "Author not provided"} · {book.PubYear || "Year not provided"}</span>
      </div>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <div className="form-actions">
        <button className="btn btn-danger" type="button" onClick={handleDelete} disabled={deleting}>
          {deleting ? "Deleting..." : "Yes, delete book"}
        </button>
        <Link className="btn btn-outline-secondary" to="/DisplayBooksF1">Cancel</Link>
      </div>
    </section>
  );
}

export default DeleteBook;
