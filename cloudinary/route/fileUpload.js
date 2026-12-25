const express = require('express');
const router = express.Router();

const {localFileUpload} = require("../controller/fileupload.js");

router.post("/localfileupload",localFileUpload);

module.exports = router;