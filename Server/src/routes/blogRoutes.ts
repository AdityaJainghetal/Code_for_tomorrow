// // import express from "express";
// // import { createBlog, getBlogs, getBlog, updateBlog, deleteBlog } from "../controllers/blogController";

// // const router = express.Router();

// // router.post("/", createBlog);
// // router.get("/", getBlogs);
// // router.get("/:id", getBlog);
// // router.put("/:id", updateBlog);
// // router.delete("/:id", deleteBlog);

// // export default router;


// import express, { Request } from "express";
// import multer from "multer";
// import { createBlog, getBlogs, getBlog, deleteBlog } from "../controllers/blogController";
// import Blog from "../models/Blog";

// const router = express.Router();

// // Multer setup
// const storage = multer.diskStorage({
//   destination: (req: Request, file: Express.Multer.File, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req: Request, file: Express.Multer.File, cb) => {
//     cb(null, Date.now() + "-" + file.originalname);
//   },
// });

// const upload = multer({ storage });

// // CREATE
// router.post("/", upload.single("image"), createBlog);

// // READ
// router.get("/", getBlogs);
// router.get("/:id", getBlog);

// // UPDATE (single route — image + text both update)
// // router.put("/:id", upload.single("image"), async (req, res) => {
// //   try {
// //     const { title, content } = req.body;

// //     let updateData: any = { title, content };

// //     if (req.file) {
// //       updateData.image = req.file.path; // NEW IMAGE
// //     }

// //     const blog = await Blog.findByIdAndUpdate(req.params.id, updateData, {
// //       new: true,
// //     });

// //     res.json(blog);
// //   } catch (err: any) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// router.put("/:id", upload.single("image"), async (req, res) => {
//   try {
//     const { title, content } = req.body;

//     let updateData: any = { title, content };

//     if (req.file) {
//       updateData.image = "uploads/" + req.file.filename;
//     }

//     const blog = await Blog.findByIdAndUpdate(req.params.id, updateData, {
//       new: true,
//     });

//     res.json(blog);
//   } catch (err: any) {
//     res.status(500).json({ message: err.message });
//   }
// });


// // DELETE
// router.delete("/:id", deleteBlog);

// export default router;



import express from "express";
import multer from "multer";
import Blog from "../models/Blog";

const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// CREATE BLOG
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, content, author } = req.body;

    const newBlog = new Blog({
      title,
      content,
      author,
      image: req.file ? "uploads/" + req.file.filename : "",
    });

    const savedBlog = await newBlog.save();
    res.json(savedBlog);

  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL BLOGS
router.get("/", async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

// GET SINGLE BLOG
router.get("/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.json(blog);
});

// UPDATE BLOG (IMAGE + TEXT BOTH UPDATE HO JAYEGA)
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { title, content } = req.body;

    let updateData: any = { title, content };

    if (req.file) {
      updateData.image = "uploads/" + req.file.filename;
    }

    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updatedBlog);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE BLOG
router.delete("/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Blog deleted" });
});

export default router;
