const express = require("express");
const controller = require("../controllers/resumirController");

const router = express.Router();

router.post("/resumir", controller.resumir);

module.exports = router;