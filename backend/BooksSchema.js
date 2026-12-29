const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  booktitle: {
    type: String,
    required: [true, "Book title is required"],
    trim: true
  },
  PubYear: {
    type: Number,
    min: [1000, "Publication year must be a valid year"],
    max: [2100, "Publication year must be a valid year"]
  },
  author: {
    type: String,
    trim: true,
    default: ""
  },
  Topic: {
    type: String,
    trim: true,
    default: ""
  },
  formate: {
    type: String,
    enum: ["Hard Copy", "Electronic Copy"],
    default: "Hard Copy"
  }
});

// The third argument keeps the collection name used in the lab tutorial.
module.exports = mongoose.model("bookmodel", BookSchema, "BookCollection2");
