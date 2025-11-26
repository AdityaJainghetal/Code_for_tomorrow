// import mongoose from "mongoose";

// const blogSchema = new mongoose.Schema({
//     title: { type: String, required: true },
//     content: { type: String, required: true },
//     author: { type: String, required: true },
//     image: { type: String }, // optional image
// }, { timestamps: true });

// export default mongoose.model("Blog", blogSchema);


import mongoose, { Schema, Document } from "mongoose";

export interface IBlog extends Document {
  title: string;
  content: string;
  image?: string;
  author: string; // required
}

const BlogSchema: Schema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String },
  author: { type: String },
});

export default mongoose.model<IBlog>("Blog", BlogSchema);
