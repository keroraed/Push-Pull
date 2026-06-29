const express = require("express");

const app = express();

app.use(express.static("public"));


app.get("/short-poll", (req, res) => {
  res.json({
    message: `Checked at ${new Date().toLocaleTimeString()}`
  });
});

app.get("/long-poll", (req, res) => {
    res.json({
    message: `Checked at ${new Date().toLocaleTimeString()}`
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});