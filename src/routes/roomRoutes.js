const express = require("express");
const {
  addRoom,
  getRooms,
  getRoomById,
  updateTarget,
  updateCurrent,
  deleteRoom,
} = require("../controllers/roomController");

const router = express.Router();

router.get("/", getRooms);
router.get("/:id", getRoomById);
router.post("/add", addRoom);
router.patch("/:id/target", updateTarget);
router.patch("/:id/current", updateCurrent);
router.delete("/:id", deleteRoom);

module.exports = router;
