const express = require("express");
const router = express.Router();
const { generateJobDescription } = require("../Controller/jobDescriptionController");

router.post("/generate-description", generateJobDescription);

module.exports = router;
