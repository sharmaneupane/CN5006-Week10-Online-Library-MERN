import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom";
import AddBook from "./components/AddBook.jsx";
import BookUpdate from "./components/BookUpdate.jsx";
import DeleteBook from "./components/Delete_Book.jsx";
import DsplyBkFncCompt from "./components/DsplyBk_fncCompt.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <Link to="/" className="brand" aria-label="Online Library home">
            <span className="brand-mark">OL</span>
            <span className="brand-copy">
              <strong>Online Library</strong>
              <small>CN5006 · MERN APPLICATION</small>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Add a Book
            </NavLink>
            <NavLink to="/DisplayBooksF1" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Library Catalogue
            </NavLink>
          </nav>
        </header>

        <main className="main-content">
          <section className="hero-section">
            <div>
              <p className="eyebrow">SINGLE-PAGE LIBRARY MANAGEMENT</p>
              <h1>Manage your library.</h1>
              <p className="hero-description">
                Add, view, update and remove book records through a React interface connected to a MongoDB database.
              </p>
            </div>
            <div className="hero-stamp" aria-label="MERN stack">
              <span>POWERED BY</span>
              <strong>MERN</strong>
              <small>React · Express · MongoDB</small>
            </div>
          </section>

          <Routes>
            <Route path="/" element={<AddBook />} />
            <Route path="/DisplayBooksF1" element={<DsplyBkFncCompt />} />
            <Route path="/edit/:id" element={<BookUpdate />} />
            <Route path="/Delete/:id" element={<DeleteBook />} />
            <Route
              path="*"
              element={
                <section className="panel empty-route">
                  <h2>Page not found</h2>
                  <p>The requested page does not exist.</p>
                  <Link className="btn btn-library" to="/">Return to Add Book</Link>
                </section>
              }
            />
          </Routes>
        </main>

        <footer className="footer">
          <span>CN5006 · Online Library Single-Page Application</span>
          <span>React · Axios · Express · Mongoose · MongoDB</span>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
