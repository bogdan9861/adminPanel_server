const express = require("express");
const router = express.Router();

const fileMiddleware = require("../middleware/file");
const { auth } = require("../middleware/auth");
const { admin } = require("../middleware/admin");

const {
  createPromo,
  getPromo,
  editPromo,
  deletePromo,
} = require("../controllers/promotions");

router.post("/", auth, admin, fileMiddleware.single("image"), createPromo);
router.put("/:id", auth, admin, fileMiddleware.single("image"), editPromo);
router.delete("/:id", auth, admin, fileMiddleware.single("image"), deletePromo);
router.get("/", auth, getPromo);

module.exports = router;
