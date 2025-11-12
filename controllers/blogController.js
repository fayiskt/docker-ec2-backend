const Blog = require("../models/Blog");

// ✅ Create a blog
const createBlog = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const newBlog = new Blog({
      title,
      description,
    });

    await newBlog.save();

    res.status(201).json({ message: "Blog created", blog: newBlog });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all blogs (with user info)
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
  createBlog,
  getAllBlogs,
};


