const express = require("express");
const { getStats } = require("../../controller/statsController");
const checkUser = require("../../middleware/checkUser");

const router = express.Router();

router.get("/", checkUser, getStats);

module.exports = router;
