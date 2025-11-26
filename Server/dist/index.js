"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const blogRoutes_1 = __importDefault(require("./routes/blogRoutes"));
const app = (0, express_1.default)();
// Middlewares
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.use("/api/blogs", blogRoutes_1.default);
// MongoDB Connection
mongoose_1.default
    .connect("mongodb://localhost:27017/blog")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("DB Error:", err));
// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
