const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect(
"mongodb+srv://lathikasrinivasan2005_db_user:rWpqxiRnRkkskpQ7@cluster0.scvddcv.mongodb.net/libraryDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

// Routes
app.use("/books", bookRoutes);

// Server start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
