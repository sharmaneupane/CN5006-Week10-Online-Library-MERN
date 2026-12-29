require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Books = require("./BooksSchema");
const connectDB = require("./MongoDBConnect");

const app = express();
const PORT = Number(process.env.PORT) || 5001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.status(200).send("Online Library REST API is running.");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
});

// Display all books: GET /allbooks
app.get("/allbooks", async (req, res) => {
  try {
    const allBooks = await Books.find().sort({ booktitle: 1 });
    return res.status(200).json(allBooks);
  } catch (error) {
    console.error("Display books error:", error.message);
    return res.status(500).json({ message: "Unable to retrieve books." });
  }
});

// Display one book by MongoDB document ID: GET /getbook/:id
app.get("/getbook/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid book ID." });
    }

    const book = await Books.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found." });
    }

    return res.status(200).json(book);
  } catch (error) {
    console.error("Get book error:", error.message);
    return res.status(500).json({ message: "Unable to retrieve this book." });
  }
});

// Add a book: POST /addbooks
app.post("/addbooks", async (req, res) => {
  try {
    const newBook = new Books({
      booktitle: req.body.booktitle,
      PubYear: req.body.PubYear,
      author: req.body.author,
      Topic: req.body.Topic,
      formate: req.body.formate
    });

    const savedBook = await newBook.save();
    return res.status(201).json({
      message: "Book added successfully.",
      book: savedBook
    });
  } catch (error) {
    console.error("Add book error:", error.message);
    return res.status(400).json({
      message: error.name === "ValidationError" ? error.message : "Adding the new book failed."
    });
  }
});

// Update a book by ID: POST /updatebook/:id
// POST is retained here because it is the method specified in the lab tutorial.
app.post("/updatebook/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid book ID." });
    }

    const update = {
      booktitle: req.body.booktitle,
      PubYear: req.body.PubYear,
      author: req.body.author,
      Topic: req.body.Topic,
      formate: req.body.formate
    };

    // Remove undefined properties so omitted values are not written to MongoDB.
    Object.keys(update).forEach((key) => {
      if (update[key] === undefined) delete update[key];
    });

    const updatedBook = await Books.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found." });
    }

    return res.status(200).json({
      message: "Book updated successfully.",
      book: updatedBook
    });
  } catch (error) {
    console.error("Update book error:", error.message);
    return res.status(400).json({ message: error.message || "Failed to update book." });
  }
});

// Delete a book by ID: POST /deleteBook/:id
// POST is retained here because it is the method specified in the lab tutorial.
app.post("/deleteBook/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid book ID." });
    }

    const deletedBook = await Books.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found." });
    }

    return res.status(200).json({ message: "Book deleted successfully." });
  } catch (error) {
    console.error("Delete book error:", error.message);
    return res.status(500).json({ message: "Failed to delete book." });
  }
});

// Return a clear JSON response for unknown endpoints.
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Online Library server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server could not start because the database connection failed.");
    process.exit(1);
  }
}

startServer();
