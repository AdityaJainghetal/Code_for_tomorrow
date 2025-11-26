// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate, useParams } from "react-router-dom";

// const EditBlog: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [oldImage, setOldImage] = useState<string>("");
//   const [image, setImage] = useState<File | null>(null);

//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/blogs/${id}`);
//         setTitle(res.data.title);
//         setContent(res.data.content);
//         setOldImage(res.data.image); // old image show hogi
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchBlog();
//   }, [id]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const formData = new FormData();
//     formData.append("title", title);
//     formData.append("content", content);
//     if (image) {
//       formData.append("image", image);
//     }

//     try {
//       await axios.put(`http://localhost:5000/api/blogs/${id}`, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       navigate("/");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="container mx-auto p-6 max-w-2xl">
//       <h1 className="text-3xl font-bold mb-6">Edit Blog</h1>

//       <form onSubmit={handleSubmit} className="space-y-4">

//         {/* Title */}
//         <div>
//           <label className="block font-semibold">Title</label>
//           <input
//             type="text"
//             className="border w-full p-2 rounded"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//           />
//         </div>

//         {/* Content */}
//         <div>
//           <label className="block font-semibold">Content</label>
//           <textarea
//             className="border w-full p-2 rounded h-32"
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//             required
//           />
//         </div>

//         {/* OLD IMAGE Preview */}
        
//           <div>
//   <p className="font-semibold mb-2">Current Image:</p>

//   {oldImage ? (
//     <img
//       src={`http://localhost:5000/${oldImage}`} 
//       alt="Old"
//       className="w-40 h-32 object-cover rounded border"
      
//       />
//   ) : (
//     <p className="text-gray-500">No image available</p>
//   )}
// </div>

       

//         {/* NEW IMAGE Upload */}
//         <div>
//           <label className="block font-semibold">Upload New Image</label>
//           <input
//             type="file"
//             className="border w-full p-2 rounded"
//             accept="image/*"
//             onChange={(e) =>
//               setImage(e.target.files ? e.target.files[0] : null)
//             }
//           />
//         </div>

//         <button
//           type="submit"
//           className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
//         >
//           Update Blog
//         </button>
//       </form>
//     </div>
//   );
// };

// export default EditBlog;



// import React, { useEffect, useState, ChangeEvent } from "react";
import React, { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditBlog: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [oldImage, setOldImage] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null); // For new image preview
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch blog data on mount
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:5000/api/blogs/${id}`);
        setTitle(res.data.title || "");
        setContent(res.data.content || "");
        setOldImage(res.data.image || "");
      } catch (err: any) {
        console.error("Failed to fetch blog:", err);
        setError("Failed to load blog. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchBlog();
  }, [id]);

  // Handle new image selection + preview
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      // Generate preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      setImage(null);
      setImagePreview(null);
    }
  };

  // Cleanup preview URL on unmount or new selection
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Title and content are required!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) {
      formData.append("image", image);
    }

    try {
      await axios.put(`http://localhost:5000/api/blogs/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/");
    } catch (err: any) {
      console.error("Update failed:", err);
      alert("Failed to update blog. Please try again.");
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading blog...</div>;
  }

  if (error) {
    return <div className="text-red-600 text-center py-10">{error}</div>;
  }

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Edit Blog</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block font-semibold mb-1">Title</label>
          <input
            type="text"
            className="border w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Enter blog title"
          />
        </div>

        {/* Content */}
        <div>
          <label className="block font-semibold mb-1">Content</label>
          <textarea
            className="border w-full p-3 rounded-lg h-40 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            placeholder="Write your blog content..."
          />
        </div>

        {/* Current Image */}
        {oldImage && (
          <div>
            <p className="font-semibold mb-2 text-gray-700">Current Image:</p>
            <img
              src={`http://localhost:5000/${oldImage}`}
              alt="Current blog"
              className="w-64 h-48 object-cover rounded-lg border shadow-md"
            />
          </div>
        )}

        {/* New Image Upload + Preview */}
        <div>
          <label className="block font-semibold mb-2">Upload New Image (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="border w-full p-3 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
          />

          {/* Show preview of newly selected image */}
          {imagePreview && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-600">New Image Preview:</p>
              <img
                src={imagePreview}
                alt="New upload preview"
                className="mt-2 w-64 h-48 object-cover rounded-lg border shadow-md"
              />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Update Blog
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition font-medium"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBlog;