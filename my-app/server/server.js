const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/users", async (req, res) => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});