const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();

const app = express();
const routes = require("./routes/index");

const connectDB = require("./config/databaseConnection");

app.use(express.json());
app.use(cors({ origin: "*" }));
app.use("/api", routes);
connectDB();
app.use((err, req, res, next) => {
  res.status(500).json({
    name: err.name,
    error: err.message,
  });
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
