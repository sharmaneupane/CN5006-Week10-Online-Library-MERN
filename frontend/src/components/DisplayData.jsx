import { Link } from "react-router-dom";

function Showbooks({ book }) {
  return (
    <tr>
      <td>
        <div className="table-book-title">{book.booktitle}</div>
        <div className="table-book-id">ID: {book._id}</div>
      </td>
      <td>{book.author || "—"}</td>
      <td>{book.PubYear || "—"}</td>
      <td>{book.Topic || "—"}</td>
      <td><span className="format-badge">{book.formate || "—"}</span></td>
      <td>
        <div className="table-actions">
          <Link className="action-link edit-link" to={`/edit/${book._id}`}>Edit</Link>
          <Link className="action-link delete-link" to={`/Delete/${book._id}`}>Delete</Link>
        </div>
      </td>
    </tr>
  );
}

function DisplayData({ books }) {
  return (
    <div className="table-responsive catalogue-table-wrap">
      <table className="table catalogue-table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Book</th>
            <th scope="col">Author</th>
            <th scope="col">Year</th>
            <th scope="col">Topic</th>
            <th scope="col">Format</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => <Showbooks key={book._id} book={book} />)}
        </tbody>
      </table>
    </div>
  );
}

export default DisplayData;
