const express = require("express");
const app = express();
const PORT = 8000;
const cors = require("cors");
app.use(cors({ origin: "http://localhost:81" }));

app.get("/api/data", (req, res) => {
  res.json({ message: "Hello from Node.js backend" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
