const express = require("express");
const app = express();

app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("POS Backend Running 🚀");
});

app.listen(5000, () => {
  console.log("Server started");
});
