const express = require("express");
const router = express.Router();

const {
  createBlog,
  getAllBlogs,
} = require("../controllers/blogController");


// @route   POST /api/blogs/
// @desc    Create new blog
// @access  Protected
router.post("/", createBlog);

// @route   GET /api/blogs/
// @desc    Get all blogs (for home page)
// @access  Public
router.get("/", getAllBlogs);


module.exports = router;
