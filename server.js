const express = require("express");
const cors = require("cors");
const path = require("path");
const apiRouter = require("./src/routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api", apiRouter);
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`EGX Stock Tracker running on http://localhost:${PORT}`);
});
