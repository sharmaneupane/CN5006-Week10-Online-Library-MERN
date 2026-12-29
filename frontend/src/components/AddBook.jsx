import { useState } from "react";
import api from "../api.js";

const createEmptyBook = () => ({
  booktitle: "",
  PubYear: new Date().getFullYear(),
  author: "",
  Topic: "Computer Science",
  formate: "Hard Copy"
});

function AddBook() {
  const [book, setBook] = useState(createEmptyBook);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setBook((previousBook) => ({
      ...previousBook,
      [name]: name === "PubYear" ? Number(value) : value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!book.booktitle.trim()) {
      setError("Please enter the book title.");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        ...book,
        booktitle: book.booktitle.trim(),
        author: book.author.trim()
      };
      const response = await api.post("/addbooks", payload);
      setMessage(response.data.message || "Book added successfully.");
      setBook(createEmptyBook());
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "The book could not be added. Check that the backend and MongoDB are running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">BOOK RECORD</p>
          <h2>Add a new book</h2>
          <p className="section-description">Enter the book details and save the record to the library database.</p>
        </div>
        <span className="section-icon" aria-hidden="true">＋</span>
      </div>

      {message && <div className="alert alert-success" role="status">{message}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-12">
            <label className="form-label" htmlFor="booktitle">Book title <span className="required-mark">*</span></label>
            <input
              id="booktitle"
              className="form-control library-input"
              type="text"
              name="booktitle"
              value={book.booktitle}
              onChange={handleChange}
              placeholder="Enter the book title"
              maxLength={160}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="author">Author</label>
            <input
              id="author"
              className="form-control library-input"
              type="text"
              name="author"
              value={book.author}
              onChange={handleChange}
              placeholder="Enter author name"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="PubYear">Publication year</label>
            <input
              id="PubYear"
              className="form-control library-input"
              type="number"
              name="PubYear"
              min="1000"
              max="2100"
              value={book.PubYear}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="Topic">Book topic</label>
            <select
              id="Topic"
              className="form-select library-input"
              name="Topic"
              value={book.Topic}
              onChange={handleChange}
            >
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
              <label className="format-option">
                <input
                  type="radio"
                  name="formate"
                  value="Hard Copy"
                  checked={book.formate === "Hard Copy"}
                  onChange={handleChange}
                />
                <span>Hard Copy</span>
              </label>
              <label className="format-option">
                <input
                  type="radio"
                  name="formate"
                  value="Electronic Copy"
                  checked={book.formate === "Electronic Copy"}
                  onChange={handleChange}
                />
                <span>Electronic Copy</span>
              </label>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-library" type="submit" disabled={loading}>
            {loading ? "Saving book..." : "Save book record"}
          </button>
          <button className="btn btn-outline-secondary" type="button" onClick={() => { setBook(createEmptyBook()); setMessage(""); setError(""); }}>
            Clear form
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddBook;
