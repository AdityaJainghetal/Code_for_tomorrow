import { Request, Response } from "express";
import Blog from "../models/Blog";


export const createBlog = async (req: Request, res: Response) => {
  try {
    const { title, content, author } = req.body;
    const image = req.file ? req.file.filename : undefined;

    if (!author) {
      return res.status(400).json({ message: "Author is required" });
    }

    const newBlog = await Blog.create({ title, content, image, author });
    res.status(201).json(newBlog);
  } catch (err) {
    res.status(500).json({ message: "Error creating blog", error: err });
  }
};



// export const createBlog = async (req: Request, res: Response) => {
//   try {
//     const { title, content } = req.body;
//     const image = req.file ? req.file.filename : undefined;

//     const newBlog = await Blog.create({ title, content, image });
//     res.status(201).json(newBlog);
//   } catch (err) {
//     res.status(500).json({ message: "Error creating blog", error: err });
//   }
// };


export const getBlogs = async (req: Request, res: Response) => {
    const blogs = await Blog.find();
    res.json(blogs);
};

export const getBlog = async (req: Request, res: Response) => {
    const blog = await Blog.findById(req.params.id);
    res.json(blog);
};

export const updateBlog = async (req: Request, res: Response) => {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(blog);
};

export const deleteBlog = async (req: Request, res: Response) => {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted" });
};
