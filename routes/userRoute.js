const express = require("express");
const {
  postUsers,
  getUsers,
  signIn,
} = require("../controllers/userControllers");

const router = express.Router();
const upload = require("../middleware/uploads");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/users", protect, adminOnly, getUsers);
router.post("/users/signin", signIn);
router.post("/users", upload.single("pic"), postUsers);

module.exports = router;
