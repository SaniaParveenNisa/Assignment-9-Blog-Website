
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000",
});

// Get all blogs
export const getBlogs = async () => {
  const response = await api.get("/blogs");
  return response.data;
};

// Get a single blog
export const getBlog = async (id) => {
  const response = await api.get(`/blogs/${id}`);
  return response.data;
};

// Create a new blog
export const createBlog = async (blogData) => {
  const response = await api.post("/blogs", blogData);
  return response.data;
};

// Update an existing blog
export const updateBlog = async (id, blogData) => {
  const response = await api.put(`/blogs/${id}`, blogData);
  return response.data;
};

// Delete a blog
export const deleteBlog = async (id) => {
  const response = await api.delete(`/blogs/${id}`);
  return response.data;
};
