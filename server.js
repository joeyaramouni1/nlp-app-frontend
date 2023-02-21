const express = require("express");
const path = require("path");
const app = express();

// Constants
const PORT = 80;

app.use(express.static(path.join(__dirname, "build")));

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});
