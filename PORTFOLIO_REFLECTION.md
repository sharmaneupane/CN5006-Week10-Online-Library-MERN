# CN5006 – Week 10 Portfolio Reflection

## Online Library Single-Page Application

In this lab, I developed the frontend of an Online Library application using React and connected it to a backend application through Axios and a REST API. The purpose of the application is to manage book records by adding, displaying, updating and deleting information. The frontend and backend run separately, while the backend communicates with MongoDB using Mongoose.

I created the React frontend using Vite and used React Router DOM to move between the Add Book, Display All Books, Update Book and Delete Book views. React Router changes the displayed component without reloading the complete page. I used functional components and React hooks to manage the application. The `useState` hook stores form values, retrieved book records, loading states and error messages. The `useEffect` hook retrieves book information when the catalogue or an individual book page is opened. The `useParams` hook reads the selected book ID from the URL.

Axios is used to send HTTP requests from the React frontend to the Express backend. When a user adds a book, the AddBook component sends the form data to the `/addbooks` endpoint using a POST request. The DsplyBk_fncCompt component sends a GET request to `/allbooks` and stores the returned records in state. When a user selects Edit, the BookUpdate component first retrieves the selected record from `/getbook/:id` and then sends the changed information to `/updatebook/:id`. The Delete_Book component retrieves the selected book and sends a POST request to `/deleteBook/:id` after the user confirms the deletion.

On the backend, Express defines the REST API endpoints and receives the JSON data sent by Axios. The BooksSchema file defines the book fields: `booktitle`, `PubYear`, `author`, `Topic` and `formate`. Mongoose uses this schema to access the `BookCollection2` collection in MongoDB. The backend uses `find()` to retrieve all books, `findById()` to retrieve one book, `save()` to add a new book, `findByIdAndUpdate()` to update a record and `findByIdAndDelete()` to delete a record. MongoDB assigns each saved document a unique `_id`, which is used to select a book for editing or deleting.

The five main task-specific React components in this lab are AddBook, BookUpdate, Delete_Book, DisplayData and DsplyBk_fncCompt. The App component manages the routes and navigation, while DisplayData uses a Showbooks helper to create a table row for each book. For the coursework, I plan to organise the interface into separate functional components for the main tasks and add further components if the data requirements need them.

This lab helped me understand how the frontend, REST API, backend and database work together. It also improved my understanding of React hooks, controlled form inputs, Axios requests, React Router and Mongoose database operations. Before submitting, I will run the application, test each operation and include screenshots showing the actual working application.

---

**Before submission:** Personalise this reflection so that it accurately describes the steps you completed and the tests you performed. Add your code repository link in the portfolio submission area if required by your tutor.
