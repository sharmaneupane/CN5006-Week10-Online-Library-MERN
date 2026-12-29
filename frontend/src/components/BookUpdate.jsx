import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api.js";

const emptyBook = {
  booktitle: "",
  PubYear: "",
  author: "",
  Topic: "Computer Science",
  formate: "Hard Copy"
};

function BookUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(emptyBook);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadBook = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await api.get(`/getbook/${id}`, { signal: controller.signal });
        setBook({
          booktitle: response.data.booktitle ?? "",
          PubYear: response.data.PubYear ?? "",
          author: response.data.author ?? "",
          Topic: response.data.Topic ?? "Computer Science",
          formate: response.data.formate ?? "Hard Copy"
        });
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.response?.data?.message || "Unable to load this book. Check the book ID and backend connection.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadBook();
    return () => controller.abort();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setBook((previousBook) => ({
      ...previousBook,
      [name]: name === "PubYear" ? Number(value) : value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setSaving(true);
      const response = await api.post(`/updatebook/${id}`, {
        ...book,
        booktitle: book.booktitle.trim(),
        author: book.author.trim()
      });
      navigate("/DisplayBooksF1", {
        state: { notice: response.data.message || "Book updated successfully." }
      });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "The book could not be updated.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <section className="panel status-panel"><p className="eyebrow">PLEASE WAIT</p><h2>Loading book details...</h2></section>;
  }

  if (error && !book.booktitle) {
    return (
      <section className="panel status-panel">
        <div className="alert alert-danger" role="alert">{error}</div>
        <Link className="btn btn-library" to="/DisplayBooksF1">Back to catalogue</Link>
      </section>
    );
  }

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">BOOK RECORD · EDIT</p>
          <h2>Update book details</h2>
          <p className="section-description">Change the selected record and save your updates.</p>
        </div>
        <span className="section-icon" aria-hidden="true">✎</span>
      </div>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-12">
            <label className="form-label" htmlFor="booktitle">Book title <span className="required-mark">*</span></label>
            <input id="booktitle" className="form-control library-input" name="booktitle" value={book.booktitle} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="author">Author</label>
            <input id="author" className="form-control library-input" name="author" value={book.author} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="PubYear">Publication year</label>
            <input id="PubYear" className="form-control library-input" type="number" name="PubYear" min="1000" max="2100" value={book.PubYear} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="Topic">Book topic</label>
            <select id="Topic" className="form-select library-input" name="Topic" value={book.Topic} onChange={handleChange}>
              <option value="Computer Science">Computer Science</option>
              <option value="Programming">Programming</option>
              <option value="Data Science">Data Science</option>
              <option value="AI">AI</option>
              <option value="Engineering">Engineering</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="col-md-6">
            <span className="form-label d-block">Format</span>
            <div className="format-options">
              <label className="format-option"><input type="radio" name="formate" value="Hard Copy" checked={book.formate === "Hard Copy"} onChange={handleChange} /><span>Hard Copy</span></label>
              <label className="format-option"><input type="radio" name="formate" value="Electronic Copy" checked={book.formate === "Electronic Copy"} onChange={handleChange} /><span>Electronic Copy</span></label>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-library" type="submit" disabled={saving}>{saving ? "Updating..." : "Save changes"}</button>
          <Link className="btn btn-outline-secondary" to="/DisplayBooksF1">Cancel</Link>
        </div>
      </form>
    </section>
  );
}

export default BookUpdate;
