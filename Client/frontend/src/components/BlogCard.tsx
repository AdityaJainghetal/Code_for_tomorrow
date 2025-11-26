import React from "react";
import type { Blog } from "../types/Blog";

interface Props {
  blog: Blog;
}

const BlogCard: React.FC<Props> = ({ blog }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: 15, marginBottom: 15 }}>
      <h2>{blog.title}</h2>
      <p>{blog.content.slice(0, 100)}...</p>
      <small>✍️ {blog.author}</small>
    </div>
  );
};

export default BlogCard;
