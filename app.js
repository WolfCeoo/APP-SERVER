const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  // Fixed: use math instead of a loop
  const n = 5e9 - 1;
  const sum = (n * (n + 1)) / 2;
  res.send(`<h1>Internal Business Portal</h1><p>Operation Complete. Sum: ${sum}</p>`);
});

app.listen(port, () => {
  console.log(`Business application is LIVE on port ${port}`);
});
