const express = require("express");
const { getPing } = require("../controllers/pingControllers");
const router = express.Router();

router.get("/ping", getPing);

module.exports = router;
