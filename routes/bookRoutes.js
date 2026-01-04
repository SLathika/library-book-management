const express = require("express");
const router = express.Router();
const Book = require("../models/Book");


// 1️⃣ INSERT a book
router.post("/add", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ error: "Invalid book data" });
  }
});


// 2️⃣ READ all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});


// 2️⃣ READ books by category
router.get("/category/:category", async (req, res) => {
  const books = await Book.find({ category: req.params.category });
  res.json(books);
});


// 2️⃣ READ books published after 2015
router.get("/after/2015", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  res.json(books);
});


// 3️⃣ UPDATE available copies
router.put("/copies/:id", async (req, res) => {
  try {
    const { change } = req.body;

    const book = await Book.findById(req.params.id);
    if (!book)
      return res.status(404).json({ error: "Book not found" });

    if (book.availableCopies + change < 0)
      return res.status(400).json({ error: "Negative stock not allowed" });

    book.availableCopies += change;
    await book.save();

    res.json(book);
  } catch (error) {
    res.status(400).json({ error: "Invalid update" });
  }
});


// 3️⃣ UPDATE category
router.put("/category/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { category: req.body.category },
    { new: true }
  );

  if (!book)
    return res.status(404).json({ error: "Book not found" });

  res.json(book);
});


// 4️⃣ DELETE book if copies = 0
router.delete("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book)
    return res.status(404).json({ error: "Book not found" });

  if (book.availableCopies !== 0)
    return res.status(400).json({ error: "Cannot delete book with available copies" });

  await book.deleteOne();
  res.json({ message: "Book deleted successfully" });
});

module.exports = router;
