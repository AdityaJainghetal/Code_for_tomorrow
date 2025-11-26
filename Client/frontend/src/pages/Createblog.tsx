import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

interface Blog {
  _id?: string;
  title: string;
  content: string;
  image?: string;
  author: string;
}

const CreateBlog: React.FC = () => {
  const { id } = useParams(); // id exist karega sirf edit ke liye
  const navigate = useNavigate();

  const [blog, setBlog] = useState<Blog>({
    title: "",
    content: "",
    image: "",
    author: "",
  });
  const [newImage, setNewImage] = useState<File | null>(null);

  // Fetch blog if editing
  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/api/blogs/${id}`)
        .then((res) => setBlog(res.data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", blog.title);
    formData.append("content", blog.content);
    formData.append("author", blog.author); // add author
    if (newImage) formData.append("image", newImage);

    try {
      if (id) {
        // Edit
        await axios.put(`http://localhost:5000/api/blogs/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        // Create
        await axios.post("http://localhost:5000/api/blogs", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          {id ? "Edit Blog" : "Create Blog"}
        </h2>

        <input
          type="text"
          placeholder="Author"
          value={blog.author}
          onChange={(e) => setBlog({ ...blog, author: e.target.value })}
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />

        <input
          type="text"
          placeholder="Title"
          value={blog.title}
          onChange={(e) => setBlog({ ...blog, title: e.target.value })}
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />

        <textarea
          placeholder="Content"
          value={blog.content}
          onChange={(e) => setBlog({ ...blog, content: e.target.value })}
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={5}
          required
        ></textarea>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setNewImage(e.target.files?.[0] || null)}
          className="mb-4"
        />

        {/* Show existing image preview */}
        {blog.image && !newImage && (
          <img
            src={`http://localhost:5000/uploads/${blog.image}`}
            alt="Blog"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg hover:from-indigo-600 hover:to-blue-500 transition-all shadow-lg"
        >
          {id ? "Update Blog" : "Create Blog"}
        </button>
      </form>
    </div>
  );
};

export default CreateBlog;
