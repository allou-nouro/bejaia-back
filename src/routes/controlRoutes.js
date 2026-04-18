const express = require("express");
const {
  getControls,
  updateControl,
} = require("../controllers/controlController");

const router = express.Router();

router.get("/", getControls);
router.patch("/:controlName", updateControl);

module.exports = router;
