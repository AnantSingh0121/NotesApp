const express = require("express"); 
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoutes");
const userRoutes = require("./routes/userRoutes");
const cors=require("cors");
dotenv.config();
connectDB();
const Note = require("./models/noteModel");

const app = express(); 

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/notes", noteRoutes);
app.use("/api/users", userRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});