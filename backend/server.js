const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

// MongoDB connection
mongoose.connect("mongodb://mongo:27017/mydb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("Connected to MongoDB 🚀"))
.catch(err => console.error("MongoDB connection error:", err));

// Sample schema
const ItemSchema = new mongoose.Schema({ name: String });
const Item = mongoose.model("Item", ItemSchema);

// Routes
app.get("/", (req, res) => {
  res.send("Hello from Node.js API 🚀");
});

app.get("/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

