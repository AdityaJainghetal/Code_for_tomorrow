"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBlog = exports.updateBlog = exports.getBlog = exports.getBlogs = exports.createBlog = void 0;
const Blog_1 = __importDefault(require("../models/Blog"));
const createBlog = async (req, res) => {
    try {
        const blog = await Blog_1.default.create(req.body);
        res.json(blog);
    }
    catch (error) {
        res.status(500).json({ message: "Error creating blog" });
    }
};
exports.createBlog = createBlog;
const getBlogs = async (req, res) => {
    const blogs = await Blog_1.default.find();
    res.json(blogs);
};
exports.getBlogs = getBlogs;
const getBlog = async (req, res) => {
    const blog = await Blog_1.default.findById(req.params.id);
    res.json(blog);
};
exports.getBlog = getBlog;
const updateBlog = async (req, res) => {
    const blog = await Blog_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(blog);
};
exports.updateBlog = updateBlog;
const deleteBlog = async (req, res) => {
    await Blog_1.default.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted" });
};
exports.deleteBlog = deleteBlog;
