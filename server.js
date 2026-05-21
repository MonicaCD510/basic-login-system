require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");

app.use("/api/users", userRoutes);

//mongoose
  //.connect(process.env.MONGO_URI)
  //.then(() => console.log("MongoDB connected"))
  //.catch((error) => console.log(error));

app.get("/", (req, res) => {
  res.send("Basic Login System API Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});