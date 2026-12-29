# CN5006 – Online Library Single-Page Application (MERN)

This project follows the Week 10 Online Library tutorial prepared for CN5006. It provides a React single-page application connected to an Express REST API and a MongoDB database through Mongoose. Axios is used for frontend-to-backend requests.

## Features

- Add a book to MongoDB.
- Display all books in a catalogue.
- Retrieve one book by its MongoDB `_id` for editing or deletion.
- Update a book.
- Delete a book after confirmation.
- Navigate between views without reloading the whole page using React Router.
- Show loading, success, empty and error states.

## Project structure

```text
CN5006_Week10_Online_Library_MERN/
├── backend/
│   ├── BooksSchema.js
│   ├── MongoDBConnect.js
│   ├── Server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddBook.jsx
│   │   │   ├── BookUpdate.jsx
│   │   │   ├── Delete_Book.jsx
│   │   │   ├── DisplayData.jsx
│   │   │   └── DsplyBk_fncCompt.jsx
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── API_TESTING.md
├── PORTFOLIO_REFLECTION.md
└── SCREENSHOT_CHECKLIST.md
```

## Requirements

- Node.js 20 or later and npm.
- MongoDB Community Server running locally, or a MongoDB connection URI.
- A terminal and a code editor such as Visual Studio Code.

## 1. Start MongoDB

Start your local MongoDB service before starting the backend. The default database URI is:

```text
mongodb://127.0.0.1:27017/BooksData
```

Mongoose creates the `BooksData` database and the `BookCollection2` collection when the first book is saved.

## 2. Configure and start the backend

Open a terminal in the project folder and run:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The backend starts at:

```text
http://localhost:5001
```

You should see messages confirming that MongoDB is connected and the Express server is listening. Keep this terminal running.

If `cp` is unavailable in your terminal, create a file named `.env` by copying the contents of `.env.example`.

## 3. Configure and start the frontend

Open a second terminal in the project folder and run:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open the local URL printed by Vite, normally:

```text
http://localhost:5173
```

Keep both the backend and frontend terminals running while using the application.

## 4. Application navigation

| Page | URL | Purpose |
|---|---|---|
| Add Book | `/` | Enter and save a book |
| Display All Books | `/DisplayBooksF1` | Retrieve and display all books |
| Update Book | `/edit/:id` | Load and update a selected book |
| Delete Book | `/Delete/:id` | Review and delete a selected book |

## 5. Book data structure

The Mongoose model uses the field names from the tutorial:

| Field | Type | Description |
|---|---|---|
| `booktitle` | String | Book title; required |
| `PubYear` | Number | Publication year |
| `author` | String | Book author |
| `Topic` | String | Book topic/category |
| `formate` | String | `Hard Copy` or `Electronic Copy` |

MongoDB also creates a unique `_id` for each saved book. The application uses this ID when retrieving, updating and deleting one record.

## 6. REST API endpoints

The endpoint names and HTTP methods follow the tutorial:

| Operation | Method | Endpoint | Mongoose operation |
|---|---|---|---|
| Display all books | GET | `/allbooks` | `find()` |
| Display one book | GET | `/getbook/:id` | `findById()` |
| Add a book | POST | `/addbooks` | `save()` |
| Update a book | POST | `/updatebook/:id` | `findByIdAndUpdate()` |
| Delete a book | POST | `/deleteBook/:id` | `findByIdAndDelete()` |

The tutorial uses POST for update and delete. These routes are retained to match the supplied lab instructions.

## 7. Configuration notes

- The tutorial examples use port `5000`. This project defaults to `5001` so it can run alongside other local services. If you change the backend port, also change `VITE_API_BASE_URL` in `frontend/.env`.
- The tutorial's explanatory text names the database `BooksData`, while a later code example uses `Alib`. This project consistently uses `BooksData`; set a different `MONG_URI` in `backend/.env` if your lab requires another database name.
- The model uses the collection name `BookCollection2`, as shown in the tutorial's Mongoose model example.
- Do not upload your real `.env` file or database credentials to a public repository.

## 8. Main React components

The five main task-specific components requested in the tutorial are:

1. `AddBook.jsx` – adds a book through Axios.
2. `BookUpdate.jsx` – retrieves and updates one book.
3. `Delete_Book.jsx` – retrieves a selected book and deletes it after confirmation.
4. `DisplayData.jsx` – displays the book records in a table; it includes the `Showbooks` row helper.
5. `DsplyBk_fncCompt.jsx` – retrieves all books and passes them to `DisplayData.jsx`.

`App.jsx` is the application-level component that defines the React Router navigation.

## 9. Before submission

1. Run MongoDB, the backend and the frontend.
2. Add at least one test book using the form.
3. Confirm that the record appears in the catalogue.
4. Test editing and deleting a record.
5. Capture your own screenshots of the running application and source code. See `SCREENSHOT_CHECKLIST.md`.
6. Review and personalise `PORTFOLIO_REFLECTION.md` so it accurately describes the work you completed.
7. Share the code link required by your module's submission instructions (for example, your GitHub repository link if you have pushed the project).
