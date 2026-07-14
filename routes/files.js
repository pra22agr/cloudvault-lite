const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const dataPath = path.join(__dirname, "../data.json");

// Get all files
router.get("/", (req, res) => {
    const data = fs.readFileSync(dataPath);
    res.json(JSON.parse(data));
});

// Add a file
router.post("/", (req, res) => {

    const data = JSON.parse(fs.readFileSync(dataPath));

    const newFile = {
        id: Date.now(),
        name: req.body.name,
        type: req.body.type,
        size: req.body.size
    };

    data.push(newFile);

    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

    res.json(newFile);
});

// Delete a file
router.delete("/:id", (req, res) => {

    let data = JSON.parse(fs.readFileSync(dataPath));

    data = data.filter(file => file.id != req.params.id);

    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

    res.json({message:"Deleted"});
});

module.exports = router;