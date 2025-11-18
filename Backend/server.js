const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const jobDescriptionRoutes = require("./src/Router/jobDescriptionRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/gemini", jobDescriptionRoutes);


app.get("/", (req, res) => {
  res.send("Gemini Backend Running...");
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
