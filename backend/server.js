const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://teja:teja123@cluster0.jktav0t.mongodb.net/gopratleDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const requirementRoutes = require("./routes/requirementRoutes");
app.use("/api", requirementRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
})