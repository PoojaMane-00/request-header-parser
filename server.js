const express = require("express");
const app = express();

// Enable CORS so the API is remotely testable
const cors = require("cors");
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve homepage
app.get("/", (req, res) => {
  res.send("Request Header Parser Microservice");
});

// API endpoint
app.get("/api/whoami", (req, res) => {
  const ip = req.headers["x-forwarded-for"] || req.connection.remoteAddress;
  const language = req.headers["accept-language"];
  const software = req.headers["user-agent"];

  res.json({
    ipaddress: ip,
    language: language,
    software: software,
  });
});

// Listen on port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
