const express = require("express");
const app = express();
const PORT = 5500;

// Middleware to parse JSON bodies
app.use(express.json());

// Test route
app.get("/", (req: any, res: any) => {
  res.send("Hello from Express backend!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
