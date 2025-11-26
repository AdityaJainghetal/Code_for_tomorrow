import axios from "axios";
import type { Blog } from "../types/Blog.tsx";

const API = "http://localhost:5000/api/blogs";

export const getBlogs = () => axios.get(API);
export const createBlog = (data: Blog) => axios.post(API, data);
export const getBlog = (id: string) => axios.get(`${API}/${id}`);
export const updateBlog = (id: string, data: Blog) => axios.put(`${API}/${id}`, data);
export const deleteBlog = (id: string) => axios.delete(`${API}/${id}`);
