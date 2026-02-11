const express = require("express");
const router = express.Router();

const fileMiddleware = require("../middleware/file");
const { auth } = require("../middleware/auth");
const { admin } = require("../middleware/admin");

const {
  createNews,
  editNews,
  deleteNews,
  getNews,
  getNewsById,
} = require("../controllers/news");

router.post("/", auth, admin, fileMiddleware.single("image"), createNews);
router.get("/", auth, getNews);
router.get("/:id", auth, getNewsById);
router.put("/:id", auth, admin, fileMiddleware.single("image"), editNews);
router.delete("/:id", auth, admin, deleteNews);

module.exports = router;
