
const express = require("express");
const path = require("path");
const fileRoutes = require("./routes/files");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

app.use("/files", fileRoutes);

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});